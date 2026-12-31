"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Session {
  id: string;
  title: string;
  speaker: string;
  description: string;
  youtubeUrl: string;
  date: string;
  type: string;
  isActive: boolean;
  orderIndex: number;
}

const sessionTypes = ["Islamic Lecture", "Reminder", "Beneficial Talk", "Quran Session", "Q&A Session"];

export default function AdminTarbiyahPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Session | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "", speaker: "", description: "", youtubeUrl: "", date: "", type: "Islamic Lecture", orderIndex: 0,
  });
  const [saving, setSaving] = useState(false);

  async function loadSessions() {
    const res = await fetch("/api/tarbiyah");
    const data = await res.json();
    setSessions(data);
    setLoading(false);
  }

  useEffect(() => { loadSessions(); }, []);

  function openAdd() {
    setEditing(null);
    setForm({ title: "", speaker: "", description: "", youtubeUrl: "", date: "", type: "Islamic Lecture", orderIndex: sessions.length });
    setShowForm(true);
  }

  function openEdit(s: Session) {
    setEditing(s);
    setForm({ title: s.title, speaker: s.speaker, description: s.description, youtubeUrl: s.youtubeUrl, date: s.date, type: s.type, orderIndex: s.orderIndex });
    setShowForm(true);
  }

  async function handleSave() {
    setSaving(true);
    if (editing) {
      await fetch("/api/tarbiyah", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editing.id, ...form, isActive: editing.isActive }),
      });
    } else {
      await fetch("/api/tarbiyah", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setShowForm(false);
    setSaving(false);
    loadSessions();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this session?")) return;
    await fetch("/api/tarbiyah", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    loadSessions();
  }

  async function toggleActive(s: Session) {
    await fetch("/api/tarbiyah", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...s, isActive: !s.isActive }),
    });
    loadSessions();
  }

  const inputClass = "w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93]";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link href="/admin" className="text-xs text-[#40BF93] hover:underline mb-1 inline-block">&larr; Back to Admin</Link>
          <h1 className="text-2xl font-extrabold text-zinc-900">Manage Tarbiyah Sessions</h1>
          <p className="text-sm text-zinc-500 mt-1">Add, edit, or remove Islamic lectures and reminders</p>
        </div>
        <button onClick={openAdd}
          className="bg-[#40BF93] hover:bg-[#36a67f] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition">
          + Add Session
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl">
            <h2 className="text-lg font-bold text-zinc-900 mb-4">{editing ? "Edit Session" : "Add New Session"}</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-zinc-500 mb-1 block">Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., The Importance of Sincerity" className={inputClass} />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-500 mb-1 block">Speaker</label>
                <input value={form.speaker} onChange={(e) => setForm({ ...form, speaker: e.target.value })}
                  placeholder="e.g., Muallimah Fatimah" className={inputClass} />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-500 mb-1 block">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief description of the session" className={`${inputClass} resize-none`} rows={3} />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-500 mb-1 block">YouTube URL</label>
                <input value={form.youtubeUrl} onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..." className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-zinc-500 mb-1 block">Schedule</label>
                  <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                    placeholder="e.g., Every Sunday, 7 PM UAE" className={inputClass} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-500 mb-1 block">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className={inputClass}>
                    {sessionTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-5">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-zinc-500 hover:text-zinc-900 transition">Cancel</button>
              <button onClick={handleSave} disabled={saving || !form.title || !form.youtubeUrl}
                className="bg-zinc-900 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition disabled:opacity-50">
                {saving ? "Saving..." : editing ? "Update" : "Add Session"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sessions List */}
      {loading ? (
        <div className="text-center py-16 text-zinc-400 text-sm">Loading...</div>
      ) : sessions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-zinc-200 p-16 text-center">
          <p className="text-zinc-500 text-sm mb-4">No Tarbiyah sessions yet</p>
          <button onClick={openAdd} className="px-5 py-2 bg-zinc-900 text-white rounded-xl text-sm font-semibold hover:bg-zinc-800 transition">
            Add Your First Session
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => (
            <div key={s.id} className={`bg-white border border-zinc-200 rounded-2xl p-5 transition ${!s.isActive ? "opacity-50" : ""}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">{s.type}</span>
                    {!s.isActive && <span className="text-xs text-red-500 font-medium">Hidden</span>}
                  </div>
                  <h3 className="font-semibold text-zinc-900">{s.title}</h3>
                  <p className="text-xs text-zinc-500 mt-0.5">{s.speaker} &middot; {s.date}</p>
                  <p className="text-xs text-zinc-400 mt-1 truncate">{s.youtubeUrl}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => toggleActive(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${s.isActive ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200" : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"}`}>
                    {s.isActive ? "Active" : "Hidden"}
                  </button>
                  <button onClick={() => openEdit(s)}
                    className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded-lg text-xs font-medium transition">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(s.id)}
                    className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-medium transition">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
