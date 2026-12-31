"use client";

import { useState } from "react";

interface Submission {
  id: string;
  type: string;
  content: string | null;
  imageUrls: string[];
  status: string;
  feedback: string | null;
  grade: string | null;
  submittedAt: string;
  reviewedAt: string | null;
  user: { id: string; name: string; email: string };
  assignment: { id: string; title: string; course: { id: string; title: string } };
}

export default function SubmissionsAdmin({ submissions: initial }: { submissions: Submission[] }) {
  const [submissions, setSubmissions] = useState(initial);
  const [filter, setFilter] = useState<"all" | "PENDING" | "REVIEWED" | "NEEDS_REVISION">("all");
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [grade, setGrade] = useState("");
  const [reviewStatus, setReviewStatus] = useState<"REVIEWED" | "NEEDS_REVISION">("REVIEWED");
  const [saving, setSaving] = useState(false);

  const filtered = filter === "all" ? submissions : submissions.filter(s => s.status === filter);

  const counts = {
    all: submissions.length,
    PENDING: submissions.filter(s => s.status === "PENDING").length,
    REVIEWED: submissions.filter(s => s.status === "REVIEWED").length,
    NEEDS_REVISION: submissions.filter(s => s.status === "NEEDS_REVISION").length,
  };

  async function handleReview(id: string) {
    setSaving(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionId: id,
          status: reviewStatus,
          feedback: feedback || null,
          grade: grade || null,
        }),
      });
      if (res.ok) {
        setSubmissions(prev => prev.map(s =>
          s.id === id ? { ...s, status: reviewStatus, feedback, grade, reviewedAt: new Date().toISOString() } : s
        ));
        setReviewingId(null);
        setFeedback("");
        setGrade("");
      }
    } finally {
      setSaving(false);
    }
  }

  const statusColors: Record<string, string> = {
    PENDING: "bg-amber-50 text-amber-700",
    REVIEWED: "bg-green-50 text-green-700",
    NEEDS_REVISION: "bg-red-50 text-red-600",
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-zinc-900">Student Submissions</h1>
          <p className="text-sm text-zinc-500 mt-1">Review assignments and provide feedback</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {(["all", "PENDING", "REVIEWED", "NEEDS_REVISION"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
              filter === f ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {f === "all" ? "All" : f === "NEEDS_REVISION" ? "Needs Revision" : f === "PENDING" ? "Pending" : "Reviewed"}
            <span className="ml-1.5 text-xs opacity-70">({counts[f]})</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-zinc-400">
          <svg className="w-12 h-12 mx-auto mb-4 text-zinc-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>No submissions found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(s => (
            <div key={s.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[s.status] || "bg-zinc-100 text-zinc-500"}`}>
                        {s.status === "NEEDS_REVISION" ? "Needs Revision" : s.status === "PENDING" ? "Pending Review" : "Reviewed"}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {new Date(s.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-zinc-900">{s.assignment.title}</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">{s.assignment.course.title}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-6 h-6 bg-zinc-900 rounded-full flex items-center justify-center text-[10px] font-medium text-[#40BF93]">
                        {s.user.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-zinc-700">{s.user.name}</span>
                      <span className="text-xs text-zinc-400">{s.user.email}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    {s.grade && (
                      <span className="text-xs font-bold bg-[#EDE7F6] text-[#7C3AED] px-2.5 py-1 rounded-full">
                        Grade: {s.grade}
                      </span>
                    )}
                    {s.status === "PENDING" && (
                      <button
                        onClick={() => { setReviewingId(s.id); setFeedback(""); setGrade(""); setReviewStatus("REVIEWED"); }}
                        className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-xs font-semibold transition"
                      >
                        Review
                      </button>
                    )}
                    {s.status !== "PENDING" && (
                      <button
                        onClick={() => { setReviewingId(s.id); setFeedback(s.feedback || ""); setGrade(s.grade || ""); setReviewStatus(s.status as "REVIEWED" | "NEEDS_REVISION"); }}
                        className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded-xl text-xs font-semibold transition"
                      >
                        Edit Review
                      </button>
                    )}
                  </div>
                </div>

                {/* Submission content */}
                <div className="mt-4 p-4 bg-zinc-50 rounded-xl">
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                    {s.type === "WRITTEN" ? "Written Response" : "Photo Submission"}
                  </p>
                  {s.content && (
                    <p className="text-sm text-zinc-700 whitespace-pre-wrap">{s.content}</p>
                  )}
                  {s.imageUrls.length > 0 && (
                    <div className="flex gap-3 mt-2 flex-wrap">
                      {s.imageUrls.map((url, i) => (
                        <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                          className="text-xs text-[#7C3AED] hover:underline flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Image {i + 1}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Existing feedback */}
                {s.feedback && reviewingId !== s.id && (
                  <div className="mt-3 p-4 bg-green-50 rounded-xl border border-green-100">
                    <p className="text-xs font-semibold text-green-800 mb-1">Your Feedback:</p>
                    <p className="text-sm text-green-700">{s.feedback}</p>
                  </div>
                )}

                {/* Review form */}
                {reviewingId === s.id && (
                  <div className="mt-4 p-4 bg-[#EDE7F6] rounded-xl space-y-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setReviewStatus("REVIEWED")}
                        className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
                          reviewStatus === "REVIEWED" ? "bg-green-600 text-white" : "bg-white text-zinc-600"
                        }`}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => setReviewStatus("NEEDS_REVISION")}
                        className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
                          reviewStatus === "NEEDS_REVISION" ? "bg-amber-500 text-white" : "bg-white text-zinc-600"
                        }`}
                      >
                        Needs Revision
                      </button>
                    </div>
                    <textarea
                      value={feedback}
                      onChange={e => setFeedback(e.target.value)}
                      placeholder="Write feedback for the student..."
                      rows={3}
                      className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#7C3AED]/20 focus:outline-none resize-none"
                    />
                    <input
                      type="text"
                      value={grade}
                      onChange={e => setGrade(e.target.value)}
                      placeholder="Grade (e.g. A, B+, 85%)"
                      className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#7C3AED]/20 focus:outline-none"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => setReviewingId(null)}
                        className="flex-1 bg-white hover:bg-zinc-100 text-zinc-700 py-2 rounded-lg text-sm font-semibold transition"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleReview(s.id)}
                        disabled={saving}
                        className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white py-2 rounded-lg text-sm font-semibold transition disabled:opacity-50"
                      >
                        {saving ? "Saving..." : "Submit Review"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
