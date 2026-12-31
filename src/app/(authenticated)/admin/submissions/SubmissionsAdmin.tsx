"use client";

import { useState } from "react";
import Link from "next/link";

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

const cardGradients = [
  "from-emerald-600 to-teal-700",
  "from-violet-600 to-purple-700",
  "from-rose-600 to-pink-700",
  "from-blue-600 to-indigo-700",
  "from-amber-600 to-orange-700",
  "from-cyan-600 to-blue-700",
];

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

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="w-9 h-9 rounded-xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition">
            <svg className="w-4 h-4 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900">Student Submissions</h1>
            <p className="text-sm text-zinc-500 mt-0.5">Review assignments and provide feedback</p>
          </div>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s, i) => (
            <div key={s.id} className="relative">
              {/* Card */}
              <div className={`rounded-2xl overflow-hidden bg-gradient-to-br ${cardGradients[i % cardGradients.length]} text-white p-5 flex flex-col justify-between min-h-[220px]`}>
                {/* Status badge */}
                <div className="flex items-start justify-between">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${
                    s.status === "PENDING"
                      ? "bg-amber-400 text-amber-900"
                      : s.status === "REVIEWED"
                      ? "bg-emerald-400 text-emerald-900"
                      : "bg-red-400 text-red-900"
                  }`}>
                    {s.status === "NEEDS_REVISION" ? "Needs Revision" : s.status === "PENDING" ? "Pending" : "Reviewed"}
                  </span>
                  {s.grade && (
                    <span className="px-2.5 py-1 bg-white/20 rounded-full text-[11px] font-bold">
                      Grade: {s.grade}
                    </span>
                  )}
                </div>

                {/* Background icon */}
                <div className="absolute top-10 right-4 opacity-10">
                  <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>

                {/* Content */}
                <div className="mt-auto">
                  <h3 className="text-lg font-bold leading-tight mb-1">{s.assignment.title}</h3>
                  <p className="text-xs text-white/70 mb-1">{s.assignment.course.title}</p>

                  {/* Student info */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-[9px] font-bold">
                      {s.user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs text-white/80">{s.user.name}</span>
                    <span className="text-[10px] text-white/50">
                      {new Date(s.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>

                  {/* Action button */}
                  <button
                    onClick={() => {
                      setReviewingId(s.id);
                      setFeedback(s.feedback || "");
                      setGrade(s.grade || "");
                      setReviewStatus(s.status === "NEEDS_REVISION" ? "NEEDS_REVISION" : "REVIEWED");
                    }}
                    className="w-full px-3 py-2 bg-white text-zinc-900 rounded-xl text-xs font-semibold hover:bg-zinc-100 transition flex items-center justify-center gap-1.5"
                  >
                    {s.status === "PENDING" ? "Review Submission" : "View / Edit Review"}
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Review Modal */}
              {reviewingId === s.id && (
                <div className="fixed inset-0 bg-zinc-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-zinc-100 max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-bold text-zinc-900">{s.assignment.title}</h2>
                      <button onClick={() => setReviewingId(null)} className="w-8 h-8 rounded-lg bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center">
                        <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    <div className="text-xs text-zinc-500 mb-3">
                      {s.assignment.course.title} &middot; {s.user.name} ({s.user.email}) &middot; {new Date(s.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </div>

                    {/* Submission content */}
                    <div className="p-4 bg-zinc-50 rounded-xl mb-4">
                      <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                        {s.type === "WRITTEN" ? "Written Response" : s.type === "BOTH" ? "Written + Photo" : "Photo Submission"}
                      </p>
                      {s.content && <p className="text-sm text-zinc-700 whitespace-pre-wrap">{s.content}</p>}
                      {s.imageUrls.length > 0 && (
                        <div className="flex gap-3 mt-2 flex-wrap">
                          {s.imageUrls.map((url, j) => (
                            <a key={j} href={url} target="_blank" rel="noopener noreferrer"
                              className="text-xs text-[#7C3AED] hover:underline flex items-center gap-1">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              Image {j + 1}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Review form */}
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setReviewStatus("REVIEWED")}
                          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${
                            reviewStatus === "REVIEWED" ? "bg-emerald-600 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                          }`}
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => setReviewStatus("NEEDS_REVISION")}
                          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${
                            reviewStatus === "NEEDS_REVISION" ? "bg-amber-500 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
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
                        className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-zinc-900/10 focus:outline-none resize-none"
                      />
                      <input
                        type="text"
                        value={grade}
                        onChange={e => setGrade(e.target.value)}
                        placeholder="Grade (e.g. A, B+, 85%)"
                        className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-zinc-900/10 focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => setReviewingId(null)}
                          className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 py-2.5 rounded-xl text-sm font-semibold transition"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleReview(s.id)}
                          disabled={saving}
                          className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white py-2.5 rounded-xl text-sm font-semibold transition disabled:opacity-50"
                        >
                          {saving ? "Saving..." : "Submit Review"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
