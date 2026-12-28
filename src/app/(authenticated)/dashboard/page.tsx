export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: {
      course: {
        include: {
          _count: { select: { lectures: true } },
          exams: {
            where: { isActive: true, scheduledAt: { gte: new Date() } },
            orderBy: { scheduledAt: "asc" },
            take: 1,
          },
        },
      },
    },
  });

  const upcomingExams = await prisma.exam.findMany({
    where: {
      courseId: { in: enrollments.map((e) => e.courseId) },
      isActive: true,
      scheduledAt: { gte: new Date() },
    },
    include: { course: { select: { title: true } } },
    orderBy: { scheduledAt: "asc" },
    take: 5,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Welcome back, {user.name}</h1>
        <p className="text-gray-500 mt-1">Continue your language learning journey</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-3xl font-bold text-[#d4a017]">
            {enrollments.length}
          </div>
          <div className="text-gray-500 mt-1">Enrolled Courses</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-3xl font-bold text-[#27ae60]">
            {upcomingExams.length}
          </div>
          <div className="text-gray-500 mt-1">Upcoming Exams</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-3xl font-bold text-[#2c3e50]">
            {enrollments.filter((e) => e.status === "COMPLETED").length}
          </div>
          <div className="text-gray-500 mt-1">Completed</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">My Courses</h2>
          {enrollments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <p className="text-gray-500 mb-4">You haven&apos;t enrolled in any courses yet.</p>
              <Link
                href="/courses"
                className="inline-block px-6 py-2.5 bg-[#d4a017] text-white rounded-lg font-medium hover:bg-[#b8860b] transition"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {enrollments.map((enrollment) => (
                <Link
                  key={enrollment.id}
                  href={`/courses/${enrollment.courseId}`}
                  className="block bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">
                        {enrollment.course.title}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">
                        {enrollment.course._count.lectures} lectures &middot; Semester{" "}
                        {enrollment.course.semester}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        enrollment.status === "COMPLETED"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {enrollment.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Upcoming Exams</h2>
          {upcomingExams.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <p className="text-gray-500">No upcoming exams scheduled.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingExams.map((exam) => (
                <div
                  key={exam.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
                >
                  <h3 className="font-semibold">{exam.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {exam.course.title}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                    <span>
                      {new Date(exam.scheduledAt).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <span>{exam.duration} min</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          <Link
            href="/calendar"
            className="inline-block mt-4 text-[#d4a017] font-medium hover:underline"
          >
            View Full Calendar &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
