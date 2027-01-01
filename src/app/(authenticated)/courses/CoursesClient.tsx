"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string | null;
  semester: number;
  price: number;
  imageUrl: string | null;
  lectureCount: number;
  enrollmentCount: number;
  isEnrolled: boolean;
}

export default function CoursesClient({ courses, semesters }: { courses: Course[]; semesters: number[] }) {
  return (
    <div className="max-w-[1100px]">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">Academy</h1>
        <p className="text-xs text-[#71717A] mt-0.5">Browse and enroll in available courses</p>
      </div>

      {semesters.map((sem) => (
        <div key={sem} className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-sm font-semibold text-[#09090B]">Semester {sem}</h2>
            <span className="text-[11px] text-[#A1A1AA]">
              {courses.filter((c) => c.semester === sem).length} courses
            </span>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {courses.filter((c) => c.semester === sem).map((course) => (
              <Link key={course.id} href={`/courses/${course.id}`}
                className="block bg-white border border-[#E4E4E7] overflow-hidden hover:border-[#0D9488]/40 transition group">
                <div className="h-36 bg-[#F4F4F5] relative overflow-hidden">
                  {course.imageUrl ? (
                    <Image src={course.imageUrl} alt={course.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-[1.02] transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg className="w-12 h-12 text-[#E4E4E7]" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                  )}
                  {course.isEnrolled && (
                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-white text-[#0D9488] text-[11px] font-medium flex items-center gap-1 border border-[#E4E4E7]">
                      <Check className="w-3 h-3" strokeWidth={2} />
                      Enrolled
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[#09090B] group-hover:text-[#0D9488] transition">{course.title}</h3>
                  <p className="text-xs text-[#71717A] mt-1.5 line-clamp-2 leading-relaxed">{course.description}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F4F4F5]">
                    <div className="flex items-center gap-3 text-[11px] text-[#A1A1AA]">
                      <span>{course.lectureCount} lectures</span>
                      <span>{course.enrollmentCount} students</span>
                    </div>
                    {!course.isEnrolled && (
                      course.price > 0 ? (
                        <span className="text-sm font-semibold text-[#09090B] tabular-nums">${(course.price / 100).toFixed(2)}</span>
                      ) : (
                        <span className="text-[11px] font-medium text-[#0D9488]">Free</span>
                      )
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}

      {courses.length === 0 && (
        <div className="bg-white border border-[#E4E4E7] p-12 text-center">
          <p className="text-sm text-[#71717A]">No courses available yet.</p>
        </div>
      )}
    </div>
  );
}
