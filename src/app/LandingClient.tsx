"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

type TrackKey = "free" | "individual" | "alimah";
type CourseKey = "aqeedah" | "fiqh" | "history" | "arabic" | "tajweed" | "certificates";

const tracks: Record<TrackKey, { label: string; price: string; features: string[] }> = {
  free: {
    label: "Free Track",
    price: "$0",
    features: [
      "Arabic Grammar Foundation",
      "Self-paced video lectures",
      "Community access",
      "Basic quizzes",
    ],
  },
  individual: {
    label: "Individual Course",
    price: "$49 / course",
    features: [
      "Full curriculum access",
      "Muallimah feedback",
      "Proctored final exam",
      "Verified Certificate",
      "Assignment submissions",
    ],
  },
  alimah: {
    label: "Alimah Program",
    price: "$99 / track",
    features: [
      "Complete multi-year program",
      "Personalized mentorship",
      "All courses and exams",
      "Verified Diploma",
      "Priority Muallimah support",
      "Tarbiyah sessions access",
    ],
  },
};

const courses: Record<CourseKey, { badge: string; title: string; desc: string }> = {
  aqeedah: {
    badge: "24 Lessons \u00b7 Core",
    title: "Aqeedah (Islamic Creed)",
    desc: "Study the fundamentals of Islamic belief, the six pillars of Iman, and the foundations of Sunni creed through classical texts and modern commentary.",
  },
  fiqh: {
    badge: "30 Lessons \u00b7 Core",
    title: "Fiqh (Islamic Jurisprudence)",
    desc: "Learn the practical rulings of worship, transactions, and daily life according to classical Hanafi jurisprudence with real-world application.",
  },
  history: {
    badge: "18 Lessons \u00b7 Enrichment",
    title: "Islamic History & Seerah",
    desc: "Explore prophetic traditions, Quranic exegesis, the life of the Prophet (\u0635), and key eras of Islamic civilization in one cohesive track.",
  },
  arabic: {
    badge: "32 Lessons \u00b7 Language",
    title: "Arabic (Grammar & Vocab)",
    desc: "Master foundational Nahw, Sarf, and reading comprehension so you can engage directly with classical Islamic texts.",
  },
  tajweed: {
    badge: "20 Lessons \u00b7 Audio & Rules",
    title: "Tajweed (Recitation & Rules)",
    desc: "Learn Makharij, articulation points, and rules of Quranic recitation with guided video demonstrations and practice sheets.",
  },
  certificates: {
    badge: "Exam Integrity Built In",
    title: "Verified Certificates & Proctored Exams",
    desc: "Every certification exam enforces fullscreen lock, tab-switch detection, and disabled copy/paste. Passing students earn a downloadable, verifiable certificate.",
  },
};

