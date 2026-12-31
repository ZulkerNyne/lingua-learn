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
        setMessage("Submission sent successfully! The Muallimah will review it soon.");
        setTimeout(() => {
          setShowSubmitModal(false);
          window.location.reload();
        }, 2000);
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
      case "REVIEWED":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "NEEDS_REVISION":
        return <AlertCircle className="w-5 h-5 text-amber-500" />;
      default:
        return <Clock className="w-5 h-5 text-zinc-400" />;
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "REVIEWED": return "Reviewed";
      case "NEEDS_REVISION": return "Needs Revision";
      default: return "Pending Review";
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
      if (res.ok) {
        setBypassed(true);
      } else {
        const data = await res.json();
        setBypassError(data.error || "Wrong password");
      }
    } catch {
      setBypassError("Network error");
    } finally {
      setBypassLoading(false);
    }
  };

  if (!hasContribution && userRole !== "ADMIN" && !bypassed) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="w-16 h-16 rounded-2xl bg-[#EDE7F6] flex items-center justify-center mx-auto mb-6">
          <Upload className="w-8 h-8 text-[#7C3AED]" />
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 mb-3">Assignment Submission</h1>
        <p className="text-zinc-600 mb-6">
          To submit assignments and receive feedback from the Muallimah, please make a voluntary monthly contribution.
          You can contribute any amount you&apos;re comfortable with.
        </p>
        <a
          href="/contributions"
          className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          Make a Contribution
        </a>
        <div className="mt-6">
          <button
            onClick={() => setShowBypass(!showBypass)}
            className="text-[11px] text-zinc-300 hover:text-zinc-500 transition"
          >
            Admin test access
          </button>
          {showBypass && (
            <div className="mt-3 max-w-xs mx-auto space-y-2">
              <input
                type="password"
                value={bypassPw}
                onChange={(e) => setBypassPw(e.target.value)}
                placeholder="Enter password"
                className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-zinc-900/10 focus:outline-none"
                onKeyDown={(e) => e.key === "Enter" && handleBypass()}
              />
              <button
                onClick={handleBypass}
                disabled={bypassLoading}
                className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-2 rounded-lg text-xs font-semibold transition disabled:opacity-50"
              >
                {bypassLoading ? "Verifying..." : "Unlock Assignments"}
              </button>
              {bypassError && <p className="text-[10px] text-red-500">{bypassError}</p>}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Assignments</h1>
          <p className="text-zinc-500 mt-1">Submit your completed work and receive feedback</p>
        </div>
      </div>

      {assignments.length === 0 ? (
        <div className="text-center py-16 text-zinc-500">
          <FileText className="w-12 h-12 mx-auto mb-4 text-zinc-300" />
          <p>No assignments available yet.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {assignments.map((a) => {
            const latestSub = a.submissions[0];
            return (
              <div key={a.id} className="bg-white rounded-2xl border border-zinc-200 p-6 hover:shadow-md transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-[#7C3AED] bg-[#EDE7F6] px-2 py-0.5 rounded-full">
                        {a.course.title}
                      </span>
                      <span className="text-xs font-medium text-zinc-400 bg-zinc-50 px-2 py-0.5 rounded-full">
                        {a.type === "PHOTO_UPLOAD" ? "Photo Upload" : a.type === "WRITTEN" ? "Written" : "Photo & Written"}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-900 mt-2">{a.title}</h3>
                    <p className="text-sm text-zinc-500 mt-1">{a.description}</p>
                    {a.dueDate && (
                      <p className="text-xs text-zinc-400 mt-2">
                        Due: {new Date(a.dueDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2 ml-4">
                    {latestSub ? (
                      <div className="flex items-center gap-2">
                        {statusIcon(latestSub.status)}
                        <span className="text-sm font-medium text-zinc-700">{statusLabel(latestSub.status)}</span>
                      </div>
                    ) : null}
                    <button
                      onClick={() => openSubmit(a)}
                      className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-xl text-sm font-semibold transition"
                    >
                      <Send className="w-4 h-4" />
                      {latestSub ? "Resubmit" : "Submit"}
                    </button>
                  </div>
                </div>

                {latestSub?.feedback && (
                  <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-100">
                    <p className="text-sm font-semibold text-green-800 mb-1">Muallimah&apos;s Feedback:</p>
                    <p className="text-sm text-green-700">{latestSub.feedback}</p>
                    {latestSub.grade && (
                      <span className="inline-block mt-2 text-xs font-bold bg-green-200 text-green-900 px-2 py-0.5 rounded-full">
                        Grade: {latestSub.grade}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Submit Modal */}
      {showSubmitModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-zinc-900">Submit: {selectedAssignment.title}</h2>
              <button onClick={() => setShowSubmitModal(false)} className="text-zinc-400 hover:text-zinc-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedAssignment.type === "BOTH" && (
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setSubmitType("PHOTO")}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
                    submitType === "PHOTO" ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  <Camera className="w-4 h-4 inline mr-1" /> Photo Upload
                </button>
                <button
                  onClick={() => setSubmitType("WRITTEN")}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
                    submitType === "WRITTEN" ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  <FileText className="w-4 h-4 inline mr-1" /> Written
                </button>
              </div>
            )}

            {submitType === "PHOTO" ? (
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Upload photos of your notebook work (paste image URLs)
                </label>
                {imageUrls.map((url, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input
                      type="url"
                      value={url}
                      onChange={(e) => {
                        const updated = [...imageUrls];
                        updated[i] = e.target.value;
                        setImageUrls(updated);
                      }}
                      placeholder="https://... (image URL)"
                      className="flex-1 border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] focus:outline-none transition"
                    />
                    {imageUrls.length > 1 && (
                      <button
                        onClick={() => setImageUrls(imageUrls.filter((_, idx) => idx !== i))}
                        className="text-zinc-400 hover:text-red-500"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => setImageUrls([...imageUrls, ""])}
                  className="text-sm text-[#40BF93] hover:text-[#2d9a73] font-medium"
                >
                  + Add another image
                </button>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Write your answer here
                </label>
                <textarea
                  value={writtenContent}
                  onChange={(e) => setWrittenContent(e.target.value)}
                  rows={8}
                  placeholder="Type your assignment response..."
                  className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none resize-none"
                />
              </div>
            )}

            {message && (
              <p className={`mt-3 text-sm font-medium ${message.includes("success") ? "text-green-600" : "text-red-600"}`}>
                {message}
              </p>
            )}

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 py-2.5 rounded-xl text-sm font-semibold transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white py-2.5 rounded-xl text-sm font-semibold transition disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Work"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
