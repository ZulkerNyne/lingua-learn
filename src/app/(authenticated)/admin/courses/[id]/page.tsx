"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Lecture {
  id?: string;
  title: string;
  description: string;
  youtubeUrl: string;
  orderIndex: number;
}

interface ExamData {
  id: string;
  title: string;
  afterLecture: number;
}

export default function AdminCourseEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [semester, setSemester] = useState(1);
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("general");
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [exams, setExams] = useState<ExamData[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/courses/${id}`);
      const data = await res.json();
      const course = data.course;
      setTitle(course.title);
      setDescription(course.description);
      setSemester(course.semester);
      setPrice(course.price);
      setCategory(course.category);
      setLectures(course.lectures.map((l: { id: string; title: string; description: string | null; youtubeUrl: string | null; orderIndex: number }) => ({
        id: l.id,
        title: l.title,
        description: l.description || "",
        youtubeUrl: l.youtubeUrl || "",
        orderIndex: l.orderIndex,
      })));
      setExams(course.exams.map((e: { id: string; title: string; afterLecture?: number }) => ({
        id: e.id,
        title: e.title,
        afterLecture: e.afterLecture ?? 0,
      })));
      setLoading(false);
    }
    load();
  }, [id]);

  async function handleSave() {
    setSaving(true);
    await fetch(`/api/courses/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, semester, price, category, lectures, exams }),
    });
    setSaving(false);
    router.push("/admin");
  }

  function addLecture() {
    setLectures(prev => [...prev, {
      title: `Lecture ${prev.length + 1}`,
      description: "",
      youtubeUrl: "",
      orderIndex: prev.length + 1,
    }]);
  }

  function updateLecture(idx: number, field: string, value: string | number) {
    setLectures(prev => prev.map((l, i) => i === idx ? { ...l, [field]: value } : l));
  }

  function removeLecture(idx: number) {
    setLectures(prev => prev.filter((_, i) => i !== idx).map((l, i) => ({ ...l, orderIndex: i + 1 })));
  }

  const inputClass = "w-full px-4 py-2.5 border border-zinc-200 rounded-lg focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] outline-none transition text-sm";

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center">
        <div className="w-8 h-8 border-2 border-zinc-200 border-t-[#40BF93] rounded-full animate-spin mx-auto" />
        <p className="text-sm text-zinc-500 mt-3">Loading course...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Link href="/admin" className="text-sm text-zinc-500 hover:text-[#40BF93] transition flex items-center gap-1 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Admin
        </Link>
        <h1 className="text-2xl font-extrabold text-zinc-900">Edit Course</h1>
        <p className="text-sm text-zinc-500 mt-1">Manage details, lectures, videos, pricing, and exam placement</p>
      </div>

      {/* Course Details */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-5 mb-6">
        <h2 className="text-base font-bold text-zinc-900">Course Details</h2>
        <div>
          <label className="block text-sm font-medium text-zinc-900 mb-1.5">Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-900 mb-1.5">Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} className={`${inputClass} resize-none`} rows={3} />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-zinc-900 mb-1.5">Semester</label>
            <input type="number" value={semester} onChange={e => setSemester(Number(e.target.value))} min={1} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-900 mb-1.5">Price (0 = free)</label>
            <input type="number" value={price} onChange={e => setPrice(Number(e.target.value))} min={0} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-900 mb-1.5">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} className={inputClass}>
              <option value="general">General</option>
              <option value="aqeedah">Aqeedah</option>
              <option value="fiqh">Fiqh</option>
              <option value="arabic">Arabic</option>
              <option value="hadith">Hadith</option>
              <option value="tafsir">Tafsir</option>
              <option value="seerah">Seerah</option>
              <option value="tajweed">Tajweed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lectures */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-zinc-900">Lectures ({lectures.length})</h2>
          <button onClick={addLecture} className="text-xs bg-[#40BF93] hover:bg-[#2d9a73] text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Lecture
          </button>
        </div>

        {lectures.map((lec, i) => (
          <div key={i} className="border border-zinc-100 rounded-lg p-4 space-y-3 bg-zinc-50">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-500 uppercase">Lecture {i + 1}</span>
              <button onClick={() => removeLecture(i)} className="text-xs text-red-400 hover:text-red-600 transition">Remove</button>
            </div>
            <input
              type="text" value={lec.title} onChange={e => updateLecture(i, "title", e.target.value)}
              placeholder="Lecture title" className={inputClass}
            />
            <textarea
              value={lec.description} onChange={e => updateLecture(i, "description", e.target.value)}
              placeholder="Lecture description (optional)" className={`${inputClass} resize-none`} rows={2}
            />
            <div>
              <label className="block text-xs font-medium text-zinc-600 mb-1">YouTube Video URL</label>
              <input
                type="url" value={lec.youtubeUrl} onChange={e => updateLecture(i, "youtubeUrl", e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..." className={inputClass}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Exam Placement */}
      {exams.length > 0 && (
        <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-4 mb-6">
          <h2 className="text-base font-bold text-zinc-900">Exam Placement</h2>
          <p className="text-xs text-zinc-500">Set which lecture each exam appears after (0 = end of course)</p>

          {exams.map((exam, i) => (
            <div key={exam.id} className="flex items-center gap-4 p-3 bg-zinc-50 rounded-lg border border-zinc-100">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-900">{exam.title}</p>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-zinc-500 whitespace-nowrap">After lecture:</label>
                <select
                  value={exam.afterLecture}
                  onChange={e => setExams(prev => prev.map((ex, j) => j === i ? { ...ex, afterLecture: Number(e.target.value) } : ex))}
                  className="px-3 py-1.5 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] outline-none"
                >
                  <option value={0}>End of course (Final)</option>
                  {lectures.map((_, li) => (
                    <option key={li} value={li + 1}>Lecture {li + 1}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full bg-zinc-900 text-white py-3 rounded-xl font-semibold hover:bg-zinc-800 transition disabled:opacity-50 text-sm mb-8"
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}
