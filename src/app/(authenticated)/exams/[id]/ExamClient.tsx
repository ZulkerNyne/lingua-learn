"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";

interface Question {
  id: string;
  text: string;
  type: string;
  options: string[] | null;
  points: number;
  orderIndex: number;
}

interface ExamClientProps {
  examId: string;
  examTitle: string;
  courseId: string;
  courseTitle: string;
  duration: number;
  questions: Question[];
  hasExistingAttempt: boolean;
}

export default function ExamClient({
  examId,
  examTitle,
  courseId,
  courseTitle,
  duration,
  questions,
  hasExistingAttempt,
}: ExamClientProps) {
  const router = useRouter();
  const [started, setStarted] = useState(hasExistingAttempt);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [warning, setWarning] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    totalQuestions: number;
    correctAnswers: number;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const submitExam = useCallback(async () => {
    if (submitting || submitted) return;
    setSubmitting(true);

    try {
      const res = await fetch(`/api/exams/${examId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, tabSwitchCount }),
      });
      const data = await res.json();
      setResult(data);
      setSubmitted(true);

      if (timerRef.current) clearInterval(timerRef.current);

      setTimeout(() => router.refresh(), 2000);
    } catch {
      setSubmitting(false);
    }
  }, [examId, answers, tabSwitchCount, submitting, submitted, router]);

  useEffect(() => {
    if (!started) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [started, submitExam]);

  // Anti-cheat: Tab visibility detection
  useEffect(() => {
    if (!started || submitted) return;

    function handleVisibilityChange() {
      if (document.hidden) {
        setTabSwitchCount((prev) => {
          const newCount = prev + 1;
          fetch(`/api/exams/${examId}/tab-switch`, { method: "POST" }).then(
            async (res) => {
              const data = await res.json();
              if (data.autoSubmit) {
                submitExam();
              } else {
                setWarning(data.warning);
                setTimeout(() => setWarning(""), 5000);
              }
            }
          );
          return newCount;
        });
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [started, submitted, examId, submitExam]);

  // Anti-cheat: Disable right-click
  useEffect(() => {
    if (!started || submitted) return;

    function handleContextMenu(e: MouseEvent) {
      e.preventDefault();
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (
        e.key === "PrintScreen" ||
        (e.ctrlKey && e.shiftKey && e.key === "S") ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.key === "u") ||
        (e.metaKey && e.shiftKey && (e.key === "3" || e.key === "4" || e.key === "5"))
      ) {
        e.preventDefault();
        setWarning("Screenshots and developer tools are not allowed during exams.");
        setTimeout(() => setWarning(""), 3000);
      }

      if (e.ctrlKey && e.key === "c") {
        e.preventDefault();
        setWarning("Copy is disabled during exams.");
        setTimeout(() => setWarning(""), 3000);
      }
    }

    function handleCopy(e: ClipboardEvent) {
      e.preventDefault();
    }

    function handleBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault();
    }

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("copy", handleCopy);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("copy", handleCopy);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [started, submitted]);

  // Anti-cheat: Blur detection (window loses focus)
  useEffect(() => {
    if (!started || submitted) return;

    function handleBlur() {
      setWarning(
        "Window focus lost. Please stay on this page during the exam."
      );
      setTimeout(() => setWarning(""), 3000);
    }

    window.addEventListener("blur", handleBlur);
    return () => window.removeEventListener("blur", handleBlur);
  }, [started, submitted]);

  async function handleStart() {
    await fetch(`/api/exams/${examId}/start`, { method: "POST" });
    setStarted(true);

    try {
      await document.documentElement.requestFullscreen();
    } catch {
      // fullscreen not supported or denied
    }
  }

  function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  if (submitted && result) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4"
        style={{ userSelect: "none" }}
      >
        <div className="bg-white rounded-xl shadow-lg p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-[#E0F2F1] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-[#40BF93]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2 text-zinc-900">Exam Submitted</h1>
          <p className="text-sm text-zinc-500 mb-6">
            Your exam has been submitted successfully. View your results on the course page.
          </p>
          <a
            href={`/courses/${courseId}`}
            className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-6 py-3 rounded-xl text-sm font-semibold transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            View My Progress
          </a>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-10 text-center">
          <h1 className="text-2xl font-bold mb-2">{examTitle}</h1>
          <p className="text-zinc-500 mb-6">{courseTitle}</p>

          <div className="grid grid-cols-3 gap-4 mb-8 text-center">
            <div className="bg-[#FAFAFA] rounded-lg p-4">
              <div className="text-2xl font-bold text-zinc-900">
                {questions.length}
              </div>
              <div className="text-sm text-zinc-500">Questions</div>
            </div>
            <div className="bg-[#FAFAFA] rounded-lg p-4">
              <div className="text-2xl font-bold text-zinc-900">
                {duration}
              </div>
              <div className="text-sm text-zinc-500">Minutes</div>
            </div>
            <div className="bg-[#FAFAFA] rounded-lg p-4">
              <div className="text-2xl font-bold text-zinc-900">60%</div>
              <div className="text-sm text-zinc-500">Pass</div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-left text-sm">
            <h3 className="font-semibold text-amber-800 mb-2">
              Exam Rules
            </h3>
            <ul className="text-amber-700 space-y-1">
              <li>&bull; Do not switch tabs or leave the exam window</li>
              <li>&bull; Screenshots and copy/paste are disabled</li>
              <li>&bull; Right-click is disabled</li>
              <li>&bull; The exam enters fullscreen mode</li>
              <li>&bull; 5 tab switches will auto-submit your exam</li>
              <li>&bull; The exam auto-submits when time runs out</li>
            </ul>
          </div>

          <button
            onClick={handleStart}
            className="w-full bg-[#40BF93] text-white py-3 rounded-lg font-semibold text-lg hover:bg-[#2d9a73] transition"
          >
            Start Exam
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div
      className="min-h-screen bg-[#FAFAFA] select-none"
      style={{ userSelect: "none" }}
    >
      {warning && (
        <div className="fixed top-0 left-0 right-0 bg-red-600 text-white text-center py-3 px-4 z-50 font-medium animate-pulse">
          {warning}
        </div>
      )}

      <div className="bg-white border-b border-zinc-200 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
        <div>
          <h1 className="font-semibold">{examTitle}</h1>
          <p className="text-sm text-zinc-500">{courseTitle}</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-sm text-zinc-500">
            Question {currentQuestion + 1} of {questions.length}
          </div>
          <div
            className={`font-mono text-lg font-bold px-4 py-1 rounded-lg ${
              timeLeft < 300
                ? "bg-red-100 text-red-600"
                : "bg-zinc-100 text-zinc-700"
            }`}
          >
            {formatTime(timeLeft)}
          </div>
          {tabSwitchCount > 0 && (
            <div className="text-sm text-red-500 font-medium">
              Warnings: {tabSwitchCount}/5
            </div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6 flex-wrap">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentQuestion(i)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition ${
                i === currentQuestion
                  ? "bg-[#40BF93] text-white"
                  : answers[questions[i].id]
                  ? "bg-green-100 text-green-700"
                  : "bg-zinc-100 text-zinc-600 hover:bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-8">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-lg font-medium flex-1">
              <span className="text-[#40BF93] mr-2">Q{currentQuestion + 1}.</span>
              {q.text}
            </h2>
            <span className="text-sm text-zinc-400 ml-4">
              {q.points} pt{q.points > 1 ? "s" : ""}
            </span>
          </div>

          {q.type === "MCQ" && q.options && (
            <div className="space-y-3">
              {(q.options as string[]).map((option, i) => (
                <label
                  key={i}
                  className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition ${
                    answers[q.id] === option
                      ? "border-[#40BF93] bg-[#40BF93]/5"
                      : "border-zinc-200 hover:border-zinc-200"
                  }`}
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={answers[q.id] === option}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: option }))
                    }
                    className="accent-[#40BF93]"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}

          {q.type === "TRUE_FALSE" && (
            <div className="space-y-3">
              {["True", "False"].map((option) => (
                <label
                  key={option}
                  className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition ${
                    answers[q.id] === option
                      ? "border-[#40BF93] bg-[#40BF93]/5"
                      : "border-zinc-200 hover:border-zinc-200"
                  }`}
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={answers[q.id] === option}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: option }))
                    }
                    className="accent-[#40BF93]"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}

          {q.type === "SHORT_ANSWER" && (
            <textarea
              value={answers[q.id] || ""}
              onChange={(e) =>
                setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
              }
              className="w-full px-4 py-3 border border-zinc-200 rounded-lg focus:ring-2 focus:ring-[#40BF93] focus:border-transparent outline-none resize-none"
              rows={4}
              placeholder="Type your answer..."
            />
          )}
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="px-6 py-2.5 border border-zinc-200 rounded-lg font-medium hover:bg-[#FAFAFA] transition disabled:opacity-30"
          >
            Previous
          </button>

          <div className="flex gap-3">
            {currentQuestion < questions.length - 1 ? (
              <button
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
                className="px-6 py-2.5 bg-zinc-900 text-white rounded-lg font-semibold hover:bg-zinc-800 transition"
              >
                Next
              </button>
            ) : (
              <button
                onClick={submitExam}
                disabled={submitting}
                className="px-8 py-2.5 bg-[#27ae60] text-white rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Exam"}
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-zinc-400">
          {Object.keys(answers).length} of {questions.length} questions answered
        </div>
      </div>
    </div>
  );
}
