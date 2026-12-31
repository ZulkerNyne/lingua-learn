export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import ProfileForm from "./ProfileForm";

const cardColors = ["#FFF8E1", "#EDE7F6", "#FCE4EC", "#E0F2F1", "#E3F2FD", "#FFF3E0"];
const iconColors = ["#F59E0B", "#7C3AED", "#EC4899", "#10B981", "#3B82F6", "#F97316"];

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: { course: { select: { title: true, semester: true } } },
  });

  const attempts = await prisma.examAttempt.findMany({
    where: { userId: user.id },
    include: {
      exam: {
        select: { title: true, passingScore: true, course: { select: { title: true } } },
      },
    },
    orderBy: { startedAt: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-zinc-900">Profile</h1>
        <p className="text-sm text-zinc-500 mt-1">Manage your account and view your progress</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden mb-6">
        <div className="h-24 bg-gradient-to-r from-[#40BF93] via-[#2dd4a0] to-[#10B981] relative">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-2 right-10 w-20 h-20 border-2 border-white/30 rounded-full" />
            <div className="absolute bottom-0 right-32 w-12 h-12 border-2 border-white/20 rounded-full" />
          </div>
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end gap-4 -mt-10 mb-6">
            <div className="w-20 h-20 bg-zinc-900 rounded-2xl flex items-center justify-center text-[#40BF93] text-3xl font-bold border-4 border-white shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-extrabold text-zinc-900">{user.name}</h2>
              <p className="text-sm text-zinc-500">{user.email}</p>
            </div>
          </div>
          <ProfileForm user={user} />
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Courses", value: enrollments.length, bg: "#FFF8E1", color: "#F59E0B", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
          { label: "Exams Taken", value: attempts.length, bg: "#EDE7F6", color: "#7C3AED", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
          {
            label: "Avg Score",
            value: attempts.length > 0 ? Math.round(attempts.reduce((s, a) => s + (a.score ?? 0), 0) / attempts.length) + "%" : "—",
            bg: "#FCE4EC", color: "#EC4899", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
          },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-zinc-200 p-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: s.bg }}>
              <svg className="w-5 h-5" style={{ color: s.color }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
              </svg>
            </div>
            <div className="text-2xl font-extrabold text-zinc-900">{s.value}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Courses */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6">
          <h3 className="text-base font-bold text-zinc-900 mb-4">Enrolled Courses</h3>
          {enrollments.length === 0 ? (
            <p className="text-sm text-zinc-400 text-center py-6">No enrollments yet.</p>
          ) : (
            <div className="space-y-3">
              {enrollments.map((e, i) => (
                <div key={e.id} className="flex items-center justify-between py-3 border-b border-zinc-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: cardColors[i % cardColors.length] }}>
                      <svg className="w-4 h-4" style={{ color: iconColors[i % iconColors.length] }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-zinc-900">{e.course.title}</span>
                  </div>
                  <span className="text-xs text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-full">Sem {e.course.semester}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Exam History */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6">
          <h3 className="text-base font-bold text-zinc-900 mb-4">Exam History</h3>
          {attempts.length === 0 ? (
            <p className="text-sm text-zinc-400 text-center py-6">No exams taken yet.</p>
          ) : (
            <div className="space-y-3">
              {attempts.map((a) => {
                const passed = (a.score ?? 0) >= a.exam.passingScore;
                return (
                  <div key={a.id} className="flex items-center justify-between py-3 border-b border-zinc-50 last:border-0">
                    <div>
                      <span className="text-sm font-medium text-zinc-900">{a.exam.title}</span>
                      <span className="text-xs text-zinc-400 ml-2">{a.exam.course.title}</span>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      a.status === "FLAGGED" ? "bg-red-50 text-red-500"
                        : passed ? "bg-[#E0F2F1] text-[#10B981]"
                        : "bg-red-50 text-red-500"
                    }`}>
                      {a.status === "FLAGGED" ? "Flagged" : passed ? `${a.score}% Passed` : `${a.score}% Failed`}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
