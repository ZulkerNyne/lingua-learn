"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  lectureCount: number;
  examCount: number;
  semester: number;
  status: string;
  enrolledAt: string;
  colorIndex: number;
  price: number;
  isFree: boolean;
  imageUrl: string | null;
}

const tabs = ["All", "Active", "Completed"];

export default function MyCoursesClient({ courses }: { courses: Course[] }) {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All"
    ? courses
    : activeTab === "Active"
    ? courses.filter((c) => c.status !== "COMPLETED")
    : courses.filter((c) => c.status === "COMPLETED");

  return (
    <div className="max-w-[1100px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">My Courses</h1>
          <p className="text-xs text-[#71717A] mt-0.5">Courses you are currently enrolled in</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-0 border-b border-[#E4E4E7] mb-6">
        {tabs.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-[13px] font-medium transition-all border-b-2 -mb-px ${
              activeTab === tab
                ? "border-[#09090B] text-[#09090B]"
                : "border-transparent text-[#71717A] hover:text-[#09090B]"
            }`}>
            {tab}
            {tab !== "All" && (
              <span className="ml-1.5 text-[11px] text-[#A1A1AA]">
                ({tab === "Active" ? courses.filter(c => c.status !== "COMPLETED").length : courses.filter(c => c.status === "COMPLETED").length})
              </span>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E4E4E7] p-12 text-center">
          <p className="text-sm text-[#71717A] mb-3">No {activeTab.toLowerCase()} courses found</p>
          <Link href="/courses" className="inline-block px-4 py-2 bg-[#09090B] text-white text-xs font-semibold hover:bg-[#27272A] transition">
            Browse Academy
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((course) => (
            <Link key={course.id} href={`/courses/${course.id}`}
              className="flex items-center bg-white border border-[#E4E4E7] hover:border-[#0D9488]/40 transition group block">
              {/* Thumbnail */}
              <div className="w-28 sm:w-36 h-24 shrink-0 bg-[#F4F4F5] relative overflow-hidden">
                {course.imageUrl ? (
                  <Image src={course.imageUrl} alt={course.title} fill sizes="144px" className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#D4D4D8]" fill="none" stroke="currentColor" strokeWidth={1.25} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 px-5 py-3 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[#09090B] group-hover:text-[#0D9488] transition truncate">
                    {course.title}
                  </h3>
                  <span className={`text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 shrink-0 ${
                    course.status === "COMPLETED"
                      ? "bg-[#F0FDF4] text-[#15803D]"
                      : "bg-[#F4F4F5] text-[#71717A]"
                  }`}>
                    {course.status === "COMPLETED" ? "Completed" : "Active"}
                  </span>
                </div>
                <p className="text-xs text-[#71717A] mt-1 truncate">{course.description}</p>
                <div className="flex items-center gap-4 mt-2 text-[11px] text-[#A1A1AA]">
                  <span>{course.lectureCount} Lectures</span>
                  <span>{course.examCount} Exams</span>
                  <span>Semester {course.semester}</span>
                </div>
              </div>

              {/* Arrow */}
              <div className="pr-5 shrink-0">
                <ArrowRight className="w-4 h-4 text-[#D4D4D8] group-hover:text-[#0D9488] transition" strokeWidth={1.75} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
