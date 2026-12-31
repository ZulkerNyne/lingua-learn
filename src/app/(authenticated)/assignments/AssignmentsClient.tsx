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

const accentColors = [
  { border: "border-l-emerald-500", bg: "bg-emerald-50", text: "text-emerald-700", icon: "text-emerald-500" },
  { border: "border-l-violet-500", bg: "bg-violet-50", text: "text-violet-700", icon: "text-violet-500" },
  { border: "border-l-rose-500", bg: "bg-rose-50", text: "text-rose-700", icon: "text-rose-500" },
  { border: "border-l-blue-500", bg: "bg-blue-50", text: "text-blue-700", icon: "text-blue-500" },
  { border: "border-l-amber-500", bg: "bg-amber-50", text: "text-amber-700", icon: "text-amber-500" },
];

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
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "NEEDS_REVISION":
        return <AlertCircle className="w-4 h-4 text-amber-500" />;
      default:
        return <Clock className="w-4 h-4 text-zinc-400" />;
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "REVIEWED": return "Reviewed";
      case "NEEDS_REVISION": return "Needs Revision";
      default: return "Pending Review";
    }
  };

  const typeLabel = (type: string) => {
    switch (type) {
      case "PHOTO_UPLOAD": return "Photo Upload";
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
        <div className="w-16 h-16 rounded-2xl bg-zinc-100 flex items-center justify-center mx-auto mb-6">
          <Upload className="w-8 h-8 text-zinc-400" />
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 mb-3">Assignment Submission</h1>
        <p className="text-zinc-600 mb-6">
          To submit assignments and receive feedback from the Muallimah, please make a voluntary monthly contribution.
          You can contribute any amount you&apos;re comfortable with.
        </p>
        <a
          href="/contributions"
          className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-6 py-3 rounded-lg font-semibold transition"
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
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">Assignments</h1>
        <p className="text-sm text-zinc-500 mt-1">Submit your completed work and receive feedback from your teacher</p>
      </div>

      {assignments.length === 0 ? (
        <div className="text-center py-16 text-zinc-500">
          <FileText className="w-12 h-12 mx-auto mb-4 text-zinc-300" />
          <p>No assignments available yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {assignments.map((a, i) => {
            const latestSub = a.submissions[0];
            const color = accentColors[i % accentColors.length];
            return (
              <div
                key={a.id}
                className={`bg-white border border-zinc-200 border-l-4 ${color.border} p-5 hover:shadow-sm transition`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Course + type as small text, no capsules */}
                    <div className="flex items-center gap-3 text-xs text-zinc-400 mb-2">
                      <span className={`font-semibold ${color.text}`}>{a.course.title}</span>
                      <span className="w-1 h-1 rounded-full bg-zinc-300" />
                      <span>{typeLabel(a.type)}</span>
                      {a.dueDate && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-zinc-300" />
                          <span>
                            Due {new Date(a.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-base font-semibold text-zinc-900">{a.title}</h3>
                    <p className="text-sm text-zinc-500 mt-1 line-clamp-2">{a.description}</p>

                    {/* Status row */}
                    {latestSub && (
                      <div className="flex items-center gap-2 mt-3">
                        {statusIcon(latestSub.status)}
                        <span className="text-xs font-medium text-zinc-600">{statusLabel(latestSub.status)}</span>
                        <span className="text-xs text-zinc-400">
                          submitted {new Date(latestSub.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                        {latestSub.grade && (
                          <span className="text-xs font-semibold text-zinc-700 ml-2">
                            Grade: {latestSub.grade}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Submit button */}
                  <button
                    onClick={() => openSubmit(a)}
                    className="shrink-0 flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2.5 text-sm font-semibold transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {latestSub ? "Resubmit" : "Submit"}
                  </button>
                </div>

                {/* Feedback section */}
                {latestSub?.feedback && (
                  <div className={`mt-4 p-4 ${color.bg} border-l-2 ${color.border}`}>
                    <p className={`text-xs font-semibold ${color.text} mb-1`}>Teacher Feedback</p>
                    <p className="text-sm text-zinc-700">{latestSub.feedback}</p>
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
          <div className="bg-white max-w-lg w-full p-6 shadow-2xl border border-zinc-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-zinc-900">{selectedAssignment.title}</h2>
                <p className="text-xs text-zinc-400 mt-0.5">{selectedAssignment.course.title}</p>
              </div>
              <button onClick={() => setShowSubmitModal(false)} className="text-zinc-400 hover:text-zinc-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedAssignment.type === "BOTH" && (
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setSubmitType("PHOTO")}
                  className={`flex-1 py-2 text-sm font-semibold transition border ${
                    submitType === "PHOTO" ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300"
                  }`}
                >
                  <Camera className="w-4 h-4 inline mr-1" /> Photo Upload
                </button>
                <button
                  onClick={() => setSubmitType("WRITTEN")}
                  className={`flex-1 py-2 text-sm font-semibold transition border ${
                    submitType === "WRITTEN" ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300"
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
                      className="flex-1 border border-zinc-200 px-3 py-2 text-sm focus:ring-2 focus:ring-zinc-900/10 focus:outline-none transition"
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
                  className="text-sm text-zinc-500 hover:text-zinc-900 font-medium mt-1"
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
                  className="w-full border border-zinc-200 px-3 py-2 text-sm focus:ring-2 focus:ring-zinc-900/10 focus:outline-none resize-none"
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
                className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 py-2.5 text-sm font-semibold transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white py-2.5 text-sm font-semibold transition disabled:opacity-50"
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
