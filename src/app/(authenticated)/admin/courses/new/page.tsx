"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewCoursePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [semester, setSemester] = useState(1);
  const [price, setPrice] = useState(0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        semester,
        price: Math.round(price * 100),
      }),
    });

    if (res.ok) {
      router.push("/admin");
    }
    setLoading(false);
  }

  const inputClass =
    "w-full px-4 py-2.5 border border-zinc-200 rounded-lg focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] outline-none transition text-sm";

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-zinc-500 hover:text-[#40BF93] transition flex items-center gap-1 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Admin
        </Link>
        <h1 className="text-2xl font-extrabold text-zinc-900">Create New Course</h1>
        <p className="text-sm text-zinc-500 mt-1">Add a new course to the platform</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-zinc-200 p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-zinc-900 mb-1.5">Course Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Arabic Language Fundamentals"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-900 mb-1.5">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the course content and objectives..."
            className={`${inputClass} resize-none`}
            rows={4}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-zinc-900 mb-1.5">Semester</label>
            <input
              type="number"
              value={semester}
              onChange={(e) => setSemester(Number(e.target.value))}
              min={1}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-900 mb-1.5">Price (USD, 0 = free)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              min={0}
              step={0.01}
              className={inputClass}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-zinc-900 text-white py-2.5 rounded-lg font-semibold hover:bg-zinc-800 transition disabled:opacity-50 text-sm"
        >
          {loading ? "Creating..." : "Create Course"}
        </button>
      </form>
    </div>
  );
}
