export const instant = false;

import { BookOpen, Play, ExternalLink } from "lucide-react";

const tarbiyahSessions = [
  {
    id: "1",
    title: "The Importance of Sincerity (Ikhlas)",
    speaker: "Muallimah Fatimah",
    description: "Understanding sincerity in worship and daily actions, with references from Quran and Sunnah.",
    youtubeUrl: "#",
    date: "Every Sunday, 7:00 PM UAE",
    type: "Islamic Lecture",
  },
  {
    id: "2",
    title: "Daily Adhkar & Their Virtues",
    speaker: "Muallimah Fatimah",
    description: "Morning and evening remembrances with their meanings and benefits.",
    youtubeUrl: "#",
    date: "Every Wednesday, 7:00 PM UAE",
    type: "Reminder",
  },
  {
    id: "3",
    title: "Stories of the Sahabiyyaat",
    speaker: "Muallimah Fatimah",
    description: "Inspiring stories of the female companions of the Prophet (peace be upon him).",
    youtubeUrl: "#",
    date: "Every Friday, 5:00 PM UAE",
    type: "Beneficial Talk",
  },
];

export default function TarbiyahPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-900">Tarbiyah Sessions</h1>
            <p className="text-zinc-500 text-sm">Free Islamic lectures, reminders & beneficial talks</p>
          </div>
        </div>
      </div>

      <div className="bg-[#E0F2F1] border border-[#40BF93]/20 rounded-2xl p-5 mb-8">
        <p className="text-sm text-[#065f46]">
          <strong>Bismillah!</strong> These sessions are completely free for all students. They include
          Islamic lectures, reminders, and beneficial talks related to Deen, with the aim of providing
          valuable Islamic knowledge and guidance. In Shaa Allah.
        </p>
      </div>

      <div className="grid gap-4">
        {tarbiyahSessions.map((session) => (
          <div
            key={session.id}
            className="bg-white border border-zinc-200 rounded-2xl p-6 hover:shadow-md transition"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    {session.type}
                  </span>
                  <span className="text-xs text-zinc-400">FREE</span>
                </div>
                <h3 className="text-lg font-semibold text-zinc-900">{session.title}</h3>
                <p className="text-sm text-zinc-500 mt-1">{session.description}</p>
                <div className="flex items-center gap-4 mt-3">
                  <span className="text-xs text-zinc-500">{session.speaker}</span>
                  <span className="text-xs text-zinc-400">{session.date}</span>
                </div>
              </div>

              <a
                href={session.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition ml-4 shrink-0"
              >
                <Play className="w-4 h-4" />
                Watch
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center text-sm text-zinc-400">
        More sessions coming soon, In Shaa Allah.
      </div>
    </div>
  );
}
