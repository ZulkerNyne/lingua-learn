"use client";

import { useState, useEffect, useRef } from "react";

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

type ExamResult = {
  examId: string;
  examTitle: string;
  passingScore: number;
  bestScore: number | null;
  bestAttemptId: string | null;
  passed: boolean;
};

type Exam = {
  id: string;
  title: string;
  duration: number;
  scheduledAt: string;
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
  examResults: ExamResult[];
  attendedCount: number;
  totalLectures: number;
  totalScore: number | null;
  courseCompleted: boolean;
  passingAttemptId: string | null;
};

function getYoutubeEmbedUrl(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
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
  examResults,
  attendedCount,
  totalLectures,
  totalScore,
  courseCompleted,
  passingAttemptId,
}: Props) {
  const [activeLecture, setActiveLecture] = useState<string | null>(lectures[0]?.id ?? null);
  const [attended, setAttended] = useState<Set<string>>(new Set(completions.filter(c => c.attended).map(c => c.lectureId)));
  const [marking, setMarking] = useState<string | null>(null);
  const lectureRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (activeLecture && lectureRefs.current[activeLecture]) {
      lectureRefs.current[activeLecture]?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeLecture]);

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

  const activeLectureData = lectures.find(l => l.id === activeLecture);
  const activeLectureIndex = lectures.findIndex(l => l.id === activeLecture);
  const activeEmbedUrl = activeLectureData?.youtubeUrl ? getYoutubeEmbedUrl(activeLectureData.youtubeUrl) : null;

  return (
    <div className="flex gap-0 max-w-[1400px] mx-auto">
      {/* Left Sidebar — Table of Contents */}
      <div className="hidden lg:block w-56 shrink-0">
        <div className="sticky top-4 space-y-3">
          <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 bg-[#FFF8E1]">
              <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Table of Contents</h3>
            </div>
            <div className="max-h-[50vh] overflow-y-auto">
              {lectures.map((lecture, i) => (
                <button
                  key={lecture.id}
                  onClick={() => setActiveLecture(lecture.id)}
                  className={`w-full text-left px-4 py-2.5 text-xs border-b border-zinc-50 hover:bg-[#FFF8E1]/50 transition flex items-center gap-2 ${
                    activeLecture === lecture.id ? "bg-[#FFF8E1] font-semibold text-zinc-900" : "text-zinc-600"
                  }`}
                >
                  {attended.has(lecture.id) ? (
                    <svg className="w-4 h-4 text-[#40BF93] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <span className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center text-[8px] font-bold ${
                      activeLecture === lecture.id ? "border-[#C8961E] text-[#C8961E]" : "border-zinc-300 text-zinc-400"
                    }`}>
                      {i + 1}
                    </span>
                  )}
                  <span className="truncate">Lecture {i + 1}</span>
                </button>
              ))}
            </div>

            {/* Attendance */}
            <div className="px-4 py-3 border-t border-zinc-200 bg-zinc-50">
              <div className="flex items-center justify-between text-xs text-zinc-600 mb-1.5">
                <span className="font-medium">Attendance</span>
                <span className="font-bold">{currentAttendance}/{lectures.length}</span>
              </div>
              <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${currentPercent === 100 ? "bg-[#40BF93]" : "bg-[#C8961E]"}`}
                  style={{ width: `${currentPercent}%` }}
                />
              </div>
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

      {/* Middle — Active Lecture Content */}
      <div className="flex-1 min-w-0 lg:px-5">
        {activeLectureData && (
          <div
            ref={el => { lectureRefs.current[activeLectureData.id] = el; }}
            className="bg-white rounded-xl border border-zinc-200 overflow-hidden"
          >
            {/* Lecture Header */}
            <div className="px-5 py-3 bg-[#FFF8E1] border-b border-[#F5E6B8] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#C8961E] text-white flex items-center justify-center text-xs font-bold">
                  {activeLectureIndex + 1}
                </span>
                <h3 className="font-bold text-zinc-900 text-sm">Lecture {activeLectureIndex + 1}</h3>
              </div>
              {isEnrolled && (
                attended.has(activeLectureData.id) ? (
                  <span className="text-xs text-[#40BF93] font-medium flex items-center gap-1 bg-[#E0F2F1] px-3 py-1 rounded-full">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Attended
                  </span>
                ) : (
                  <button
                    onClick={() => markAttendance(activeLectureData.id)}
                    disabled={marking === activeLectureData.id}
                    className="text-xs bg-[#40BF93] hover:bg-[#2d9a73] text-white px-4 py-1.5 rounded-full font-semibold transition disabled:opacity-50"
                  >
                    {marking === activeLectureData.id ? "Marking..." : "Mark Attendance"}
                  </button>
                )
              )}
            </div>

            {/* Lecture Body — text left, video right */}
            <div className="p-5">
              <div className="flex flex-col md:flex-row gap-5">
                {/* Text side */}
                <div className="md:w-2/5 shrink-0">
                  <h4 className="font-semibold text-zinc-900 mb-2">{activeLectureData.title}</h4>
                  {activeLectureData.description && (
                    <p className="text-sm text-zinc-600 leading-relaxed">{activeLectureData.description}</p>
                  )}
                  <div className="mt-4 flex flex-col gap-2">
                    {activeLectureData.videoUrl && (
                      <a href={activeLectureData.videoUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-zinc-500 hover:text-[#40BF93] transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
                        </svg>
                        Download video
                      </a>
                    )}
                    {activeLectureData.audioUrl && (
                      <a href={activeLectureData.audioUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs text-zinc-500 hover:text-[#40BF93] transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                        </svg>
                        Download audio
                      </a>
                    )}
                  </div>
                </div>

                {/* Video side */}
                <div className="md:w-3/5">
                  {isEnrolled && activeEmbedUrl ? (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-zinc-900">
                      <iframe
                        src={activeEmbedUrl}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={activeLectureData.title}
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
                          {price > 0 ? `Pay $${price} to unlock this course` : "Enroll to access this lecture"}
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

              {/* Lecture navigation */}
              <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between">
                <button
                  onClick={() => {
                    if (activeLectureIndex > 0) setActiveLecture(lectures[activeLectureIndex - 1].id);
                  }}
                  disabled={activeLectureIndex === 0}
                  className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>
                <span className="text-xs text-zinc-400">{activeLectureIndex + 1} of {lectures.length}</span>
                <button
                  onClick={() => {
                    if (activeLectureIndex < lectures.length - 1) setActiveLecture(lectures[activeLectureIndex + 1].id);
                  }}
                  disabled={activeLectureIndex === lectures.length - 1}
                  className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  Next
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Sidebar — Progress, Certificate, Exams */}
      <div className="hidden xl:block w-72 shrink-0">
        <div className="sticky top-4 space-y-3">
          {/* Enrollment / Price Card */}
          {!isEnrolled && (
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="p-5 text-center">
                <p className="text-2xl font-extrabold text-zinc-900 mb-1">
                  {price > 0 ? `$${price}` : "Free"}
                </p>
                <p className="text-xs text-zinc-500 mb-4">One-time payment</p>
                <a
                  href={price > 0 ? `/api/payments/checkout?courseId=${courseId}` : undefined}
                  onClick={price === 0 ? async (e) => {
                    e.preventDefault();
                    await fetch(`/api/courses/${courseId}/enroll`, { method: "POST" });
                    window.location.reload();
                  } : undefined}
                  className="block w-full bg-[#C8961E] hover:bg-[#A67B15] text-white py-2.5 rounded-xl text-sm font-semibold text-center transition cursor-pointer"
                >
                  {price > 0 ? "Enroll & Pay" : "Enroll for Free"}
                </a>
              </div>
            </div>
          )}

          {/* Progress */}
          {isEnrolled && (
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 bg-[#EDE7F6]">
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">My Progress</h3>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-600 mb-1.5">
                    <span>Attendance</span>
                    <span className="font-bold">{currentAttendance}/{totalLectures}</span>
                  </div>
                  <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${currentPercent === 100 ? "bg-[#40BF93]" : "bg-[#7C3AED]"}`}
                      style={{ width: `${currentPercent}%` }}
                    />
                  </div>
                </div>
                {totalScore !== null && (
                  <div className="bg-zinc-50 rounded-lg p-3 text-center">
                    <span className={`text-2xl font-extrabold ${
                      totalScore >= 90 ? "text-[#40BF93]" : totalScore >= 60 ? "text-[#F59E0B]" : "text-red-500"
                    }`}>
                      {totalScore}%
                    </span>
                    <p className="text-[10px] text-zinc-500 mt-0.5">
                      {totalScore >= 90 ? "Distinction" : totalScore >= 75 ? "Merit" : totalScore >= 60 ? "Pass" : "Below passing"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Exam Results */}
          {isEnrolled && examResults.length > 0 && (
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 bg-[#FCE4EC]">
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Exam Results</h3>
              </div>
              <div className="divide-y divide-zinc-50">
                {examResults.map((result) => (
                  <div key={result.examId} className="px-4 py-3 flex items-center justify-between">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-900 truncate">{result.examTitle}</p>
                      <p className="text-[10px] text-zinc-400">Pass: {result.passingScore}%</p>
                    </div>
                    {result.bestScore !== null ? (
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        result.passed ? "bg-[#E0F2F1] text-[#10B981]" : "bg-red-50 text-red-500"
                      }`}>
                        {result.bestScore}%
                      </span>
                    ) : (
                      <span className="text-[10px] text-zinc-300 shrink-0">Not taken</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exams List */}
          {exams.length > 0 && (
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 bg-[#E3F2FD]">
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Exams</h3>
              </div>
              <div className="divide-y divide-zinc-50">
                {exams.map((exam) => (
                  <a
                    key={exam.id}
                    href={isEnrolled ? `/exams/${exam.id}` : "#"}
                    className={`block px-4 py-3 transition ${isEnrolled ? "hover:bg-zinc-50" : "opacity-50 cursor-not-allowed"}`}
                  >
                    <p className="text-xs font-medium text-zinc-900">{exam.title}</p>
                    <p className="text-[10px] text-zinc-400 mt-0.5">{exam.duration} min &bull; {exam._count.questions} questions</p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Certificate */}
          {isEnrolled && (
            <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-zinc-200 bg-[#FFF8E1]">
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Certificate</h3>
              </div>
              <div className="p-4 text-center">
                {courseCompleted && passingAttemptId ? (
                  <>
                    <div className="w-12 h-12 bg-[#FFF8E1] rounded-xl flex items-center justify-center mx-auto mb-2">
                      <svg className="w-6 h-6 text-[#C8961E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <p className="text-xs font-bold text-zinc-900 mb-2">Course Completed!</p>
                    <a
                      href={`/api/certificates/${passingAttemptId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#C8961E] hover:bg-[#A67B15] text-white px-4 py-2 rounded-lg text-xs font-semibold transition"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
                      </svg>
                      Download Certificate
                    </a>
                  </>
                ) : (
                  <>
                    <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                      <svg className="w-6 h-6 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <p className="text-xs font-semibold text-zinc-700 mb-1">Locked</p>
                    <div className="space-y-1 text-[10px] text-zinc-400">
                      <p className="flex items-center justify-center gap-1">
                        {currentAttendance === totalLectures ? (
                          <svg className="w-3 h-3 text-[#40BF93]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        ) : (
                          <svg className="w-3 h-3 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth={2} /></svg>
                        )}
                        All lectures ({currentAttendance}/{totalLectures})
                      </p>
                      <p className="flex items-center justify-center gap-1">
                        {examResults.every(r => r.passed) && examResults.length > 0 ? (
                          <svg className="w-3 h-3 text-[#40BF93]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        ) : (
                          <svg className="w-3 h-3 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth={2} /></svg>
                        )}
                        All exams passed ({examResults.filter(r => r.passed).length}/{examResults.length})
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
