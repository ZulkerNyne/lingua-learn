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
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a2332]">Courses</h1>
        <p className="text-sm text-gray-500 mt-1">
          Browse and enroll in available courses
        </p>
      </div>

      {semesters.map((sem) => (
        <div key={sem} className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-6 bg-[#c8961e] rounded-full" />
            <h2 className="text-lg font-semibold text-[#1a2332]">
              Semester {sem}
            </h2>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
              {courses.filter((c) => c.semester === sem).length} courses
            </span>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {courses
              .filter((c) => c.semester === sem)
              .map((course) => {
                const isEnrolled = course.enrollments.length > 0;
                return (
                  <Link
                    key={course.id}
                    href={`/courses/${course.id}`}
                    className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-[#c8961e]/30 hover:shadow-md transition group"
                  >
                    <div className="h-36 bg-gradient-to-br from-[#1a2332] to-[#2d4052] flex items-center justify-center relative">
                      <svg className="w-10 h-10 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      {isEnrolled && (
                        <div className="absolute top-3 right-3 px-2 py-1 bg-emerald-500 text-white text-xs font-medium rounded-md flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Enrolled
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-[#1a2332] group-hover:text-[#c8961e] transition">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {course._count.lectures} lectures
                          </span>
                          <span className="flex items-center gap-1">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            {course._count.enrollments}
                          </span>
                        </div>
                        {!isEnrolled && (
                          course.price > 0 ? (
                            <span className="text-sm font-semibold text-[#c8961e]">
                              ${(course.price / 100).toFixed(2)}
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                              Free
                            </span>
                          )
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
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <p className="text-gray-500">No courses available yet.</p>
        </div>
      )}
    </div>
  );
}
