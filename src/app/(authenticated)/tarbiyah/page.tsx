export const instant = false;

import { Play, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db";

export default async function TarbiyahPage() {
  const sessions = await prisma.tarbiyahSession.findMany({
    where: { isActive: true },
    orderBy: { orderIndex: "asc" },
  });

  return (
    <div className="max-w-[1100px]">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">Tarbiyah Sessions</h1>
        <p className="text-xs text-[#71717A] mt-0.5">Free Islamic lectures, reminders and beneficial talks</p>
      </div>

      <div className="bg-[#F0FDF4] border border-[#BBF7D0] p-4 mb-6">
        <p className="text-xs text-[#09090B]">
          <span className="font-semibold">Bismillah.</span> These sessions are completely free for all students. They include
          Islamic lectures, reminders, and beneficial talks with the aim of providing
          valuable Islamic knowledge and guidance. In Shaa Allah.
        </p>
      </div>

      {sessions.length === 0 ? (
        <div className="bg-white border border-[#E4E4E7] p-12 text-center">
          <p className="text-sm text-[#71717A]">No sessions available yet. Check back soon, In Shaa Allah.</p>
        </div>
      ) : (
        <div className="bg-white border border-[#E4E4E7] divide-y divide-[#F4F4F5]">
          {sessions.map((session) => (
            <div key={session.id} className="p-5 hover:bg-[#FAFAFA] transition">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 text-[11px] text-[#A1A1AA] mb-1.5">
                    <span className="font-medium text-[#0D9488]">{session.type}</span>
                    <span className="w-0.5 h-0.5 rounded-full bg-[#D4D4D8]" />
                    <span>Free</span>
                    {session.date && (
                      <>
                        <span className="w-0.5 h-0.5 rounded-full bg-[#D4D4D8]" />
                        <span>{session.date}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-[#09090B]">{session.title}</h3>
                  <p className="text-xs text-[#71717A] mt-0.5 line-clamp-2">{session.description}</p>
                  {session.speaker && (
                    <p className="text-[11px] text-[#A1A1AA] mt-1.5">by {session.speaker}</p>
                  )}
                </div>
                <a href={session.youtubeUrl} target="_blank" rel="noopener noreferrer"
                  className="shrink-0 flex items-center gap-1.5 bg-[#09090B] hover:bg-[#27272A] text-white px-4 py-2 text-xs font-semibold transition">
                  <Play className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Watch
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
