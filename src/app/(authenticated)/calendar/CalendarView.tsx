"use client";

import { useState } from "react";
import Link from "next/link";

interface ExamEvent {
  id: string;
  title: string;
  date: string;
  duration: number;
  courseTitle: string;
  hasAttempt: boolean;
  score: number | null;
  status: string | null;
}

export default function CalendarView({ events }: { events: ExamEvent[] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  function getEventsForDay(day: number) {
    return events.filter((e) => {
      const d = new Date(e.date);
      return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
    });
  }

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const today = new Date();

  return (
    <div className="space-y-6">
      {/* Calendar Grid */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <button
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition text-gray-500"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-lg font-semibold text-[#1a2332]">
            {monthNames[month]} {year}
          </h2>
          <button
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition text-gray-500"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-7 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="text-center text-xs font-medium text-gray-400 uppercase tracking-wider py-2">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, i) => {
              const dayEvents = day ? getEventsForDay(day) : [];
              const isToday =
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear();

              return (
                <div
                  key={i}
                  className={`min-h-[80px] p-1.5 rounded-lg transition ${
                    day ? "hover:bg-[#f8fafc]" : ""
                  } ${isToday ? "bg-[#c8961e]/5 ring-1 ring-[#c8961e]/30" : ""}`}
                >
                  {day && (
                    <>
                      <div
                        className={`text-xs font-medium mb-1 w-6 h-6 flex items-center justify-center rounded-full ${
                          isToday
                            ? "bg-[#c8961e] text-white"
                            : "text-gray-600"
                        }`}
                      >
                        {day}
                      </div>
                      {dayEvents.map((evt) => (
                        <Link
                          key={evt.id}
                          href={`/exams/${evt.id}`}
                          className={`block text-[10px] leading-tight px-1.5 py-1 rounded mb-0.5 truncate font-medium ${
                            evt.hasAttempt
                              ? "bg-emerald-50 text-emerald-700"
                              : new Date(evt.date) < today
                              ? "bg-gray-100 text-gray-500"
                              : "bg-[#c8961e]/10 text-[#c8961e] hover:bg-[#c8961e]/20"
                          }`}
                        >
                          {evt.courseTitle}
                        </Link>
                      ))}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Exam List */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-[#1a2332]">All Exams</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {events.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm text-gray-500">No exams scheduled.</p>
            </div>
          ) : (
            events.map((exam) => (
              <Link
                key={exam.id}
                href={`/exams/${exam.id}`}
                className="flex items-center justify-between px-6 py-4 hover:bg-[#f8fafc] transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#1a2332]/5 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#1a2332]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#1a2332]">{exam.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-400">
                        {new Date(exam.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span className="text-xs text-gray-300">&middot;</span>
                      <span className="text-xs text-gray-400">{exam.duration} min</span>
                    </div>
                  </div>
                </div>
                {exam.hasAttempt ? (
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                      exam.status === "FLAGGED"
                        ? "bg-red-50 text-red-600"
                        : (exam.score ?? 0) >= 60
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {exam.status === "FLAGGED" ? "Flagged" : `${exam.score}%`}
                  </span>
                ) : new Date(exam.date) > today ? (
                  <span className="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-medium">
                    Upcoming
                  </span>
                ) : (
                  <span className="px-2.5 py-1 bg-[#c8961e]/10 text-[#c8961e] rounded-md text-xs font-medium">
                    Take Exam
                  </span>
                )}
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
