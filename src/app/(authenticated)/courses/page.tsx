export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function CoursesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const courses = await prisma.course.findMany({
    where: { isActive: true },
    include: {
      _count: { select: { lectures: true, enrollments: true } },
      enrollments: { where: { userId: user.id } },
    },
    orderBy: { semester: "asc" },
  });

  const semesters = [...new Set(courses.map((c) => c.semester))].sort();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Available Courses</h1>

      {semesters.map((sem) => (
        <div key={sem} className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-gray-700 border-l-4 border-[#d4a017] pl-4">
            Semester {sem}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses
              .filter((c) => c.semester === sem)
              .map((course) => {
                const isEnrolled = course.enrollments.length > 0;
                return (
                  <Link
                    key={course.id}
                    href={`/courses/${course.id}`}
                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group"
                  >
                    <div className="h-32 bg-gradient-to-br from-[#2c3e50] to-[#34495e] flex items-center justify-center">
                      <span className="text-4xl">
                        {course.title.includes("Arabic")
                          ? "🔤"
                          : course.title.includes("Fiqh")
                          ? "📖"
                          : "📚"}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-lg group-hover:text-[#d4a017] transition">
                        {course.title}
                      </h3>
                      <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                        {course.description}
                      </p>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-sm text-gray-400">
                          {course._count.lectures} lectures
                        </span>
                        {isEnrolled ? (
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                            Enrolled
                          </span>
                        ) : course.price > 0 ? (
                          <span className="text-[#d4a017] font-semibold">
                            ${(course.price / 100).toFixed(2)}
                          </span>
                        ) : (
                          <span className="text-green-600 font-medium text-sm">
                            Free
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      ))}

      {courses.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <p className="text-gray-500 text-lg">No courses available yet.</p>
        </div>
      )}
    </div>
  );
}
