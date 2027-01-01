"use client";

import { useState } from "react";
import { Upload, FileText, CheckCircle, Clock, AlertCircle, Send, X, Camera } from "lucide-react";

interface Assignment {
  id: string;
  title: string;
  description: string;
  type: string;
  dueDate: string | null;
  course: { id: string; title: string };
  submissions: {
    id: string;
    status: string;
    submittedAt: string;
    feedback: string | null;
    grade: string | null;
    type: string;
  }[];
}

export default function AssignmentsClient({
  assignments,
  hasContribution,
  userRole,
}: {
  assignments: Assignment[];
  hasContribution: boolean;
  userRole: string;
}) {
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submitType, setSubmitType] = useState<"PHOTO" | "WRITTEN">("PHOTO");
  const [writtenContent, setWrittenContent] = useState("");
  const [imageUrls, setImageUrls] = useState<string[]>([""]);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const openSubmit = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setSubmitType(assignment.type === "WRITTEN" ? "WRITTEN" : "PHOTO");
    setWrittenContent("");
    setImageUrls([""]);
    setShowSubmitModal(true);
    setMessage("");
  };

  const handleSubmit = async () => {
    if (!selectedAssignment) return;
    setSubmitting(true);
    setMessage("");
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assignmentId: selectedAssignment.id,
          type: submitType,
          content: submitType === "WRITTEN" ? writtenContent : null,
          imageUrls: submitType === "PHOTO" ? imageUrls.filter((u) => u.trim()) : [],
        }),
      });
      if (res.ok) {
        setMessage("Submission sent successfully!");
        setTimeout(() => { setShowSubmitModal(false); window.location.reload(); }, 2000);
      } else {
        setMessage("Failed to submit. Please try again.");
      }
    } catch {
      setMessage("An error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case "REVIEWED": return <CheckCircle className="w-3.5 h-3.5 text-[#0D9488]" strokeWidth={1.75} />;
      case "NEEDS_REVISION": return <AlertCircle className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.75} />;
      default: return <Clock className="w-3.5 h-3.5 text-[#A1A1AA]" strokeWidth={1.75} />;
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "REVIEWED": return "Reviewed";
      case "NEEDS_REVISION": return "Needs Revision";
      default: return "Pending";
    }
  };

  const typeLabel = (type: string) => {
    switch (type) {
      case "PHOTO_UPLOAD": return "Photo";
      case "WRITTEN": return "Written";
      default: return "Photo & Written";
    }
  };

  const [showBypass, setShowBypass] = useState(false);
  const [bypassPw, setBypassPw] = useState("");
  const [bypassLoading, setBypassLoading] = useState(false);
  const [bypassError, setBypassError] = useState("");
  const [bypassed, setBypassed] = useState(false);

  const handleBypass = async () => {
    if (!bypassPw.trim()) return;
    setBypassLoading(true);
    setBypassError("");
    try {
      const res = await fetch("/api/assignments/bypass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: bypassPw }),
      });
      if (res.ok) setBypassed(true);
      else {
        const data = await res.json();
        setBypassError(data.error || "Wrong password");
      }
    } catch { setBypassError("Network error"); }
    finally { setBypassLoading(false); }
  };

  if (!hasContribution && userRole !== "ADMIN" && !bypassed) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <Upload className="w-8 h-8 text-[#A1A1AA] mx-auto mb-4" strokeWidth={1.75} />
        <h1 className="text-lg font-semibold text-[#09090B] mb-2">Assignment Submission</h1>
        <p className="text-xs text-[#71717A] mb-5 leading-relaxed">
          To submit assignments and receive feedback, please make a voluntary monthly contribution.
        </p>
        <a href="/contributions" className="inline-block bg-[#09090B] hover:bg-[#27272A] text-white px-5 py-2 text-sm font-semibold transition">
          Make a Contribution
        </a>
        <div className="mt-6">
          <button onClick={() => setShowBypass(!showBypass)} className="text-[10px] text-[#D4D4D8] hover:text-[#A1A1AA] transition">
            Admin test access
          </button>
          {showBypass && (
            <div className="mt-2 max-w-xs mx-auto space-y-2">
              <input type="password" value={bypassPw} onChange={(e) => setBypassPw(e.target.value)}
                placeholder="Enter password" className="w-full border border-[#E4E4E7] px-3 py-2 text-xs focus:ring-1 focus:ring-[#09090B] focus:outline-none"
                onKeyDown={(e) => e.key === "Enter" && handleBypass()} />
              <button onClick={handleBypass} disabled={bypassLoading}
                className="w-full bg-[#09090B] text-white py-2 text-xs font-semibold transition disabled:opacity-50">
                {bypassLoading ? "Verifying..." : "Unlock"}
              </button>
              {bypassError && <p className="text-[10px] text-[#EF4444]">{bypassError}</p>}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px]">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">Assignments</h1>
        <p className="text-xs text-[#71717A] mt-0.5">Submit your completed work and receive feedback</p>
      </div>

      {assignments.length === 0 ? (
        <div className="bg-white border border-[#E4E4E7] p-12 text-center">
          <FileText className="w-8 h-8 mx-auto mb-3 text-[#D4D4D8]" strokeWidth={1.75} />
          <p className="text-sm text-[#71717A]">No assignments available yet.</p>
        </div>
      ) : (
        <div className="bg-white border border-[#E4E4E7] divide-y divide-[#F4F4F5]">
          {assignments.map((a) => {
            const latestSub = a.submissions[0];
            return (
              <div key={a.id} className="p-5 hover:bg-[#FAFAFA] transition">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 text-[11px] text-[#A1A1AA] mb-1.5">
                      <span className="font-medium text-[#0D9488]">{a.course.title}</span>
                      <span className="w-0.5 h-0.5 rounded-full bg-[#D4D4D8]" />
                      <span>{typeLabel(a.type)}</span>
                      {a.dueDate && (
                        <>
                          <span className="w-0.5 h-0.5 rounded-full bg-[#D4D4D8]" />
                          <span>Due {new Date(a.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-[#09090B]">{a.title}</h3>
                    <p className="text-xs text-[#71717A] mt-0.5 line-clamp-1">{a.description}</p>
                    {latestSub && (
                      <div className="flex items-center gap-2 mt-2">
                        {statusIcon(latestSub.status)}
                        <span className="text-[11px] font-medium text-[#71717A]">{statusLabel(latestSub.status)}</span>
                        {latestSub.grade && <span className="text-[11px] font-semibold text-[#09090B] ml-1">Grade: {latestSub.grade}</span>}
                      </div>
                    )}
                  </div>
                  <button onClick={() => openSubmit(a)}
                    className="shrink-0 flex items-center gap-1.5 bg-[#09090B] hover:bg-[#27272A] text-white px-4 py-2 text-xs font-semibold transition">
                    <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
                    {latestSub ? "Resubmit" : "Submit"}
                  </button>
                </div>

                {latestSub?.feedback && (
                  <div className="mt-3 p-3 bg-[#F0FDF4] border-l-2 border-[#0D9488]">
                    <p className="text-[11px] font-medium text-[#0D9488] mb-0.5">Teacher Feedback</p>
                    <p className="text-xs text-[#09090B]">{latestSub.feedback}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Submit Modal */}
      {showSubmitModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full p-6 border border-[#E4E4E7]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-[#09090B]">{selectedAssignment.title}</h2>
                <p className="text-[11px] text-[#A1A1AA] mt-0.5">{selectedAssignment.course.title}</p>
              </div>
              <button onClick={() => setShowSubmitModal(false)} className="text-[#A1A1AA] hover:text-[#09090B]">
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            {selectedAssignment.type === "BOTH" && (
              <div className="flex gap-2 mb-4">
                <button onClick={() => setSubmitType("PHOTO")}
                  className={`flex-1 py-2 text-xs font-semibold transition border ${
                    submitType === "PHOTO" ? "bg-[#09090B] text-white border-[#09090B]" : "bg-white text-[#71717A] border-[#E4E4E7]"
                  }`}>
                  <Camera className="w-3.5 h-3.5 inline mr-1" strokeWidth={1.75} /> Photo
                </button>
                <button onClick={() => setSubmitType("WRITTEN")}
                  className={`flex-1 py-2 text-xs font-semibold transition border ${
                    submitType === "WRITTEN" ? "bg-[#09090B] text-white border-[#09090B]" : "bg-white text-[#71717A] border-[#E4E4E7]"
                  }`}>
                  <FileText className="w-3.5 h-3.5 inline mr-1" strokeWidth={1.75} /> Written
                </button>
              </div>
            )}

            {submitType === "PHOTO" ? (
              <div>
                <label className="block text-xs font-medium text-[#09090B] mb-2">Image URLs</label>
                {imageUrls.map((url, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input type="url" value={url} onChange={(e) => { const u = [...imageUrls]; u[i] = e.target.value; setImageUrls(u); }}
                      placeholder="https://..." className="flex-1 border border-[#E4E4E7] px-3 py-2 text-xs focus:ring-1 focus:ring-[#09090B] focus:outline-none" />
                    {imageUrls.length > 1 && (
                      <button onClick={() => setImageUrls(imageUrls.filter((_, idx) => idx !== i))} className="text-[#A1A1AA] hover:text-[#EF4444]">
                        <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={() => setImageUrls([...imageUrls, ""])} className="text-xs text-[#0D9488] font-medium">+ Add another</button>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-[#09090B] mb-2">Your answer</label>
                <textarea value={writtenContent} onChange={(e) => setWrittenContent(e.target.value)} rows={8}
                  placeholder="Type your response..." className="w-full border border-[#E4E4E7] px-3 py-2 text-xs focus:ring-1 focus:ring-[#09090B] focus:outline-none resize-none" />
              </div>
            )}

            {message && <p className={`mt-3 text-xs font-medium ${message.includes("success") ? "text-[#0D9488]" : "text-[#EF4444]"}`}>{message}</p>}

            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowSubmitModal(false)} className="flex-1 bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#71717A] py-2 text-xs font-semibold transition">Cancel</button>
              <button onClick={handleSubmit} disabled={submitting} className="flex-1 bg-[#09090B] hover:bg-[#27272A] text-white py-2 text-xs font-semibold transition disabled:opacity-50">
                {submitting ? "Submitting..." : "Submit Work"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
