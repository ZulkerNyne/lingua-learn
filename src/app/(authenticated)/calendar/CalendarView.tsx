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

const eventColors = [
  { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-200" },
  { bg: "bg-pink-100", text: "text-pink-700", border: "border-pink-200" },
  { bg: "bg-sky-100", text: "text-sky-700", border: "border-sky-200" },
  { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-200" },
  { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-200" },
];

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
      <div className="bg-white rounded-2xl border border-purple-100 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-purple-100">
          <button
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="w-8 h-8 flex items-center justify-center hover:bg-purple-50 rounded-lg transition text-muted"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-lg font-semibold text-secondary">
            {monthNames[month]} {year}
          </h2>
          <button
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="w-8 h-8 flex items-center justify-center hover:bg-purple-50 rounded-lg transition text-muted"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-7 mb-2">
            {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
              <div key={d} className="text-center text-xs font-semibold text-muted uppercase tracking-wider py-2">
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
                  className={`min-h-[80px] p-1.5 rounded-xl transition ${
                    day ? "hover:bg-purple-50/50" : ""
                  } ${isToday ? "bg-primary/5 ring-1 ring-primary/20" : ""}`}
                >
                  {day && (
                    <>
                      <div
                        className={`text-xs font-medium mb-1 w-7 h-7 flex items-center justify-center rounded-full ${
                          isToday
                            ? "bg-primary text-white shadow-md shadow-primary/30"
                            : "text-secondary"
                        }`}
                      >
                        {day}
                      </div>
                      {dayEvents.map((evt, ei) => {
                        const color = eventColors[ei % eventColors.length];
                        return (
                          <Link
                            key={evt.id}
                            href={`/exams/${evt.id}`}
                            className={`block text-[10px] leading-tight px-1.5 py-1 rounded-lg mb-0.5 truncate font-medium border ${
                              evt.hasAttempt
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : new Date(evt.date) < today
                                ? "bg-gray-50 text-muted border-gray-200"
                                : `${color.bg} ${color.text} ${color.border}`
                            }`}
                          >
                            {evt.courseTitle}
                          </Link>
                        );
                      })}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Exam List */}
      <div className="bg-white rounded-2xl border border-purple-100 shadow-sm">
        <div className="px-6 py-4 border-b border-purple-100">
          <h3 className="text-lg font-semibold text-secondary">All Exams</h3>
        </div>
        <div className="divide-y divide-purple-50">
          {events.length === 0 ? (
            <div className="p-8 text-center">
              <span className="text-4xl mb-3 block">📅</span>
              <p className="text-sm text-muted">No exams scheduled.</p>
            </div>
          ) : (
            events.map((exam, i) => {
              const color = eventColors[i % eventColors.length];
              return (
                <Link
                  key={exam.id}
                  href={`/exams/${exam.id}`}
                  className="flex items-center justify-between px-6 py-4 hover:bg-purple-50/50 transition group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${color.bg} rounded-xl flex items-center justify-center`}>
                      <span className="text-lg">📝</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-secondary group-hover:text-primary transition">{exam.title}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-muted">
                          {new Date(exam.date).toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        <span className="text-xs text-muted/40">&middot;</span>
                        <span className="text-xs text-muted">{exam.duration} min</span>
                      </div>
                    </div>
                  </div>
                  {exam.hasAttempt ? (
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        exam.status === "FLAGGED"
                          ? "bg-danger-light text-danger"
                          : (exam.score ?? 0) >= 60
                          ? "bg-success-light text-success"
                          : "bg-danger-light text-danger"
                      }`}
                    >
                      {exam.status === "FLAGGED" ? "Flagged" : `${exam.score}%`}
                    </span>
                  ) : new Date(exam.date) > today ? (
                    <span className="px-3 py-1 bg-sky-light text-sky rounded-full text-xs font-medium">
                      Upcoming
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-primary-light text-primary rounded-full text-xs font-medium">
                      Take Exam
                    </span>
                  )}
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
