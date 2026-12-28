"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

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

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Create New Exam</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="font-semibold text-lg">Exam Details</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
              required
            >
              <option value="">Select a course</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none resize-none"
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Scheduled Date & Time</label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                min={5}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Questions</h2>
            <button
              type="button"
              onClick={addQuestion}
              className="px-4 py-2 bg-[#2c3e50] text-white rounded-lg text-sm font-medium hover:opacity-90 transition"
            >
              + Add Question
            </button>
          </div>

          {questions.map((q, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#d4a017]">
                  Question {i + 1}
                </span>
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(i)}
                    className="text-red-400 hover:text-red-600 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div>
                <input
                  type="text"
                  value={q.text}
                  onChange={(e) => updateQuestion(i, "text", e.target.value)}
                  placeholder="Question text"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <select
                    value={q.type}
                    onChange={(e) => updateQuestion(i, "type", e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
                  >
                    <option value="MCQ">Multiple Choice</option>
                    <option value="TRUE_FALSE">True/False</option>
                    <option value="SHORT_ANSWER">Short Answer</option>
                  </select>
                </div>
                <div>
                  <input
                    type="number"
                    value={q.points}
                    onChange={(e) => updateQuestion(i, "points", Number(e.target.value))}
                    min={1}
                    placeholder="Points"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
                  />
                </div>
              </div>

              {q.type === "MCQ" && (
                <div className="space-y-2">
                  {q.options.map((opt, j) => (
                    <input
                      key={j}
                      type="text"
                      value={opt}
                      onChange={(e) => updateOption(i, j, e.target.value)}
                      placeholder={`Option ${j + 1}`}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none text-sm"
                    />
                  ))}
                </div>
              )}

              <div>
                <input
                  type="text"
                  value={q.correctAnswer}
                  onChange={(e) => updateQuestion(i, "correctAnswer", e.target.value)}
                  placeholder="Correct answer (must match an option exactly)"
                  className="w-full px-4 py-2.5 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-green-50"
                  required
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#d4a017] text-white py-3 rounded-lg font-semibold text-lg hover:bg-[#b8860b] transition disabled:opacity-50"
        >
          {loading ? "Creating Exam..." : "Create Exam"}
        </button>
      </form>
    </div>
  );
}
