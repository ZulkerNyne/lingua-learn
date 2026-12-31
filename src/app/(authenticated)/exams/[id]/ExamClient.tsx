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

interface ReviewItem {
  questionId: string;
  correctAnswer: string;
  studentAnswer: string;
  isCorrect: boolean;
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
  const [markedForReview, setMarkedForReview] = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [warning, setWarning] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    review: ReviewItem[];
  } | null>(null);
  const [timeTaken, setTimeTaken] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const submitExam = useCallback(async () => {
    if (submitting || submitted) return;
    setSubmitting(true);
    setTimeTaken(duration * 60 - timeLeft);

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
    } catch {
      setSubmitting(false);
    }
  }, [examId, answers, tabSwitchCount, submitting, submitted, duration, timeLeft]);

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

  useEffect(() => {
    if (!started || submitted) return;

    function handleContextMenu(e: MouseEvent) { e.preventDefault(); }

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

    function handleCopy(e: ClipboardEvent) { e.preventDefault(); }
    function handleBeforeUnload(e: BeforeUnloadEvent) { e.preventDefault(); }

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

  useEffect(() => {
    if (!started || submitted) return;
    function handleBlur() {
      setWarning("Window focus lost. Please stay on this page during the exam.");
      setTimeout(() => setWarning(""), 3000);
    }
    window.addEventListener("blur", handleBlur);
    return () => window.removeEventListener("blur", handleBlur);
  }, [started, submitted]);

  async function handleStart() {
    await fetch(`/api/exams/${examId}/start`, { method: "POST" });
    setStarted(true);
    try { await document.documentElement.requestFullscreen(); } catch {}
  }

  function formatTime(seconds: number) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  function toggleMarkForReview() {
    setMarkedForReview(prev => {
      const next = new Set(prev);
      if (next.has(currentQuestion)) next.delete(currentQuestion);
      else next.add(currentQuestion);
      return next;
    });
  }

  function getQuestionStatus(i: number) {
    const answered = !!answers[questions[i].id];
    const marked = markedForReview.has(i);
    const current = i === currentQuestion;
    if (current) return "current";
    if (marked && answered) return "marked-answered";
    if (marked) return "marked";
    if (answered) return "answered";
    return "unanswered";
  }

  function getStatusColor(status: string) {
    switch (status) {
      case "current": return "bg-[#2196F3] text-white ring-2 ring-[#2196F3]/30";
      case "answered": return "bg-[#4CAF50] text-white";
      case "marked": return "bg-[#9C27B0] text-white";
      case "marked-answered": return "bg-[#9C27B0] text-white ring-2 ring-[#4CAF50]";
      case "unanswered": return "bg-zinc-200 text-zinc-600";
      default: return "bg-zinc-200 text-zinc-600";
    }
  }

  // ── REVIEW MODE (after submission) ──
  if (submitted && result && reviewMode) {
    return (
      <div className="min-h-screen bg-[#FAFAFA]" style={{ userSelect: "none" }}>
        {/* Header */}
        <div className="bg-white border-b border-zinc-200 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div>
            <h1 className="font-bold text-zinc-900">{examTitle} — Review</h1>
            <p className="text-xs text-zinc-500">{courseTitle}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <span className={`text-2xl font-extrabold ${result.score >= 60 ? "text-[#4CAF50]" : "text-[#F44336]"}`}>
                {result.score}%
              </span>
              <p className="text-[10px] text-zinc-500">{result.correctAnswers}/{result.totalQuestions} correct</p>
            </div>
            <a
              href={`/courses/${courseId}`}
              className="bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-lg text-xs font-semibold transition"
            >
              Back to Course
            </a>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6 flex gap-5">
          {/* Questions review */}
          <div className="flex-1 space-y-4">
            {questions.map((q, i) => {
              const review = result.review.find(r => r.questionId === q.id);
              const isCorrect = review?.isCorrect ?? false;

              return (
                <div key={q.id} className={`bg-white rounded-xl border-2 p-5 ${
                  isCorrect ? "border-[#4CAF50]/30" : "border-[#F44336]/30"
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-sm font-medium flex-1">
                      <span className={`font-bold mr-2 ${isCorrect ? "text-[#4CAF50]" : "text-[#F44336]"}`}>
                        Q{i + 1}.
                      </span>
                      {q.text}
                    </h3>
                    <span className={`shrink-0 ml-3 w-7 h-7 rounded-full flex items-center justify-center ${
                      isCorrect ? "bg-[#E8F5E9]" : "bg-[#FFEBEE]"
                    }`}>
                      {isCorrect ? (
                        <svg className="w-4 h-4 text-[#4CAF50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-[#F44336]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                    </span>
                  </div>

                  {q.type === "MCQ" && q.options && (
                    <div className="space-y-2">
                      {(q.options as string[]).map((option, oi) => {
                        const isStudentAnswer = review?.studentAnswer === option;
                        const isCorrectAnswer = review?.correctAnswer.toLowerCase().trim() === option.toLowerCase().trim();
                        let borderClass = "border-zinc-200 bg-white";
                        if (isCorrectAnswer) borderClass = "border-[#4CAF50] bg-[#E8F5E9]";
                        else if (isStudentAnswer && !isCorrect) borderClass = "border-[#F44336] bg-[#FFEBEE]";

                        return (
                          <div key={oi} className={`flex items-center gap-3 p-3 rounded-lg border ${borderClass} text-sm`}>
                            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              isStudentAnswer ? (isCorrect ? "border-[#4CAF50] bg-[#4CAF50]" : "border-[#F44336] bg-[#F44336]") : "border-zinc-300"
                            }`}>
                              {isStudentAnswer && (
                                <span className="w-2 h-2 rounded-full bg-white" />
                              )}
                            </span>
                            <span className={isCorrectAnswer ? "font-semibold text-[#2E7D32]" : ""}>{option}</span>
                            {isCorrectAnswer && !isStudentAnswer && (
                              <span className="text-[10px] font-bold text-[#4CAF50] ml-auto">CORRECT ANSWER</span>
                            )}
                            {isStudentAnswer && !isCorrect && (
                              <span className="text-[10px] font-bold text-[#F44336] ml-auto">YOUR ANSWER</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.type === "TRUE_FALSE" && (
                    <div className="space-y-2">
                      {["True", "False"].map((option) => {
                        const isStudentAnswer = review?.studentAnswer === option;
                        const isCorrectAnswer = review?.correctAnswer.toLowerCase().trim() === option.toLowerCase().trim();
                        let borderClass = "border-zinc-200 bg-white";
                        if (isCorrectAnswer) borderClass = "border-[#4CAF50] bg-[#E8F5E9]";
                        else if (isStudentAnswer && !isCorrect) borderClass = "border-[#F44336] bg-[#FFEBEE]";

                        return (
                          <div key={option} className={`flex items-center gap-3 p-3 rounded-lg border ${borderClass} text-sm`}>
                            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              isStudentAnswer ? (isCorrect ? "border-[#4CAF50] bg-[#4CAF50]" : "border-[#F44336] bg-[#F44336]") : "border-zinc-300"
                            }`}>
                              {isStudentAnswer && <span className="w-2 h-2 rounded-full bg-white" />}
                            </span>
                            <span className={isCorrectAnswer ? "font-semibold text-[#2E7D32]" : ""}>{option}</span>
                            {isCorrectAnswer && !isStudentAnswer && (
                              <span className="text-[10px] font-bold text-[#4CAF50] ml-auto">CORRECT ANSWER</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.type === "SHORT_ANSWER" && (
                    <div className="space-y-2 text-sm">
                      <div className={`p-3 rounded-lg border ${isCorrect ? "border-[#4CAF50] bg-[#E8F5E9]" : "border-[#F44336] bg-[#FFEBEE]"}`}>
                        <p className="text-[10px] font-bold text-zinc-500 mb-1">YOUR ANSWER</p>
                        <p>{review?.studentAnswer || "(no answer)"}</p>
                      </div>
                      {!isCorrect && (
                        <div className="p-3 rounded-lg border border-[#4CAF50] bg-[#E8F5E9]">
                          <p className="text-[10px] font-bold text-[#4CAF50] mb-1">CORRECT ANSWER</p>
                          <p className="font-semibold text-[#2E7D32]">{review?.correctAnswer}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right sidebar — Score summary */}
          <div className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-20 space-y-3">
              <div className="bg-white rounded-xl border border-zinc-200 p-5 text-center">
                <div className={`text-4xl font-extrabold mb-1 ${result.score >= 60 ? "text-[#4CAF50]" : "text-[#F44336]"}`}>
                  {result.score}%
                </div>
                <p className="text-xs text-zinc-500 mb-3">
                  {result.score >= 90 ? "Distinction" : result.score >= 75 ? "Merit" : result.score >= 60 ? "Pass" : "Failed"}
                </p>
                <div className="space-y-2 text-xs text-left">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Correct</span>
                    <span className="font-bold text-[#4CAF50]">{result.correctAnswers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Wrong</span>
                    <span className="font-bold text-[#F44336]">{result.totalQuestions - result.correctAnswers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Total</span>
                    <span className="font-bold">{result.totalQuestions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Time taken</span>
                    <span className="font-bold">{formatTime(timeTaken)}</span>
                  </div>
                </div>
              </div>

              {/* Answer status grid */}
              <div className="bg-white rounded-xl border border-zinc-200 p-4">
                <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3">Answer Status</h4>
                <div className="grid grid-cols-5 gap-1.5">
                  {questions.map((q, i) => {
                    const review = result.review.find(r => r.questionId === q.id);
                    return (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                          review?.isCorrect ? "bg-[#4CAF50]" : "bg-[#F44336]"
                        }`}
                      >
                        {i + 1}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-3 flex gap-3 text-[10px] text-zinc-500">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-[#4CAF50]" /> Correct
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-[#F44336]" /> Wrong
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── SUBMISSION RESULT (before review) ──
  if (submitted && result) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#FAFAFA]" style={{ userSelect: "none" }}>
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center border border-zinc-200">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 ${
            result.score >= 60 ? "bg-[#E8F5E9]" : "bg-[#FFEBEE]"
          }`}>
            {result.score >= 60 ? (
              <svg className="w-10 h-10 text-[#4CAF50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-10 h-10 text-[#F44336]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>

          <h1 className="text-2xl font-extrabold text-zinc-900 mb-1">Exam Submitted!</h1>
          <p className="text-sm text-zinc-500 mb-5">{examTitle}</p>

          <div className={`text-5xl font-extrabold mb-1 ${result.score >= 60 ? "text-[#4CAF50]" : "text-[#F44336]"}`}>
            {result.score}%
          </div>
          <p className="text-sm text-zinc-500 mb-6">
            {result.correctAnswers} of {result.totalQuestions} correct &bull; {formatTime(timeTaken)} taken
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setReviewMode(true)}
              className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-xl text-sm font-semibold transition"
            >
              Review Answers
            </button>
            <a
              href={`/courses/${courseId}`}
              className="flex-1 border border-zinc-200 hover:bg-zinc-50 text-zinc-700 py-3 rounded-xl text-sm font-semibold transition text-center"
            >
              Back to Course
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ── START SCREEN ──
  if (!started) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-10 text-center">
          <h1 className="text-2xl font-bold mb-2">{examTitle}</h1>
          <p className="text-zinc-500 mb-6">{courseTitle}</p>

          <div className="grid grid-cols-3 gap-4 mb-8 text-center">
            <div className="bg-[#FAFAFA] rounded-lg p-4">
              <div className="text-2xl font-bold text-zinc-900">{questions.length}</div>
              <div className="text-sm text-zinc-500">Questions</div>
            </div>
            <div className="bg-[#FAFAFA] rounded-lg p-4">
              <div className="text-2xl font-bold text-zinc-900">{duration}</div>
              <div className="text-sm text-zinc-500">Minutes</div>
            </div>
            <div className="bg-[#FAFAFA] rounded-lg p-4">
              <div className="text-2xl font-bold text-zinc-900">60%</div>
              <div className="text-sm text-zinc-500">Pass</div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-left text-sm">
            <h3 className="font-semibold text-amber-800 mb-2">Exam Rules</h3>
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

  // ── EXAM IN PROGRESS ──
  const q = questions[currentQuestion];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-[#FAFAFA] select-none" style={{ userSelect: "none" }}>
      {/* Warning banner */}
      {warning && (
        <div className="fixed top-0 left-0 right-0 bg-red-600 text-white text-center py-3 px-4 z-50 font-medium animate-pulse">
          {warning}
        </div>
      )}

      {/* Top bar */}
      <div className="bg-white border-b border-zinc-200 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
        <div>
          <h1 className="font-bold text-zinc-900">{examTitle}</h1>
          <p className="text-xs text-zinc-500">{courseTitle}</p>
        </div>
        <div className="flex items-center gap-4">
          {/* Mark for review */}
          <button
            onClick={toggleMarkForReview}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition ${
              markedForReview.has(currentQuestion)
                ? "bg-[#F3E5F5] border-[#9C27B0] text-[#9C27B0]"
                : "border-zinc-200 text-zinc-500 hover:border-zinc-400"
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Mark for Review
          </button>

          {/* Timer */}
          <div className={`font-mono text-lg font-bold px-4 py-1.5 rounded-lg ${
            timeLeft < 300 ? "bg-red-100 text-red-600 animate-pulse" : "bg-[#E3F2FD] text-[#1565C0]"
          }`}>
            {formatTime(timeLeft)}
          </div>

          {tabSwitchCount > 0 && (
            <div className="text-xs text-red-500 font-bold bg-red-50 px-3 py-1.5 rounded-full">
              ⚠ {tabSwitchCount}/5
            </div>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 py-6 flex gap-5">
        {/* Question area */}
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <div className="flex justify-between items-start mb-5">
              <h2 className="text-base font-medium flex-1">
                <span className="text-[#2196F3] font-bold mr-2">{currentQuestion + 1}.</span>
                {q.text}
              </h2>
              <span className="text-xs text-zinc-400 ml-4 shrink-0 bg-zinc-100 px-2 py-1 rounded">
                {q.points} pt{q.points > 1 ? "s" : ""}
              </span>
            </div>

            {q.type === "MCQ" && q.options && (
              <div className="space-y-2.5">
                {(q.options as string[]).map((option, i) => {
                  const letter = String.fromCharCode(65 + i);
                  const selected = answers[q.id] === option;
                  return (
                    <label
                      key={i}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition ${
                        selected
                          ? "border-[#4CAF50] bg-[#E8F5E9]"
                          : "border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50"
                      }`}
                    >
                      <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 ${
                        selected ? "border-[#4CAF50] bg-[#4CAF50] text-white" : "border-zinc-300 text-zinc-500"
                      }`}>
                        {letter}
                      </span>
                      <input
                        type="radio"
                        name={q.id}
                        checked={selected}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: option }))}
                        className="sr-only"
                      />
                      <span className="text-sm">{option}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {q.type === "TRUE_FALSE" && (
              <div className="space-y-2.5">
                {["True", "False"].map((option) => {
                  const selected = answers[q.id] === option;
                  return (
                    <label
                      key={option}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition ${
                        selected
                          ? "border-[#4CAF50] bg-[#E8F5E9]"
                          : "border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50"
                      }`}
                    >
                      <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 ${
                        selected ? "border-[#4CAF50] bg-[#4CAF50] text-white" : "border-zinc-300 text-zinc-500"
                      }`}>
                        {option[0]}
                      </span>
                      <input
                        type="radio"
                        name={q.id}
                        checked={selected}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: option }))}
                        className="sr-only"
                      />
                      <span className="text-sm">{option}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {q.type === "SHORT_ANSWER" && (
              <textarea
                value={answers[q.id] || ""}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                className="w-full px-4 py-3 border-2 border-zinc-200 rounded-xl focus:ring-2 focus:ring-[#2196F3] focus:border-[#2196F3] outline-none resize-none text-sm"
                rows={4}
                placeholder="Type your answer..."
              />
            )}
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-4">
            <div className="text-xs text-zinc-500">
              Answered: <span className="font-bold text-zinc-900">{answeredCount}</span> / {questions.length}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (currentQuestion < questions.length - 1) {
                    setAnswers(prev => {
                      const copy = { ...prev };
                      delete copy[q.id];
                      return copy;
                    });
                    setCurrentQuestion(currentQuestion + 1);
                  }
                }}
                className="px-5 py-2.5 bg-[#FF9800] hover:bg-[#F57C00] text-white rounded-lg text-xs font-semibold transition"
              >
                SKIP
              </button>
              <button
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
                className="px-5 py-2.5 bg-[#2196F3] hover:bg-[#1976D2] text-white rounded-lg text-xs font-semibold transition disabled:opacity-30"
              >
                PREVIOUS
              </button>
              <button
                onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
                disabled={currentQuestion === questions.length - 1}
                className="px-5 py-2.5 bg-[#4CAF50] hover:bg-[#388E3C] text-white rounded-lg text-xs font-semibold transition disabled:opacity-30"
              >
                NEXT
              </button>
              <button
                onClick={submitExam}
                disabled={submitting}
                className="px-5 py-2.5 bg-[#F44336] hover:bg-[#D32F2F] text-white rounded-lg text-xs font-semibold transition disabled:opacity-50"
              >
                {submitting ? "..." : "SUBMIT"}
              </button>
            </div>
          </div>
        </div>

        {/* Right sidebar — Answer Status */}
        <div className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-20 space-y-3">
            <div className="bg-white rounded-xl border border-zinc-200 p-4">
              <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3">Answer Status</h3>
              <div className="grid grid-cols-5 gap-2">
                {questions.map((_, i) => {
                  const status = getQuestionStatus(i);
                  return (
                    <button
                      key={i}
                      onClick={() => setCurrentQuestion(i)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition ${getStatusColor(status)}`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 space-y-1.5 text-[10px] text-zinc-500">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#4CAF50]" /> Answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-zinc-200" /> Not Answered
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#9C27B0]" /> Marked for Review
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#2196F3]" /> Current
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-xl border border-zinc-200 p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">Answered</span>
                <span className="font-bold text-[#4CAF50]">{answeredCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Not Answered</span>
                <span className="font-bold text-zinc-600">{questions.length - answeredCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Marked</span>
                <span className="font-bold text-[#9C27B0]">{markedForReview.size}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
