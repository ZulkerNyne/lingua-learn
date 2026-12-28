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

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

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

  return (
    <div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            &larr;
          </button>
          <h2 className="text-xl font-semibold">
            {monthNames[month]} {year}
          </h2>
          <button
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            &rarr;
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="text-center text-sm font-medium text-gray-500 py-2">
              {d}
            </div>
          ))}
          {days.map((day, i) => {
            const dayEvents = day ? getEventsForDay(day) : [];
            const isToday =
              day === new Date().getDate() &&
              month === new Date().getMonth() &&
              year === new Date().getFullYear();

            return (
              <div
                key={i}
                className={`min-h-[80px] p-1 border border-gray-50 rounded-lg ${
                  day ? "bg-white" : ""
                } ${isToday ? "ring-2 ring-[#d4a017]" : ""}`}
              >
                {day && (
                  <>
                    <div
                      className={`text-sm font-medium mb-1 ${
                        isToday ? "text-[#d4a017]" : "text-gray-700"
                      }`}
                    >
                      {day}
                    </div>
                    {dayEvents.map((evt) => (
                      <Link
                        key={evt.id}
                        href={`/exams/${evt.id}`}
                        className={`block text-xs p-1 rounded mb-0.5 truncate ${
                          evt.hasAttempt
                            ? "bg-green-100 text-green-700"
                            : new Date(evt.date) < new Date()
                            ? "bg-gray-100 text-gray-500"
                            : "bg-[#d4a017]/10 text-[#d4a017] hover:bg-[#d4a017]/20"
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

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold mb-4">All Exams</h3>
        <div className="space-y-3">
          {events.length === 0 ? (
            <p className="text-gray-500">No exams scheduled.</p>
          ) : (
            events.map((exam) => (
              <Link
                key={exam.id}
                href={`/exams/${exam.id}`}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition"
              >
                <div>
                  <h4 className="font-medium">{exam.title}</h4>
                  <p className="text-sm text-gray-500">
                    {new Date(exam.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    {" \u00b7 "}
                    {exam.duration} min
                  </p>
                </div>
                {exam.hasAttempt ? (
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      (exam.score ?? 0) >= 60
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {exam.status === "FLAGGED"
                      ? "Flagged"
                      : `${exam.score}%`}
                  </span>
                ) : new Date(exam.date) > new Date() ? (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                    Upcoming
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-[#d4a017]/10 text-[#d4a017] rounded-full text-xs font-medium">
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
