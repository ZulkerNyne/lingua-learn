"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function LandingClient() {
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#1a1a2e]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* ─── NAVBAR ─── */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-[#0d9488] flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
            </div>
            LinguaLearn
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#" className="text-[#1a1a2e] font-semibold">Home</a>
            <a href="#courses" className="hover:text-[#1a1a2e] transition">Courses</a>
            <a href="#how-it-works" className="hover:text-[#1a1a2e] transition">How It Works</a>
            <a href="#plans" className="hover:text-[#1a1a2e] transition">Plans</a>
            <a href="#contact" className="hover:text-[#1a1a2e] transition">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden md:flex w-9 h-9 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
            </button>
            <Link href="/register" className="bg-[#1a1a2e] hover:bg-[#2d2d4e] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition">
              Get Started
            </Link>
            <button onClick={() => setMobileNav(!mobileNav)} className="md:hidden">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
            </button>
          </div>
        </div>

        {mobileNav && (
          <div className="md:hidden border-t border-gray-100 bg-white px-5 py-4 space-y-3">
            <a href="#" className="block text-sm font-semibold">Home</a>
            <a href="#courses" className="block text-sm text-gray-600">Courses</a>
            <a href="#how-it-works" className="block text-sm text-gray-600">How It Works</a>
            <a href="#plans" className="block text-sm text-gray-600">Plans</a>
            <a href="#contact" className="block text-sm text-gray-600">Contact</a>
          </div>
        )}
      </header>

      {/* ─── HERO ─── */}
      <section className="bg-[#e8f5f1] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-[#1a1a2e]">
                Discover Islamic Knowledge,{" "}
                <span className="block">Strengthen Your Deen</span>
              </h1>
              <p className="text-gray-600 text-base leading-relaxed max-w-lg">
                Structured online courses in Arabic, Tajweed, Fiqh, and Aqeedah with qualified teachers, Muallimah feedback, and proctored certificates.
              </p>
              <div>
                <Link href="/register" className="inline-flex items-center gap-2 bg-[#0d9488] hover:bg-[#0b7f74] text-white font-semibold px-7 py-3.5 rounded-full text-sm transition shadow-sm">
                  Explore Courses
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                </Link>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 pt-2">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#0d9488]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  500+ Students
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#0d9488]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  Verified Certificates
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#0d9488]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  Flexible Learning
                </span>
              </div>
            </div>

            <div className="hidden lg:flex justify-end">
              <Image src="/landing/hero-student.webp" alt="Student with certificate" width={420} height={420} className="object-contain" priority />
            </div>
          </div>
        </div>
      </section>

      {/* ─── OUR CURRICULUM ─── */}
      <section id="courses" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Our Curriculum</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1a2e]">Explore Our Courses</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm leading-relaxed">
              Structured online courses in Arabic, Tajweed, Fiqh, and Aqeedah
            </p>
          </div>

          <div className="relative">
            {/* Vertical "Courses" text on left */}
            <div className="hidden lg:flex absolute -left-14 top-1/2 -translate-y-1/2 -rotate-90">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300">- Courses</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
              {[
                { name: "Arabic Grammar", desc: "Foundation rules, vocabulary, and classical sentence structure for beginners.", price: "Free", img: "/landing/open-book-icon.webp" },
                { name: "Tajweed Rules", desc: "Master the proper articulation and recitation of the Holy Quran.", price: "$49", img: "/landing/bookmarks-icon.webp" },
                { name: "Fard Uloom", desc: "Essential everyday Islamic knowledge, Aqeedah, and Fiqh fundamentals.", price: "$49", img: "/landing/mic-icon.webp" },
                { name: "Alimah Program", desc: "Comprehensive multi-year classical scholarship curriculum.", price: "$99", img: "/landing/certificate-icon.webp" },
              ].map((course) => (
                <div key={course.name} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md hover:border-gray-300 transition group cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-base text-[#1a1a2e]">{course.name}</h3>
                      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{course.desc}</p>
                    </div>
                    <Image src={course.img} alt={course.name} width={56} height={56} className="shrink-0 ml-4" />
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <span className="text-lg font-bold text-[#1a1a2e]">{course.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="py-20 lg:py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">The Learning Experience</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1a2e]">How It Works</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm leading-relaxed">
              Structured steps to master the Islamic sciences
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[#0d9488] font-bold text-sm">01 /</span>
                  <h3 className="font-bold text-base text-[#1a1a2e] mt-1">Learn at Your Own Pace</h3>
                </div>
                <Image src="/landing/video-player-icon.webp" alt="Video lessons" width={64} height={48} className="shrink-0" />
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Access video lectures, reading guides, and direct Muallimah feedback at your convenience.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[#0d9488] font-bold text-sm">02 /</span>
                  <h3 className="font-bold text-base text-[#1a1a2e] mt-1">Track Attendance & Progress</h3>
                </div>
                <Image src="/landing/progress-chart.png" alt="Progress tracking" width={80} height={56} className="shrink-0" />
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Interactive dashboards showing completed lectures, attendance streaks, and quiz performance.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[#0d9488] font-bold text-sm">03 /</span>
                  <h3 className="font-bold text-base text-[#1a1a2e] mt-1">Proctored Exams & Verified Certificate</h3>
                </div>
                <Image src="/landing/certificate-icon.webp" alt="Certificate" width={56} height={56} className="shrink-0" />
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Earn official recognition through identity-verified examinations, resulting in a verifiable gold-and-navy certificate.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[#0d9488] font-bold text-sm">04 /</span>
                  <h3 className="font-bold text-base text-[#1a1a2e] mt-1">Tarbiyah Sessions & Community</h3>
                </div>
                <Image src="/landing/community-icon.webp" alt="Community" width={56} height={56} className="shrink-0" />
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Join live enrichment sessions, reminders, and a supportive sisterhood of learners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LEARNING PATHS / PRICING ─── */}
      <section id="plans" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Learning Paths</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1a2e]">Choose the Path That Suits Your Study</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm leading-relaxed">
              Flexible options for students worldwide
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {/* Free */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Free</span>
              <h3 className="font-bold text-base text-[#1a1a2e] mt-1">Arabic Grammar Foundation</h3>
              <div className="mt-4 mb-5">
                <span className="text-3xl font-bold text-[#1a1a2e]">$0</span>
                <span className="text-sm text-gray-400 ml-1">/ lifetime</span>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-500 flex-1">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Self-paced study
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Essential video lectures
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Student community
                </li>
              </ul>
              <Link href="/register" className="mt-6 block text-center border border-gray-200 hover:border-[#1a1a2e] text-[#1a1a2e] text-sm font-semibold py-2.5 rounded-full transition">
                Start Learning
              </Link>
            </div>

            {/* Individual */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Individual Course</span>
              <h3 className="font-bold text-base text-[#1a1a2e] mt-1">Single Subject Mastery</h3>
              <div className="mt-4 mb-5">
                <span className="text-3xl font-bold text-[#1a1a2e]">$49</span>
                <span className="text-sm text-gray-400 ml-1">/ course</span>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-500 flex-1">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Full curriculum access
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Muallimah feedback
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Proctored final exam
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Verified Certificate
                </li>
              </ul>
              <Link href="/register" className="mt-6 block text-center border border-gray-200 hover:border-[#1a1a2e] text-[#1a1a2e] text-sm font-semibold py-2.5 rounded-full transition">
                Enroll Now
              </Link>
            </div>

            {/* Alimah */}
            <div className="bg-white border-2 border-[#0d9488] rounded-2xl p-6 flex flex-col relative">
              <span className="absolute -top-3 right-5 bg-[#0d9488] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">Most Popular</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Alimah Program</span>
              <h3 className="font-bold text-base text-[#1a1a2e] mt-1">Full Classical Curriculum</h3>
              <div className="mt-4 mb-5">
                <span className="text-3xl font-bold text-[#1a1a2e]">$99</span>
                <span className="text-sm text-gray-400 ml-1">/ track</span>
              </div>
              <ul className="space-y-2.5 text-xs text-gray-500 flex-1">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Complete multi-year program
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Personalized mentorship
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  All courses & exams
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#0d9488] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  Verified Diploma
                </li>
              </ul>
              <Link href="/register" className="mt-6 block text-center bg-[#0d9488] hover:bg-[#0b7f74] text-white text-sm font-semibold py-2.5 rounded-full transition">
                Join the Program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STUDENT STORIES ─── */}
      <section className="py-20 lg:py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Student Stories</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1a2e]">What Our Students Say</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm leading-relaxed">
              Real experiences from learners worldwide
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              { quote: "The structured curriculum and personal Muallimah feedback completely transformed my understanding of Tajweed.", name: "Fatima Z.", role: "Alimah Student" },
              { quote: "Proctored exams give real academic credibility. I am proud to hold a verified certificate in Aqeedah.", name: "Aisha M.", role: "Fard Uloom" },
              { quote: "The self-paced Arabic lessons made learning classical grammar accessible while managing a busy schedule.", name: "Mariam K.", role: "Arabic Student" },
            ].map((t) => (
              <div key={t.name} className="bg-white border border-gray-200 rounded-2xl p-6">
                <p className="text-sm text-gray-600 leading-relaxed mb-5">{t.quote}</p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-sm text-[#1a1a2e]">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Contact Us</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1a2e]">Get in Touch</h2>
              <p className="text-gray-500 mt-3 text-sm leading-relaxed max-w-md">
                Have questions? Our admissions and support team are here to help you begin your journey.
              </p>
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                  Email: salam@linguallearn.com
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Hours: Mon-Fri, 9am-5pm GMT
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Full Name</label>
                  <input type="text" placeholder="Full Name" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488]" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Email Address</label>
                  <input type="email" placeholder="Email Address" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488]" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Message</label>
                  <textarea rows={4} placeholder="Message" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d9488]/20 focus:border-[#0d9488] resize-none" />
                </div>
                <button className="w-full bg-[#0d9488] hover:bg-[#0b7f74] text-white text-sm font-semibold py-3 rounded-xl transition">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className="bg-[#1a1a2e] py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="text-white">
              <h3 className="font-bold text-base">Stay Updated on New Courses</h3>
              <p className="text-sm text-gray-400 mt-1">Join our newsletter for academic updates, reminders, and course announcements.</p>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input type="email" placeholder="Your email address" className="flex-1 sm:w-64 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0d9488]/40" />
              <button className="bg-[#0d9488] hover:bg-[#0b7f74] text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 font-bold text-base mb-3">
                <div className="w-7 h-7 rounded-lg bg-[#0d9488] flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                </div>
                LinguaLearn
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">Authentic Islamic education, online and accessible.</p>
            </div>
            {[
              { title: "Courses", links: ["Arabic Grammar", "Tajweed", "Fard Uloom", "Alimah"] },
              { title: "Resources", links: ["Syllabus", "How It Works", "FAQ", "Contact"] },
              { title: "About", links: ["Faculty", "Mission", "Tarbiyah"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold text-[#1a1a2e] uppercase tracking-wider mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="text-xs text-gray-400 hover:text-[#1a1a2e] transition">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <p className="text-xs text-gray-400">&copy; 2027 LinguaLearn. All rights reserved.</p>
              <div className="flex items-center gap-2">
                {["twitter", "instagram", "youtube"].map((s) => (
                  <a key={s} href="#" className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
                    <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /></svg>
                  </a>
                ))}
              </div>
            </div>
            <p className="text-xs text-gray-400">Designed and developed by <span className="font-medium text-gray-600">ZulkerNyne</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