export default function LandingClient() {
  const [currentTrack, setCurrentTrack] = useState<TrackKey>("alimah");
  const [searchQuery, setSearchQuery] = useState("");
  const [courseModal, setCourseModal] = useState<CourseKey | null>(null);
  const [enrollModal, setEnrollModal] = useState(false);

  const track = tracks[currentTrack];
  const activeCourse = courseModal ? courses[courseModal] : null;

  const filterCourses = (keyword: string) => {
    return !searchQuery || keyword.toLowerCase().includes(searchQuery.toLowerCase());
  };

  return (
    <div className="min-h-screen p-3 sm:p-6 flex items-center justify-center bg-gray-100" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* Main App Shell */}
      <div className="w-full max-w-[1380px] bg-white rounded-[28px] shadow-xl overflow-hidden flex flex-col lg:flex-row border border-zinc-200/70">

        {/* LEFT: Main Canvas */}
        <div className="flex-1 p-6 sm:p-10 flex flex-col justify-between">

          {/* Top Navbar */}
          <header className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-zinc-900">
              <div className="w-9 h-9 rounded-xl bg-zinc-900 text-white flex items-center justify-center">
                <svg className="w-5 h-5 text-[#40BF93]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 006.963-2.978m.04-3.02z" />
                </svg>
              </div>
              LinguaLearn
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
              <a href="#courses" className="hover:text-zinc-900 transition">Check Courses</a>
              <button onClick={() => setCourseModal("certificates")} className="hover:text-zinc-900 transition">Certificates</button>
              <button onClick={() => setCourseModal("aqeedah")} className="hover:text-zinc-900 transition">About</button>
              <button onClick={() => setEnrollModal(true)} className="bg-zinc-900 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition">
                Enroll Now
              </button>
            </nav>

            <button onClick={() => setEnrollModal(true)} className="md:hidden bg-zinc-900 text-white px-4 py-2 rounded-full text-xs font-semibold">
              Enroll
            </button>
          </header>

          {/* Hero Section */}
          <main className="my-10 lg:my-12">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <p className="text-sm font-medium text-zinc-500 mb-2">Get started with LinguaLearn</p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 mb-6">
                What are you looking to study?
              </h1>

              {/* Search Bar */}
              <div className="relative max-w-md mx-auto">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                <input
                  type="text"
                  placeholder="Search courses, e.g. Tajweed, Fiqh..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 border border-zinc-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-400 bg-zinc-50/50 placeholder:text-zinc-400"
                />
              </div>
            </div>

            {/* Course Bento Grid */}
            <div id="courses" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {/* Arabic Grammar - Free */}
              <div
                className={`bg-white border border-zinc-200 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:shadow-lg ${!filterCourses("arabic grammar free") ? "opacity-30 scale-[0.98]" : ""}`}
                onClick={() => setCourseModal("arabic")}
              >
                <div className="flex items-start gap-3 mb-3">
                  <Image src="/landing/open-book-icon.webp" alt="Arabic" width={44} height={44} className="shrink-0" />
                  <div>
                    <h3 className="font-bold text-sm text-zinc-900">Arabic Grammar</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">Foundation rules, vocabulary, and classical sentence structure.</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
                  <span className="text-xs font-semibold text-[#40BF93] bg-emerald-50 px-2.5 py-1 rounded-lg">Free</span>
                  <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </div>
              </div>

              {/* Tajweed */}
              <div
                className={`bg-white border border-zinc-200 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:shadow-lg ${!filterCourses("tajweed recitation") ? "opacity-30 scale-[0.98]" : ""}`}
                onClick={() => setCourseModal("tajweed")}
              >
                <div className="flex items-start gap-3 mb-3">
                  <Image src="/landing/mic-icon.webp" alt="Tajweed" width={44} height={44} className="shrink-0" />
                  <div>
                    <h3 className="font-bold text-sm text-zinc-900">Tajweed Rules</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">Master proper articulation and recitation of the Holy Quran.</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
                  <span className="text-xs font-bold text-zinc-900">$49</span>
                  <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </div>
              </div>

              {/* Fard Uloom */}
              <div
                className={`bg-white border border-zinc-200 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:shadow-lg ${!filterCourses("fard uloom fiqh aqeedah") ? "opacity-30 scale-[0.98]" : ""}`}
                onClick={() => setCourseModal("fiqh")}
              >
                <div className="flex items-start gap-3 mb-3">
                  <Image src="/landing/bookmarks-icon.webp" alt="Fard Uloom" width={44} height={44} className="shrink-0" />
                  <div>
                    <h3 className="font-bold text-sm text-zinc-900">Fard Uloom</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">Essential everyday Islamic knowledge and Fiqh fundamentals.</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
                  <span className="text-xs font-bold text-zinc-900">$49</span>
                  <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </div>
              </div>

              {/* Alimah Program - Wide */}
              <div
                className={`sm:col-span-2 lg:col-span-2 bg-white border border-zinc-200 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:shadow-lg ${!filterCourses("alimah program scholarship") ? "opacity-30 scale-[0.98]" : ""}`}
                onClick={() => setCourseModal("history")}
              >
                <div className="flex items-start gap-4">
                  <Image src="/landing/certificate-icon.webp" alt="Alimah" width={52} height={52} className="shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-zinc-900">Alimah Program</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">Comprehensive multi-year classical scholarship curriculum with personalized mentorship.</p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-100">
                      <span className="text-xs font-bold text-zinc-900">$99</span>
                      <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certificates Card */}
              <div
                className={`bg-white border border-zinc-200 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:shadow-lg ${!filterCourses("certificates proctored exam") ? "opacity-30 scale-[0.98]" : ""}`}
                onClick={() => setCourseModal("certificates")}
              >
                <div className="flex items-start gap-3 mb-3">
                  <Image src="/landing/certificate-achievement.png" alt="Certificate" width={44} height={44} className="shrink-0 rounded-lg" />
                  <div>
                    <h3 className="font-bold text-sm text-zinc-900">Verified Certificates</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">Proctored exams with identity-verified certificates.</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
                  <span className="text-xs text-zinc-500">Exam Integrity</span>
                  <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </div>
              </div>
            </div>

            {/* How It Works */}
            <div className="max-w-4xl mx-auto mt-16">
              <h2 className="text-center text-xl font-bold text-zinc-900 mb-2">How It Works</h2>
              <p className="text-center text-sm text-zinc-500 mb-8">Structured steps to master the Islamic sciences</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-zinc-50/80 border border-zinc-100 rounded-2xl p-5 flex items-start gap-4">
                  <div className="shrink-0">
                    <span className="text-xs font-bold text-[#40BF93]">01</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-zinc-900 mb-1">Learn at Your Own Pace</h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">Access video lectures, reading guides, and direct Muallimah feedback at your convenience.</p>
                  </div>
                  <Image src="/landing/video-player-icon.webp" alt="Video" width={56} height={40} className="shrink-0" />
                </div>

                <div className="bg-zinc-50/80 border border-zinc-100 rounded-2xl p-5 flex items-start gap-4">
                  <div className="shrink-0">
                    <span className="text-xs font-bold text-[#40BF93]">02</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-zinc-900 mb-1">Track Attendance & Progress</h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">Interactive dashboards showing completed lectures, attendance streaks, and quiz performance.</p>
                  </div>
                  <Image src="/landing/progress-chart.png" alt="Progress" width={64} height={44} className="shrink-0" />
                </div>

                <div className="bg-zinc-50/80 border border-zinc-100 rounded-2xl p-5 flex items-start gap-4">
                  <div className="shrink-0">
                    <span className="text-xs font-bold text-[#40BF93]">03</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-zinc-900 mb-1">Proctored Exams & Verified Certificate</h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">Earn official recognition through identity-verified examinations, resulting in a verifiable certificate.</p>
                  </div>
                  <Image src="/landing/certificate-girl.webp" alt="Certificate" width={56} height={56} className="shrink-0" />
                </div>

                <div className="bg-zinc-50/80 border border-zinc-100 rounded-2xl p-5 flex items-start gap-4">
                  <div className="shrink-0">
                    <span className="text-xs font-bold text-[#40BF93]">04</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm text-zinc-900 mb-1">Tarbiyah Sessions & Community</h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">Join live enrichment sessions, reminders, and a supportive sisterhood of learners.</p>
                  </div>
                  <Image src="/landing/community-icon.webp" alt="Community" width={56} height={56} className="shrink-0" />
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="max-w-4xl mx-auto mt-16">
              <h2 className="text-center text-xl font-bold text-zinc-900 mb-2">What Our Students Say</h2>
              <p className="text-center text-sm text-zinc-500 mb-8">Real experiences from learners worldwide</p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { quote: "The structured curriculum and personal Muallimah feedback completely transformed my understanding of Tajweed.", name: "Fatima Z.", role: "Alimah Student" },
                  { quote: "Proctored exams give real academic credibility. I am proud to hold a verified certificate in Aqeedah.", name: "Aisha M.", role: "Fard Uloom" },
                  { quote: "The self-paced Arabic lessons made learning classical grammar accessible while managing a busy schedule.", name: "Mariam K.", role: "Arabic Student" },
                ].map((t) => (
                  <div key={t.name} className="bg-zinc-50/80 border border-zinc-100 rounded-2xl p-5">
                    <p className="text-xs text-zinc-600 leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                    <div className="border-t border-zinc-100 pt-3">
                      <p className="font-semibold text-sm text-zinc-900">{t.name}</p>
                      <p className="text-xs text-zinc-400">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-zinc-100 pt-6 mt-6 text-xs text-zinc-400 flex flex-wrap items-center justify-between gap-3">
            <p>&copy; 2027 LinguaLearn. All rights reserved.</p>
            <p>Designed and developed by <span className="font-medium text-zinc-600">ZulkerNyne</span></p>
          </footer>
        </div>

        {/* RIGHT: Track Selector Sidebar */}
        <div className="w-full lg:w-[340px] bg-zinc-50 border-t lg:border-t-0 lg:border-l border-zinc-200 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-5">Choose Your Track</h2>

            {/* Track Cards */}
            <div className="space-y-3">
              {(Object.entries(tracks) as [TrackKey, typeof tracks[TrackKey]][]).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => setCurrentTrack(key)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
                    currentTrack === key
                      ? "border-zinc-900 shadow-[0_0_0_2px_#18181b] bg-white"
                      : "border-zinc-200 bg-white hover:-translate-y-[2px] hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-zinc-900">{t.label}</span>
                    <span className="text-xs font-bold text-zinc-700 bg-zinc-100 px-2.5 py-1 rounded-lg">{t.price}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Track Summary */}
            <div className="mt-6 p-5 bg-white border border-zinc-200 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm text-zinc-900">Included in {track.label}</h3>
                <span className="text-xs font-bold text-[#40BF93] bg-emerald-50 px-2.5 py-1 rounded-lg">{track.price}</span>
              </div>
              <ul className="space-y-2.5">
                {track.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-zinc-600">
                    <svg className="w-4 h-4 text-[#40BF93] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Enroll Button */}
          <div className="mt-6">
            <Link href="/register" className="block w-full bg-zinc-900 hover:bg-zinc-800 text-white text-center py-3.5 rounded-2xl font-semibold text-sm transition">
              Begin Your Journey
            </Link>
            <p className="text-center text-xs text-zinc-400 mt-2">No credit card required for free courses</p>
          </div>

          {/* Sidebar Illustration */}
          <div className="mt-6 flex justify-center">
            <Image src="/landing/reading-girl.webp" alt="Student reading" width={120} height={120} className="opacity-60" />
          </div>
        </div>
      </div>

      {/* ─── COURSE MODAL ─── */}
      {courseModal && activeCourse && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setCourseModal(null)}>
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <p className="text-xs font-semibold text-[#40BF93] bg-emerald-50 inline-block px-2.5 py-1 rounded-lg mb-3">{activeCourse.badge}</p>
            <h3 className="text-xl font-bold text-zinc-900 mb-2">{activeCourse.title}</h3>
            <p className="text-sm text-zinc-600 leading-relaxed mb-5">{activeCourse.desc}</p>
            <div className="flex gap-3">
              <Link href="/register" className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white text-center py-2.5 rounded-xl font-semibold text-sm transition">
                Enroll Now
              </Link>
              <button onClick={() => setCourseModal(null)} className="px-5 py-2.5 border border-zinc-200 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── ENROLL MODAL ─── */}
      {enrollModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setEnrollModal(false)}>
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-zinc-900 mb-2">Start Your Learning Journey</h3>
            <p className="text-sm text-zinc-500 mb-2">Selected Track: <strong className="text-zinc-900">{track.label}</strong></p>
            <p className="text-sm text-zinc-500 mb-5">Create an account to get started with your courses.</p>
            <div className="flex gap-3">
              <Link href="/register" className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white text-center py-2.5 rounded-xl font-semibold text-sm transition">
                Create Account
              </Link>
              <Link href="/login" className="px-5 py-2.5 border border-zinc-200 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition text-center">
                Sign In
              </Link>
            </div>
            <button onClick={() => setEnrollModal(false)} className="w-full mt-3 text-xs text-zinc-400 hover:text-zinc-600 transition">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
