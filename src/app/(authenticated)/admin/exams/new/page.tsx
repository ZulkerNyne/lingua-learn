"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Course {
  id: string;
  title: string;
}

interface QuestionInput {
  text: string;
  type: string;
  options: string[];
  correctAnswer: string;
  points: number;
}

export default function NewExamPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [duration, setDuration] = useState(60);
  const [questions, setQuestions] = useState<QuestionInput[]>([
    { text: "", type: "MCQ", options: ["", "", "", ""], correctAnswer: "", points: 1 },
  ]);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((data) => setCourses(data.courses));
  }, []);

  function addQuestion() {
    setQuestions([
      ...questions,
      { text: "", type: "MCQ", options: ["", "", "", ""], correctAnswer: "", points: 1 },
    ]);
  }

  function updateQuestion(index: number, field: string, value: string | string[] | number) {
    const updated = [...questions];
    (updated[index] as unknown as Record<string, unknown>)[field] = value;
    setQuestions(updated);
  }

  function updateOption(qIndex: number, oIndex: number, value: string) {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  }

  function removeQuestion(index: number) {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/admin/exams", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseId,
        title,
        description,
        scheduledAt,
        duration,
        questions: questions.map((q) => ({
          ...q,
          options: q.type === "MCQ" ? q.options.filter(Boolean) : undefined,
        })),
      }),
    });

    if (res.ok) {
      router.push("/admin");
    }
    setLoading(false);
  }

  const inputClass =
    "w-full px-4 py-2.5 bg-[#f8fafc] border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#c8961e]/30 focus:border-[#c8961e] outline-none transition text-sm";

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-gray-500 hover:text-[#c8961e] transition flex items-center gap-1 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Admin
        </Link>
        <h1 className="text-2xl font-bold text-[#1a2332]">Create New Exam</h1>
        <p className="text-sm text-gray-500 mt-1">Set up a new exam with questions</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Exam Details */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h2 className="text-sm font-semibold text-[#1a2332] uppercase tracking-wider">Exam Details</h2>

          <div>
            <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Course</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className={inputClass}
              required
            >
              <option value="">Select a course</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Midterm Examination"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description..."
              className={`${inputClass} resize-none`}
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Scheduled Date & Time</label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Duration (minutes)</label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                min={5}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Questions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#1a2332] uppercase tracking-wider">
              Questions ({questions.length})
            </h2>
            <button
              type="button"
              onClick={addQuestion}
              className="px-4 py-2 bg-[#1a2332] text-white rounded-lg text-xs font-medium hover:bg-[#243447] transition flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Question
            </button>
          </div>

          <div className="space-y-4">
            {questions.map((q, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-100 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#c8961e] uppercase tracking-wider">
                    Question {i + 1}
                  </span>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(i)}
                      className="text-red-400 hover:text-red-600 text-xs font-medium transition"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  value={q.text}
                  onChange={(e) => updateQuestion(i, "text", e.target.value)}
                  placeholder="Enter question text..."
                  className={inputClass}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={q.type}
                    onChange={(e) => updateQuestion(i, "type", e.target.value)}
                    className={inputClass}
                  >
                    <option value="MCQ">Multiple Choice</option>
                    <option value="TRUE_FALSE">True/False</option>
                    <option value="SHORT_ANSWER">Short Answer</option>
                  </select>
                  <input
                    type="number"
                    value={q.points}
                    onChange={(e) => updateQuestion(i, "points", Number(e.target.value))}
                    min={1}
                    placeholder="Points"
                    className={inputClass}
                  />
                </div>

                {q.type === "MCQ" && (
                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, j) => (
                      <input
                        key={j}
                        type="text"
                        value={opt}
                        onChange={(e) => updateOption(i, j, e.target.value)}
                        placeholder={`Option ${j + 1}`}
                        className={inputClass}
                      />
                    ))}
                  </div>
                )}

                <input
                  type="text"
                  value={q.correctAnswer}
                  onChange={(e) => updateQuestion(i, "correctAnswer", e.target.value)}
                  placeholder="Correct answer (must match an option exactly)"
                  className="w-full px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-300 focus:border-emerald-400 outline-none transition text-sm"
                  required
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#c8961e] text-white py-2.5 rounded-lg font-medium hover:bg-[#a67c17] transition disabled:opacity-50 text-sm"
        >
          {loading ? "Creating Exam..." : "Create Exam"}
        </button>
      </form>
    </div>
  );
}
