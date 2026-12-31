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

const cardColors = ["#FFF8E1", "#EDE7F6", "#FCE4EC", "#E0F2F1", "#E3F2FD"];
const textColors = ["#F59E0B", "#7C3AED", "#EC4899", "#10B981", "#3B82F6"];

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
      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
          <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="w-8 h-8 flex items-center justify-center hover:bg-zinc-100 rounded-lg transition text-zinc-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <h2 className="text-base font-bold text-zinc-900">{monthNames[month]} {year}</h2>
          <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="w-8 h-8 flex items-center justify-center hover:bg-zinc-100 rounded-lg transition text-zinc-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-7 mb-2">
            {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
              <div key={d} className="text-center text-[10px] font-semibold text-zinc-400 uppercase tracking-wider py-2">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, i) => {
              const dayEvents = day ? getEventsForDay(day) : [];
              const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
              return (
                <div key={i} className={`min-h-[80px] p-1.5 rounded-xl transition ${day ? "hover:bg-zinc-50" : ""} ${isToday ? "bg-[#E0F2F1]/50 ring-1 ring-[#40BF93]/20" : ""}`}>
                  {day && (
                    <>
                      <div className={`text-xs font-medium mb-1 w-7 h-7 flex items-center justify-center rounded-full ${
                        isToday ? "bg-[#40BF93] text-white" : "text-zinc-700"
                      }`}>{day}</div>
                      {dayEvents.map((evt, ei) => (
                        <Link key={evt.id} href={`/exams/${evt.id}`}
                          className="block text-[10px] leading-tight px-1.5 py-1 rounded-lg mb-0.5 truncate font-medium border border-transparent"
                          style={{
                            backgroundColor: evt.hasAttempt ? "#E0F2F1" : cardColors[ei % cardColors.length],
                            color: evt.hasAttempt ? "#10B981" : textColors[ei % textColors.length],
                          }}>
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
      <div className="bg-white rounded-2xl border border-zinc-200">
        <div className="px-6 py-4 border-b border-zinc-100">
          <h3 className="text-base font-bold text-zinc-900">All Exams</h3>
        </div>
        <div className="divide-y divide-zinc-50">
          {events.length === 0 ? (
            <p className="p-8 text-center text-sm text-zinc-400">No exams scheduled.</p>
          ) : (
            events.map((exam, i) => (
              <Link key={exam.id} href={`/exams/${exam.id}`}
                className="flex items-center justify-between px-6 py-4 hover:bg-zinc-50 transition group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: cardColors[i % cardColors.length] }}>
                    <svg className="w-5 h-5" style={{ color: textColors[i % textColors.length] }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900 group-hover:text-[#40BF93] transition">{exam.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-zinc-400">{new Date(exam.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
                      <span className="text-xs text-zinc-300">&middot;</span>
                      <span className="text-xs text-zinc-400">{exam.duration} min</span>
                    </div>
                  </div>
                </div>
                {exam.hasAttempt ? (
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    exam.status === "FLAGGED" ? "bg-red-50 text-red-500"
                      : (exam.score ?? 0) >= 60 ? "bg-[#E0F2F1] text-[#10B981]"
                      : "bg-red-50 text-red-500"
                  }`}>{exam.status === "FLAGGED" ? "Flagged" : `${exam.score}%`}</span>
                ) : new Date(exam.date) > today ? (
                  <span className="px-3 py-1 bg-[#E3F2FD] text-[#3B82F6] rounded-full text-xs font-semibold">Upcoming</span>
                ) : (
                  <span className="px-3 py-1 bg-[#E0F2F1] text-[#40BF93] rounded-full text-xs font-semibold">Take Exam</span>
                )}
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
