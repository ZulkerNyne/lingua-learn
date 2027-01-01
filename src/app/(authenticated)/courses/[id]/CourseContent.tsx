"use client";

import { useState } from "react";

type Lecture = {
  id: string;
  title: string;
  description: string | null;
  videoUrl: string | null;
  youtubeUrl: string | null;
  audioUrl: string | null;
  orderIndex: number;
};

type Resource = {
  id: string;
  title: string;
  fileUrl: string;
  type: string;
};

type Completion = {
  lectureId: string;
  attended: boolean;
};

type Exam = {
  id: string;
  title: string;
  duration: number;
  scheduledAt: string;
  afterLecture: number;
  _count: { questions: number };
};

type Props = {
  courseTitle: string;
  courseDescription: string;
  lectures: Lecture[];
  resources: Resource[];
  completions: Completion[];
  isEnrolled: boolean;
  price: number;
  courseId: string;
  exams: Exam[];
  attendedCount: number;
  totalLectures: number;
};

function getYoutubeEmbedUrl(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function ExamCard({ exam, isEnrolled }: { exam: Exam; isEnrolled: boolean }) {
  return (
    <div className="bg-white border border-[#E4E4E7] p-5 my-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#F4F4F5] flex items-center justify-center">
            <svg className="w-4 h-4 text-[#09090B]" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-[#09090B]">{exam.title}</h3>
            <p className="text-[11px] text-[#A1A1AA] mt-0.5 tabular-nums">{exam.duration} min &middot; {exam._count.questions} questions</p>
          </div>
        </div>
        {isEnrolled ? (
          <a href={`/exams/${exam.id}`}
            className="px-4 py-2 bg-[#09090B] hover:bg-[#27272A] text-white text-[11px] font-semibold transition">
            Take Exam
          </a>
        ) : (
          <span className="text-[11px] text-[#A1A1AA] flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Locked
          </span>
        )}
      </div>
    </div>
  );
}

export default function CourseContent({
  lectures,
  resources,
  completions,
  isEnrolled,
  price,
  courseId,
  exams,
  totalLectures,
}: Props) {
  const [attended, setAttended] = useState<Set<string>>(new Set(completions.filter(c => c.attended).map(c => c.lectureId)));
  const [marking, setMarking] = useState<string | null>(null);
  const [showBypass, setShowBypass] = useState(false);
  const [bypassPw, setBypassPw] = useState("");
  const [bypassLoading, setBypassLoading] = useState(false);
  const [bypassError, setBypassError] = useState("");
  const [activeLesson, setActiveLesson] = useState(0);

  async function bypassEnroll() {
    if (!bypassPw.trim()) return;
    setBypassLoading(true);
    setBypassError("");
    try {
      const res = await fetch("/api/payments/bypass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, password: bypassPw }),
      });
      if (res.ok) {
        window.location.reload();
      } else {
        const data = await res.json();
        setBypassError(data.error || "Failed");
      }
    } catch {
      setBypassError("Network error");
    } finally {
      setBypassLoading(false);
    }
  }

  async function markAttendance(lectureId: string) {
    if (attended.has(lectureId) || marking) return;
    setMarking(lectureId);
    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lectureId }),
      });
      if (res.ok) {
        setAttended(prev => new Set([...prev, lectureId]));
      }
    } finally {
      setMarking(null);
    }
  }

  const currentAttendance = lectures.filter(l => attended.has(l.id)).length;
  const currentPercent = totalLectures > 0 ? Math.round((currentAttendance / totalLectures) * 100) : 0;

  const examsAfterLecture = new Map<number, Exam[]>();
  const examsAtEnd: Exam[] = [];
  for (const exam of exams) {
    if (exam.afterLecture > 0) {
      const existing = examsAfterLecture.get(exam.afterLecture) ?? [];
      existing.push(exam);
      examsAfterLecture.set(exam.afterLecture, existing);
    } else {
      examsAtEnd.push(exam);
    }
  }

  return (
    <div className="flex flex-col lg:flex-row gap-5 max-w-[1200px] mx-auto">
      {/* ─── LEFT SIDEBAR ─── */}
      <div className="w-full lg:w-[260px] shrink-0">
        <div className="lg:sticky lg:top-4 space-y-3">

          {/* Enrollment / Price */}
          {!isEnrolled && (
            <div className="bg-white border border-[#E4E4E7] p-5 text-center">
              <p className="text-2xl font-semibold text-[#09090B] tabular-nums mb-0.5">
                {price > 0 ? `$${(price / 100).toFixed(0)}` : "Free"}
              </p>
              <p className="text-[11px] text-[#A1A1AA] mb-4">One-time enrollment</p>
              <a
                href={`/api/payments/checkout?courseId=${courseId}`}
                className="block w-full bg-[#0D9488] hover:bg-[#0F766E] text-white py-2.5 text-[13px] font-semibold text-center transition"
              >
                {price > 0 ? "Enroll & Pay" : "Enroll for Free"}
              </a>
              <p className="text-[10px] text-[#A1A1AA] mt-2.5">Secure payment via Stripe</p>
              <button
                onClick={() => setShowBypass(!showBypass)}
                className="text-[10px] text-[#D4D4D8] hover:text-[#A1A1AA] mt-1.5 transition"
              >
                Admin test access
              </button>
              {showBypass && (
                <div className="mt-2.5 space-y-2">
                  <input
                    type="password"
                    value={bypassPw}
                    onChange={(e) => setBypassPw(e.target.value)}
                    placeholder="Enter password"
                    className="w-full border border-[#E4E4E7] px-3 py-2 text-xs focus:ring-1 focus:ring-[#09090B] focus:outline-none"
                    onKeyDown={(e) => e.key === "Enter" && bypassEnroll()}
                  />
                  <button
                    onClick={bypassEnroll}
                    disabled={bypassLoading}
                    className="w-full bg-[#09090B] hover:bg-[#27272A] text-white py-2 text-xs font-semibold transition disabled:opacity-50"
                  >
                    {bypassLoading ? "Enrolling..." : "Unlock Course"}
                  </button>
                  {bypassError && <p className="text-[10px] text-red-500">{bypassError}</p>}
                </div>
              )}
            </div>
          )}

          {/* Course Info */}
          <div className="bg-white border border-[#E4E4E7] p-4">
            <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-3">Course Info</h3>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-[13px] text-[#52525B]">
                <svg className="w-4 h-4 text-[#09090B]" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                <span className="tabular-nums">{totalLectures} Lectures</span>
              </div>
              <div className="flex items-center gap-2.5 text-[13px] text-[#52525B]">
                <svg className="w-4 h-4 text-[#09090B]" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                <span className="tabular-nums">{exams.length} Exam{exams.length !== 1 ? "s" : ""}</span>
              </div>
            </div>
          </div>

          {/* Attendance */}
          {isEnrolled && (
            <div className="bg-white border border-[#E4E4E7] p-4">
              <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-3">Attendance</h3>
              <div className="flex items-center justify-between text-[11px] text-[#52525B] mb-2">
                <span>Progress</span>
                <span className="font-semibold tabular-nums">{currentAttendance}/{totalLectures}</span>
              </div>
              <div className="h-1.5 bg-[#F4F4F5] overflow-hidden">
                <div
                  className="h-full bg-[#0D9488] transition-all duration-500"
                  style={{ width: `${currentPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-[#A1A1AA] mt-2 text-center tabular-nums">{currentPercent}% complete</p>
            </div>
          )}

          {/* Quick Nav */}
          <div className="bg-white border border-[#E4E4E7]">
            <div className="px-4 py-3 border-b border-[#E4E4E7]">
              <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">Quick Nav</h3>
            </div>
            <div className="max-h-[40vh] overflow-y-auto">
              {lectures.map((lecture, i) => (
                <button
                  key={lecture.id}
                  className={`w-full text-left px-4 py-2.5 text-[11px] border-b border-[#F4F4F5] transition flex items-center gap-2 ${
                    activeLesson === i
                      ? "bg-[#F4F4F5] text-[#09090B] font-medium"
                      : "text-[#52525B] hover:bg-[#FAFAFA]"
                  }`}
                  onClick={() => {
                    setActiveLesson(i);
                    document.getElementById(`lecture-${i + 1}`)?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {attended.has(lecture.id) ? (
                    <svg className="w-3.5 h-3.5 text-[#0D9488] shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <span className="w-3.5 h-3.5 border border-[#D4D4D8] shrink-0 flex items-center justify-center text-[8px] font-semibold text-[#A1A1AA]">
                      {i + 1}
                    </span>
                  )}
                  <span className="truncate">{lecture.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Resources */}
          {resources.length > 0 && (
            <div className="bg-white border border-[#E4E4E7]">
              <div className="px-4 py-3 border-b border-[#E4E4E7]">
                <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">Resources</h3>
              </div>
              <div className="p-3 space-y-0.5">
                {resources.map(r => (
                  <a key={r.id} href={r.fileUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[11px] text-[#52525B] hover:text-[#0D9488] p-2 hover:bg-[#FAFAFA] transition">
                    <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="truncate">{r.title}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── MAIN CONTENT ─── */}
      <div className="flex-1 min-w-0 space-y-3">
        {lectures.map((lecture, i) => {
          const embedUrl = lecture.youtubeUrl ? getYoutubeEmbedUrl(lecture.youtubeUrl) : null;
          const lectureNum = i + 1;
          const examsHere = examsAfterLecture.get(lectureNum) ?? [];

          return (
            <div key={lecture.id}>
              <div
                id={`lecture-${lectureNum}`}
                className="bg-white border border-[#E4E4E7] overflow-hidden scroll-mt-4"
              >
                {/* Header */}
                <div className="px-5 py-3 border-b border-[#F4F4F5] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 bg-[#F4F4F5] text-[#09090B] flex items-center justify-center text-[11px] font-semibold tabular-nums">
                      {String(lectureNum).padStart(2, "0")}
                    </span>
                    <h3 className="font-semibold text-[#09090B] text-[13px]">{lecture.title}</h3>
                  </div>
                  {isEnrolled && (
                    attended.has(lecture.id) ? (
                      <span className="text-[10px] font-medium text-[#0D9488] flex items-center gap-1 bg-[#F0FDF4] border border-[#BBF7D0] px-2.5 py-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        Attended
                      </span>
                    ) : (
                      <button
                        onClick={() => markAttendance(lecture.id)}
                        disabled={marking === lecture.id}
                        className="text-[11px] bg-[#09090B] hover:bg-[#27272A] text-white px-3.5 py-1.5 font-semibold transition disabled:opacity-50"
                      >
                        {marking === lecture.id ? "Marking..." : "Mark Attendance"}
                      </button>
                    )
                  )}
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="flex flex-col md:flex-row gap-5">
                    {/* Left — description + links */}
                    <div className="md:w-2/5 shrink-0">
                      {lecture.description && (
                        <p className="text-xs text-[#52525B] leading-relaxed mb-4">{lecture.description}</p>
                      )}
                      <div className="flex flex-col gap-2">
                        {lecture.videoUrl && (
                          <a href={lecture.videoUrl} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 text-[11px] text-[#71717A] hover:text-[#0D9488] transition">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                            </svg>
                            Download Slides
                          </a>
                        )}
                        {lecture.audioUrl && (
                          <a href={lecture.audioUrl} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 text-[11px] text-[#71717A] hover:text-[#0D9488] transition">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                            </svg>
                            Muallimah Notes (Audio)
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right — video */}
                    <div className="md:w-3/5">
                      {isEnrolled && embedUrl ? (
                        <div className="relative w-full aspect-video overflow-hidden bg-[#09090B]">
                          <iframe
                            src={embedUrl}
                            className="absolute inset-0 w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title={lecture.title}
                          />
                        </div>
                      ) : !isEnrolled ? (
                        <div className="relative w-full aspect-video overflow-hidden bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center">
                          <div className="text-center p-6">
                            <svg className="w-10 h-10 text-[#D4D4D8] mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <p className="text-[11px] font-medium text-[#71717A]">Content Locked</p>
                            <p className="text-[10px] text-[#A1A1AA] mt-0.5">
                              {price > 0 ? `Pay $${(price / 100).toFixed(0)} to unlock` : "Enroll to access"}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full aspect-video bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center">
                          <div className="text-center">
                            <svg className="w-8 h-8 text-[#D4D4D8] mx-auto mb-1.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                            </svg>
                            <p className="text-[11px] text-[#A1A1AA]">Lecture recording not yet uploaded</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Exams after this lecture */}
              {examsHere.map(exam => (
                <ExamCard key={exam.id} exam={exam} isEnrolled={isEnrolled} />
              ))}
            </div>
          );
        })}

        {/* Final exams */}
        {examsAtEnd.length > 0 && (
          <div className="mt-2">
            <h3 className="text-[13px] font-semibold text-[#09090B] mb-2 px-1">Final Exams</h3>
            {examsAtEnd.map(exam => (
              <ExamCard key={exam.id} exam={exam} isEnrolled={isEnrolled} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
