"use client";

import { useState } from "react";
import Link from "next/link";

interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  type: string;
  dueDate: string | null;
  isActive: boolean;
  createdAt: string;
  course: { id: string; title: string };
  _count: { submissions: number };
}

interface Course {
  id: string;
  title: string;
}

const cardGradients = [
  "from-emerald-600 to-teal-700",
  "from-violet-600 to-purple-700",
  "from-rose-600 to-pink-700",
  "from-blue-600 to-indigo-700",
  "from-amber-600 to-orange-700",
];

const typeLabels: Record<string, string> = {
  PHOTO_UPLOAD: "Photo Upload",
  WRITTEN: "Written",
  BOTH: "Photo + Written",
};

export default function AssignmentsAdmin({
  assignments: initial,
  courses,
}: {
  assignments: Assignment[];
  courses: Course[];
}) {
  const [assignments, setAssignments] = useState(initial);
  const [showCreate, setShowCreate] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    courseId: "",
    title: "",
    description: "",
    type: "PHOTO_UPLOAD",
    dueDate: "",
  });
  const [saving, setSaving] = useState(false);

  function resetForm() {
    setForm({ courseId: "", title: "", description: "", type: "PHOTO_UPLOAD", dueDate: "" });
    setShowCreate(false);
    setEditId(null);
  }

  function startEdit(a: Assignment) {
    setEditId(a.id);
    setShowCreate(true);
    setForm({
      courseId: a.courseId,
      title: a.title,
      description: a.description,
      type: a.type,
      dueDate: a.dueDate ? a.dueDate.slice(0, 10) : "",
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) {
        const res = await fetch(`/api/assignments/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          const updated = await res.json();
          setAssignments((prev) =>
            prev.map((a) =>
              a.id === editId
                ? { ...a, ...updated, course: courses.find((c) => c.id === updated.courseId) || a.course }
                : a
            )
          );
        }
      } else {
        const res = await fetch("/api/assignments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          const created = await res.json();
          const course = courses.find((c) => c.id === created.courseId);
          setAssignments((prev) => [
            { ...created, course: course || { id: created.courseId, title: "Unknown" }, _count: { submissions: 0 } },
            ...prev,
          ]);
        }
      }
      resetForm();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this assignment? All submissions will be removed.")) return;
    const res = await fetch(`/api/assignments/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAssignments((prev) => prev.filter((a) => a.id !== id));
    }
  }

  async function toggleActive(a: Assignment) {
    const res = await fetch(`/api/assignments/${a.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !a.isActive }),
    });
    if (res.ok) {
      setAssignments((prev) =>
        prev.map((x) => (x.id === a.id ? { ...x, isActive: !x.isActive } : x))
      );
    }
  }

  function isDueSoon(d: string | null) {
    if (!d) return false;
    const diff = new Date(d).getTime() - Date.now();
    return diff > 0 && diff < 3 * 24 * 60 * 60 * 1000;
  }

  function isPastDue(d: string | null) {
    if (!d) return false;
    return new Date(d).getTime() < Date.now();
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="w-9 h-9 rounded-xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition">
            <svg className="w-4 h-4 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900">Manage Assignments</h1>
            <p className="text-sm text-zinc-500 mt-0.5">{assignments.length} assignments across all courses</p>
          </div>
        </div>
        <button
          onClick={() => { resetForm(); setShowCreate(true); }}
          className="px-5 py-2.5 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Assignment
        </button>
      </div>

      {/* Create/Edit Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-zinc-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-zinc-100">
            <h2 className="text-lg font-bold text-zinc-900 mb-4">
              {editId ? "Edit Assignment" : "Create New Assignment"}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Course</label>
                <select
                  value={form.courseId}
                  onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                  required
                  className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                >
                  <option value="">Select a course</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  placeholder="e.g. Surah Al-Fatiha Recitation"
                  className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                  rows={3}
                  placeholder="Describe what students need to submit"
                  className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                  >
                    <option value="PHOTO_UPLOAD">Photo Upload</option>
                    <option value="WRITTEN">Written</option>
                    <option value="BOTH">Photo + Written</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Due Date (optional)</label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                    className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button type="button" onClick={resetForm} className="px-4 py-2.5 text-sm font-medium text-zinc-500 hover:text-zinc-900">
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl text-sm font-semibold hover:bg-zinc-800 transition disabled:opacity-50"
              >
                {saving ? "Saving..." : editId ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Assignment Grid Cards */}
      {assignments.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-zinc-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-sm text-zinc-500">No assignments yet. Create your first one above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {assignments.map((a, i) => (
            <div
              key={a.id}
              className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${cardGradients[i % cardGradients.length]} text-white p-5 flex flex-col justify-between min-h-[200px]`}
            >
              {/* Status badges */}
              <div className="flex items-start justify-between">
                <div className="flex flex-wrap gap-2">
                  {a.dueDate && isDueSoon(a.dueDate) && (
                    <span className="px-2.5 py-1 bg-red-500 rounded-full text-[11px] font-bold uppercase tracking-wide flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Due Soon
                    </span>
                  )}
                  {a.dueDate && isPastDue(a.dueDate) && (
                    <span className="px-2.5 py-1 bg-red-900/60 rounded-full text-[11px] font-bold uppercase tracking-wide">
                      Past Due
                    </span>
                  )}
                  {!a.isActive && (
                    <span className="px-2.5 py-1 bg-black/30 rounded-full text-[11px] font-bold uppercase tracking-wide">
                      Inactive
                    </span>
                  )}
                </div>

                {/* Three dot menu */}
                <div className="relative group">
                  <button className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="6" r="1.5" />
                      <circle cx="12" cy="12" r="1.5" />
                      <circle cx="12" cy="18" r="1.5" />
                    </svg>
                  </button>
                  <div className="absolute right-0 top-9 bg-white rounded-xl shadow-xl border border-zinc-200 py-1 min-w-[140px] hidden group-hover:block z-10">
                    <button onClick={() => startEdit(a)} className="w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50">
                      Edit
                    </button>
                    <button onClick={() => toggleActive(a)} className="w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50">
                      {a.isActive ? "Deactivate" : "Activate"}
                    </button>
                    <button onClick={() => handleDelete(a.id)} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Book icon */}
              <div className="absolute top-12 right-4 opacity-15">
                <svg className="w-20 h-20" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>

              {/* Content */}
              <div className="mt-auto">
                <h3 className="text-lg font-bold leading-tight mb-1">{a.title}</h3>
                <p className="text-xs text-white/70 mb-2">
                  {a.course.title} &middot; {a.dueDate ? new Date(a.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "No deadline"}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 bg-white/15 rounded-full text-[11px] font-semibold">
                      {typeLabels[a.type] || a.type}
                    </span>
                    <span className="text-[11px] text-white/70">
                      {a._count.submissions} submission{a._count.submissions !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <Link
                    href="/admin/submissions"
                    className="px-3 py-1.5 bg-white text-zinc-900 rounded-lg text-xs font-semibold hover:bg-zinc-100 transition flex items-center gap-1"
                  >
                    View Submissions
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
