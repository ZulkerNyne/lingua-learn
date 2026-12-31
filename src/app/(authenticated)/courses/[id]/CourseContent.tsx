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
    <div className="bg-gradient-to-r from-[#EDE7F6] to-[#E3F2FD] rounded-xl border border-[#D1C4E9] p-5 my-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-900">{exam.title}</h3>
            <p className="text-xs text-zinc-500 mt-0.5">{exam.duration} min &bull; {exam._count.questions} questions</p>
          </div>
        </div>
        {isEnrolled ? (
          <a href={`/exams/${exam.id}`}
            className="px-5 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-lg text-xs font-semibold transition">
            Take Exam
          </a>
        ) : (
          <span className="text-xs text-zinc-400 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Locked
          </span>
        )}
      </div>
    </div>
  );
}

export default function CourseContent({
  courseTitle,
  courseDescription,
  lectures,
  resources,
  completions,
  isEnrolled,
  price,
  courseId,
  exams,
  attendedCount,
  totalLectures,
}: Props) {
  const [attended, setAttended] = useState<Set<string>>(new Set(completions.filter(c => c.attended).map(c => c.lectureId)));
  const [marking, setMarking] = useState<string | null>(null);
  const [showBypass, setShowBypass] = useState(false);
  const [bypassPw, setBypassPw] = useState("");
  const [bypassLoading, setBypassLoading] = useState(false);
  const [bypassError, setBypassError] = useState("");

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

  // Build the content list: lectures interleaved with exams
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
    <div className="flex flex-col lg:flex-row gap-6 max-w-[1200px] mx-auto">
      {/* Left — Enrollment, Progress, Quick Nav sidebar */}
      <div className="w-full lg:w-64 shrink-0">
        <div className="lg:sticky lg:top-4 space-y-3">
          {/* Enrollment / Price Card */}
          {!isEnrolled && (
            <div className="bg-white rounded-xl border border-zinc-200 p-6 text-center">
              <p className="text-3xl font-extrabold text-zinc-900 mb-1">
                {price > 0 ? `$${(price / 100).toFixed(0)}` : "Free"}
              </p>
              <p className="text-sm text-zinc-500 mb-5">One-time enrollment</p>
              <a
                href={`/api/payments/checkout?courseId=${courseId}`}
                className="block w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-3 rounded-xl text-sm font-bold text-center transition cursor-pointer"
              >
                {price > 0 ? "Enroll & Pay" : "Enroll for Free"}
              </a>
              <p className="text-[11px] text-zinc-400 mt-3">Secure payment via Stripe</p>
              <button
                onClick={() => setShowBypass(!showBypass)}
                className="text-[10px] text-zinc-300 hover:text-zinc-500 mt-2 transition"
              >
                Admin test access
              </button>
              {showBypass && (
                <div className="mt-2 space-y-2">
                  <input
                    type="password"
                    value={bypassPw}
                    onChange={(e) => setBypassPw(e.target.value)}
                    placeholder="Enter password"
                    className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-zinc-900/10 focus:outline-none"
                    onKeyDown={(e) => e.key === "Enter" && bypassEnroll()}
                  />
                  <button
                    onClick={bypassEnroll}
                    disabled={bypassLoading}
                    className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-2 rounded-lg text-xs font-semibold transition disabled:opacity-50"
                  >
                    {bypassLoading ? "Enrolling..." : "Unlock Course"}
                  </button>
                  {bypassError && <p className="text-[10px] text-red-500">{bypassError}</p>}
                </div>
              )}
            </div>
          )}

          {/* Course Stats */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5">
            <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3">Course Info</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-zinc-600">
                <svg className="w-4 h-4 text-[#7C3AED]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                <span>{totalLectures} Lectures</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-600">
                <svg className="w-4 h-4 text-[#C8961E]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                <span>{exams.length} Exam{exams.length !== 1 ? "s" : ""}</span>
              </div>
            </div>
          </div>

          {/* Attendance Progress */}
          {isEnrolled && (
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 bg-[#EDE7F6]">
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Attendance</h3>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-xs text-zinc-600 mb-2">
                  <span>Progress</span>
                  <span className="font-bold">{currentAttendance}/{totalLectures}</span>
                </div>
                <div className="h-2.5 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${currentPercent === 100 ? "bg-[#40BF93]" : "bg-[#7C3AED]"}`}
                    style={{ width: `${currentPercent}%` }}
                  />
                </div>
                <p className="text-xs text-zinc-500 mt-2 text-center font-medium">{currentPercent}% complete</p>
              </div>
            </div>
          )}

          {/* Quick nav */}
          <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 bg-[#FFF8E1]">
              <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Quick Nav</h3>
            </div>
            <div className="max-h-[40vh] overflow-y-auto">
              {lectures.map((lecture, i) => (
                <a
                  key={lecture.id}
                  href={`#lecture-${i + 1}`}
                  className="w-full text-left px-4 py-2.5 text-xs border-b border-zinc-50 hover:bg-[#FFF8E1]/50 transition flex items-center gap-2 text-zinc-600"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(`lecture-${i + 1}`)?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {attended.has(lecture.id) ? (
                    <svg className="w-3.5 h-3.5 text-[#40BF93] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <span className="w-3.5 h-3.5 rounded-full border border-zinc-300 shrink-0 flex items-center justify-center text-[7px] font-bold text-zinc-400">
                      {i + 1}
                    </span>
                  )}
                  <span className="truncate">{lecture.title}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Resources */}
          {resources.length > 0 && (
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200">
                <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Resources</h4>
              </div>
              <div className="p-3 space-y-1">
                {resources.map(r => (
                  <a key={r.id} href={r.fileUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-zinc-600 hover:text-[#40BF93] p-2 rounded-lg hover:bg-zinc-50 transition">
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="truncate">{r.title}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main content — vertical lecture list with inline exams */}
      <div className="flex-1 min-w-0 space-y-4">
        {lectures.map((lecture, i) => {
          const embedUrl = lecture.youtubeUrl ? getYoutubeEmbedUrl(lecture.youtubeUrl) : null;
          const lectureNum = i + 1;
          const examsHere = examsAfterLecture.get(lectureNum) ?? [];

          return (
            <div key={lecture.id}>
              <div
                id={`lecture-${lectureNum}`}
                className="bg-white rounded-xl border border-zinc-200 overflow-hidden scroll-mt-4"
              >
                {/* Lecture Header */}
                <div className="px-5 py-3 bg-[#FFF8E1] border-b border-[#F5E6B8] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#C8961E] text-white flex items-center justify-center text-xs font-bold">
                      {lectureNum}
                    </span>
                    <h3 className="font-bold text-zinc-900 text-sm">{lecture.title}</h3>
                  </div>
                  {isEnrolled && (
                    attended.has(lecture.id) ? (
                      <span className="text-xs text-[#40BF93] font-medium flex items-center gap-1 bg-[#E0F2F1] px-3 py-1 rounded-full">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Attended
                      </span>
                    ) : (
                      <button
                        onClick={() => markAttendance(lecture.id)}
                        disabled={marking === lecture.id}
                        className="text-xs bg-[#40BF93] hover:bg-[#2d9a73] text-white px-4 py-1.5 rounded-full font-semibold transition disabled:opacity-50"
                      >
                        {marking === lecture.id ? "Marking..." : "Mark Attendance"}
                      </button>
                    )
                  )}
                </div>

                {/* Lecture Body — description + video */}
                <div className="p-5">
                  <div className="flex flex-col md:flex-row gap-5">
                    <div className="md:w-2/5 shrink-0">
                      {lecture.description && (
                        <p className="text-sm text-zinc-600 leading-relaxed mb-3">{lecture.description}</p>
                      )}
                      <div className="flex flex-col gap-2">
                        {lecture.videoUrl && (
                          <a href={lecture.videoUrl} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 text-xs text-zinc-500 hover:text-[#40BF93] transition">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
                            </svg>
                            Download video
                          </a>
                        )}
                        {lecture.audioUrl && (
                          <a href={lecture.audioUrl} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 text-xs text-zinc-500 hover:text-[#40BF93] transition">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                            </svg>
                            Download audio
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="md:w-3/5">
                      {isEnrolled && embedUrl ? (
                        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-zinc-900">
                          <iframe
                            src={embedUrl}
                            className="absolute inset-0 w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title={lecture.title}
                          />
                        </div>
                      ) : !isEnrolled ? (
                        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-zinc-100 flex items-center justify-center">
                          <div className="text-center p-6">
                            <svg className="w-14 h-14 text-zinc-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <p className="text-sm font-semibold text-zinc-500 mb-1">Content Locked</p>
                            <p className="text-xs text-zinc-400">
                              {price > 0 ? `Pay $${(price / 100).toFixed(0)} to unlock` : "Enroll to access"}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full aspect-video rounded-xl bg-zinc-50 flex items-center justify-center">
                          <p className="text-xs text-zinc-400">No video available</p>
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

        {/* Exams at the end of the course (afterLecture = 0) */}
        {examsAtEnd.length > 0 && (
          <div className="mt-2">
            <h3 className="text-sm font-bold text-zinc-900 mb-2 px-1">Final Exams</h3>
            {examsAtEnd.map(exam => (
              <ExamCard key={exam.id} exam={exam} isEnrolled={isEnrolled} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
