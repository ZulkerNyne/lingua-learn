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

type Props = {
  courseTitle: string;
  courseDescription: string;
  lectures: Lecture[];
  resources: Resource[];
  completions: Completion[];
  isEnrolled: boolean;
};

function getYoutubeEmbedUrl(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function CourseContent({ courseTitle, courseDescription, lectures, resources, completions, isEnrolled }: Props) {
  const [activeLecture, setActiveLecture] = useState<string | null>(null);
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

  const attendanceCount = lectures.filter(l => attended.has(l.id)).length;
  const attendancePercent = lectures.length > 0 ? Math.round((attendanceCount / lectures.length) * 100) : 0;

  return (
    <div className="flex gap-0 max-w-7xl mx-auto">
      {/* Left Sidebar — Table of Contents */}
      <div className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-4 bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-zinc-200 bg-zinc-50">
            <h3 className="text-xs font-semibold text-zinc-900 uppercase tracking-wider">Table of Contents</h3>
          </div>
          <div className="max-h-[60vh] overflow-y-auto">
            {lectures.map((lecture, i) => (
              <button
                key={lecture.id}
                onClick={() => setActiveLecture(lecture.id)}
                className={`w-full text-left px-4 py-2.5 text-xs border-b border-zinc-100 hover:bg-[#E0F2F1] transition flex items-center gap-2 ${
                  activeLecture === lecture.id ? "bg-[#E0F2F1] text-[#40BF93] font-semibold" : "text-zinc-600"
                }`}
              >
                {attended.has(lecture.id) ? (
                  <svg className="w-3.5 h-3.5 text-[#40BF93] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border border-zinc-300 shrink-0" />
                )}
                Lecture {i + 1}
              </button>
            ))}
          </div>

          {/* Attendance Progress */}
          {isEnrolled && (
            <div className="px-4 py-3 border-t border-zinc-200 bg-zinc-50">
              <div className="flex items-center justify-between text-xs text-zinc-600 mb-1.5">
                <span>Attendance</span>
                <span className="font-semibold">{attendanceCount}/{lectures.length}</span>
              </div>
              <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#40BF93] rounded-full transition-all duration-500"
                  style={{ width: `${attendancePercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Resources */}
          {resources.length > 0 && (
            <div className="px-4 py-3 border-t border-zinc-200">
              <h4 className="text-xs font-semibold text-zinc-900 mb-2">Resources</h4>
              {resources.map(r => (
                <a key={r.id} href={r.fileUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-zinc-600 hover:text-[#40BF93] py-1 transition">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {r.title}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0 lg:pl-6">
        {/* Course Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-zinc-900">{courseTitle}</h1>
          <p className="text-sm text-zinc-500 mt-2 leading-relaxed">{courseDescription}</p>
        </div>

        {/* Lectures List */}
        <div className="space-y-6">
          {lectures.map((lecture, i) => {
            const embedUrl = lecture.youtubeUrl ? getYoutubeEmbedUrl(lecture.youtubeUrl) : null;
            const isAttended = attended.has(lecture.id);

            return (
              <div
                key={lecture.id}
                ref={el => { lectureRefs.current[lecture.id] = el; }}
                className="bg-white rounded-xl border border-zinc-200 overflow-hidden"
              >
                {/* Lecture Header */}
                <div className="px-5 py-3 bg-[#FFF8E1] border-b border-[#F5E6B8]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-zinc-900 text-sm">
                      Lecture {i + 1}
                    </h3>
                    {isEnrolled && (
                      <div className="flex items-center gap-2">
                        {isAttended ? (
                          <span className="text-xs text-[#40BF93] font-medium flex items-center gap-1">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Attended
                          </span>
                        ) : (
                          <button
                            onClick={() => markAttendance(lecture.id)}
                            disabled={marking === lecture.id}
                            className="text-xs bg-[#40BF93] hover:bg-[#2d9a73] text-white px-3 py-1 rounded-full font-medium transition disabled:opacity-50"
                          >
                            {marking === lecture.id ? "Marking..." : "Mark Attendance"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <h4 className="font-medium text-zinc-900 text-sm mb-1">{lecture.title}</h4>
                  {lecture.description && (
                    <p className="text-xs text-zinc-500 mb-4 leading-relaxed">{lecture.description}</p>
                  )}

                  {/* Video Player */}
                  {isEnrolled && embedUrl && (
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-zinc-900 mb-4">
                      <iframe
                        src={embedUrl}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={lecture.title}
                      />
                    </div>
                  )}

                  {!isEnrolled && embedUrl && (
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-zinc-100 mb-4 flex items-center justify-center">
                      <div className="text-center">
                        <svg className="w-12 h-12 text-zinc-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        <p className="text-xs text-zinc-400">Enroll to watch this lecture</p>
                      </div>
                    </div>
                  )}

                  {/* Resources for this lecture */}
                  <div className="flex items-center gap-4 text-xs text-zinc-500">
                    {lecture.videoUrl && (
                      <a href={lecture.videoUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-[#40BF93] transition">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
                        </svg>
                        Download video
                      </a>
                    )}
                    {lecture.audioUrl && (
                      <a href={lecture.audioUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-[#40BF93] transition">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                        </svg>
                        Download audio
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
