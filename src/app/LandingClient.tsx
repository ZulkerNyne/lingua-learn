"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Leaf, Search, Menu, X, ArrowRight, CheckCircle2, BookOpen, Mic,
  BookOpenCheck, Award, Play, Users, User, Check, Mail, Clock,
  MessageCircle, Globe, Heart, Share2,
} from "lucide-react";

export default function LandingClient() {
  const [mobileOpen, setMobileOpen] = useState(false);

  function showToast(text: string) {
    const toast = document.getElementById("toast");
    const msg = document.getElementById("toastMessage");
    if (!toast || !msg) return;
    msg.textContent = text;
    toast.classList.remove("hidden");
    toast.classList.add("flex");
    setTimeout(() => {
      toast.classList.add("hidden");
      toast.classList.remove("flex");
    }, 3500);
  }

  return (
    <div className="bg-white text-[#09090B] antialiased selection:bg-teal-100 selection:text-teal-900 overflow-x-hidden" style={{ fontFamily: "var(--font-plus-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif" }}>

      {/* ── STICKY TOP NAVBAR ── */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-8 h-8 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488]">
              <Leaf className="w-4 h-4" strokeWidth={1.75} />
            </span>
            <span className="text-lg font-extrabold tracking-[-0.03em] text-[#09090B]">
              Lingua<span className="text-[#0D9488]">Learn</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B]">
            <a href="#home" className="text-[#09090B] font-bold border-b-2 border-[#0D9488] py-5">Home</a>
            <a href="#courses" className="hover:text-[#09090B] transition-colors py-5">Courses</a>
            <a href="#how-it-works" className="hover:text-[#09090B] transition-colors py-5">How It Works</a>
            <a href="#plans" className="hover:text-[#09090B] transition-colors py-5">Plans</a>
            <a href="#contact" className="hover:text-[#09090B] transition-colors py-5">Contact</a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button type="button" aria-label="Search courses" className="p-2 text-[#52525B] hover:text-[#09090B] hover:bg-zinc-100 rounded-lg transition-colors" onClick={() => document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" })}>
              <Search className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <a href="#plans" className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 text-sm font-semibold text-[#09090B] bg-white border border-[#09090B] rounded-lg hover:bg-[#09090B] hover:text-white transition-colors">
              Get Started
            </a>
            <button type="button" aria-label="Toggle navigation menu" className="md:hidden p-2 text-[#09090B] hover:bg-zinc-100 rounded-lg transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.75} /> : <Menu className="w-5 h-5" strokeWidth={1.75} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-zinc-200 bg-white px-4 py-4 space-y-1.5">
            <a href="#home" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-bold text-[#0D9488] bg-[#F0FDFA] rounded-lg">Home</a>
            <a href="#courses" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#52525B] hover:bg-zinc-100 rounded-lg">Courses</a>
            <a href="#how-it-works" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#52525B] hover:bg-zinc-100 rounded-lg">How It Works</a>
            <a href="#plans" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#52525B] hover:bg-zinc-100 rounded-lg">Plans</a>
            <a href="#contact" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#52525B] hover:bg-zinc-100 rounded-lg">Contact</a>
            <a href="#plans" className="mt-2 block w-full text-center px-4 py-2 text-sm font-semibold text-[#09090B] bg-white border border-[#09090B] rounded-lg">Get Started</a>
          </div>
        )}
      </header>

      <main>
        {/* ── WIDE ROUNDED HERO BANNER ── */}
        <section id="home" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16">
          <div className="relative overflow-hidden rounded-2xl bg-[#F0FDFA] border border-[#CCFBF1] px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-6 space-y-5">
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.1] text-[#09090B]" style={{ letterSpacing: "-0.03em" }}>
                  Discover Islamic Knowledge, Strengthen Your Deen
                </h1>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-md">
                  Structured online courses in Arabic, Tajweed, Fiqh, and Aqeedah with qualified teachers, Muallimah feedback, and proctored certificates.
                </p>
                <div className="pt-1 space-y-3">
                  <a href="#courses" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0D9488] rounded-lg hover:bg-[#0F766E] transition-colors">
                    Explore Courses
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                  <p className="flex items-center gap-2 text-xs font-medium text-[#71717A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" strokeWidth={1.75} />
                    <span>500+ Students &bull; Verified Certificates &bull; Flexible Learning</span>
                  </p>
                </div>
              </div>

              <div className="md:col-span-6 flex justify-center md:justify-end">
                <div className="w-full max-w-md overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/landing/hero-student.webp" alt="Student studying Islamic sciences" className="w-full h-auto object-contain rounded-xl select-none" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; const fb = (e.target as HTMLImageElement).nextElementSibling as HTMLElement; if (fb) fb.style.display = "flex"; }} />
                  <div style={{ display: "none" }} className="w-full aspect-[4/3] rounded-xl bg-white border border-[#CCFBF1] p-6 flex-col items-center justify-center text-center shadow-xs">
                    <div className="w-16 h-16 rounded-2xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] mb-4">
                      <BookOpen className="w-8 h-8" strokeWidth={1.75} />
                    </div>
                    <p className="text-sm font-bold text-[#09090B]">Hero Student Illustration</p>
                    <p className="text-xs text-[#71717A] mt-1 max-w-[240px]">Place <code className="px-1.5 py-0.5 rounded bg-zinc-100 text-[#09090B] font-mono text-[11px]">hero-student.webp</code> in <code className="px-1.5 py-0.5 rounded bg-zinc-100 text-[#09090B] font-mono text-[11px]">/landing/</code></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── OUR CURRICULUM ── */}
        <section id="courses" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">OUR CURRICULUM</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#09090B]" style={{ letterSpacing: "-0.03em" }}>Explore Our Courses</h2>
            <p className="text-sm text-[#52525B] mt-2">Structured online courses in Arabic, Tajweed, Fiqh, and Aqeedah</p>
          </div>

          <div className="flex flex-col md:flex-row gap-5 items-stretch">
            <div className="md:hidden px-4 py-2 rounded-xl bg-zinc-100 border border-[#E4E4E7] text-center">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#09090B]">&mdash; Courses</span>
            </div>
            <div className="hidden md:flex w-14 shrink-0 rounded-xl bg-zinc-100 border border-[#E4E4E7] items-center justify-center">
              <span className="-rotate-90 whitespace-nowrap text-base font-bold tracking-tight text-[#09090B] select-none">&mdash; Courses</span>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: "Arabic Grammar", desc: "Foundation rules, vocabulary, and classical sentence structure for beginners.", price: "Free", icon: <BookOpen className="w-7 h-7 text-[#0D9488]" strokeWidth={1.75} />, img: "/landing/open-book-icon.webp" },
                { title: "Tajweed Rules", desc: "Master the proper articulation and recitation of the Holy Quran.", price: "$49", icon: <Mic className="w-7 h-7 text-[#0D9488]" strokeWidth={1.75} />, img: "/landing/mic-icon.webp" },
                { title: "Fard Uloom", desc: "Essential everyday Islamic knowledge, Aqeedah, and Fiqh fundamentals.", price: "$49", icon: <BookOpenCheck className="w-7 h-7 text-[#0D9488]" strokeWidth={1.75} />, img: "/landing/bookmarks-icon.webp" },
                { title: "Alimah Program", desc: "Comprehensive multi-year classical scholarship curriculum.", price: "$99", icon: <Award className="w-7 h-7 text-[#0D9488]" strokeWidth={1.75} />, img: "/landing/certificate-icon.webp" },
              ].map((c) => (
                <article key={c.title} className="flex items-start gap-4 p-6 bg-white border border-[#E4E4E7] rounded-xl transition-all duration-200 hover:border-[#0D9488] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_-12px_rgba(13,148,136,0.25)]">
                  <div className="w-16 h-16 shrink-0 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.img} alt={c.title} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; const fb = (e.target as HTMLImageElement).nextElementSibling as HTMLElement; if (fb) fb.style.display = "block"; }} />
                    <span style={{ display: "none" }}>{c.icon}</span>
                  </div>
                  <div className="flex flex-col h-full flex-1 min-w-0">
                    <h3 className="text-base font-bold text-[#09090B]">{c.title}</h3>
                    <p className="text-sm text-[#52525B] mt-1 leading-relaxed">{c.desc}</p>
                    <p className="text-sm font-extrabold text-[#09090B] mt-auto pt-4" style={{ fontVariantNumeric: "tabular-nums" }}>{c.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="how-it-works" className="w-full bg-[#FAFAFA] border-y border-[#E4E4E7] py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">THE LEARNING EXPERIENCE</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#09090B]" style={{ letterSpacing: "-0.03em" }}>How It Works</h2>
              <p className="text-sm text-[#52525B] mt-2">Structured steps to master the Islamic sciences</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Bento 01 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-white border border-[#E4E4E7] rounded-xl">
                <div className="space-y-1.5 flex-1">
                  <span className="text-xs font-bold text-[#0D9488]" style={{ fontVariantNumeric: "tabular-nums" }}>01 /</span>
                  <h3 className="text-base font-bold text-[#09090B]">Learn at Your Own Pace</h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">Access video lectures, reading guides, and direct Muallimah feedback at your convenience.</p>
                </div>
                <div className="w-full sm:w-32 h-24 shrink-0 rounded-lg overflow-hidden bg-zinc-50 border border-[#E4E4E7] flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/landing/video-player-icon.webp" alt="Video player preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; const fb = (e.target as HTMLImageElement).nextElementSibling as HTMLElement; if (fb) fb.style.display = "flex"; }} />
                  <div style={{ display: "none" }} className="w-full h-full p-3 flex-col justify-between bg-[#FAFAFA]">
                    <div className="flex-1 flex items-center justify-center">
                      <div className="w-9 h-9 rounded-full bg-[#09090B] text-white flex items-center justify-center">
                        <Play className="w-4 h-4 ml-0.5 fill-white" strokeWidth={1.75} />
                      </div>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-200 overflow-hidden flex items-center">
                      <div className="w-2/5 h-full bg-[#0D9488] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento 02 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-white border border-[#E4E4E7] rounded-xl">
                <div className="space-y-1.5 flex-1">
                  <span className="text-xs font-bold text-[#0D9488]" style={{ fontVariantNumeric: "tabular-nums" }}>02 /</span>
                  <h3 className="text-base font-bold text-[#09090B]">Track Attendance &amp; Progress</h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">Interactive dashboards showing completed lectures, attendance streaks, and quiz performance.</p>
                </div>
                <div className="w-full sm:w-32 h-24 shrink-0 rounded-lg overflow-hidden bg-zinc-50 border border-[#E4E4E7] flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/landing/progress-chart.png" alt="Progress analytics chart" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; const fb = (e.target as HTMLImageElement).nextElementSibling as HTMLElement; if (fb) fb.style.display = "flex"; }} />
                  <div style={{ display: "none" }} className="w-full h-full p-3 flex-col justify-end gap-1.5 bg-[#FAFAFA]">
                    <div className="flex items-end justify-between gap-1.5 h-12">
                      <div className="w-2.5 h-5 rounded-t bg-[#CCFBF1]"></div>
                      <div className="w-2.5 h-7 rounded-t bg-zinc-200"></div>
                      <div className="w-2.5 h-9 rounded-t bg-[#0D9488]"></div>
                      <div className="w-2.5 h-6 rounded-t bg-[#99F6E4]"></div>
                      <div className="w-2.5 h-10 rounded-t bg-[#0D9488]"></div>
                      <div className="w-2.5 h-12 rounded-t bg-[#14B8A6]"></div>
                    </div>
                    <div className="w-full h-px bg-zinc-200"></div>
                  </div>
                </div>
              </div>

              {/* Bento 03 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-white border border-[#E4E4E7] rounded-xl">
                <div className="space-y-1.5 flex-1">
                  <span className="text-xs font-bold text-[#0D9488]" style={{ fontVariantNumeric: "tabular-nums" }}>03 /</span>
                  <h3 className="text-base font-bold text-[#09090B]">Proctored Exams &amp; Verified Certificate</h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">Earn official recognition through identity-verified examinations, resulting in a verifiable gold-and-navy certificate.</p>
                </div>
                <div className="w-full sm:w-32 h-28 shrink-0 rounded-lg overflow-hidden bg-zinc-50 border border-[#E4E4E7] flex items-center justify-center p-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/landing/certificate-achievement.png" alt="Certificate of Achievement preview" className="w-full h-full object-contain rounded" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; const fb = (e.target as HTMLImageElement).nextElementSibling as HTMLElement; if (fb) fb.style.display = "flex"; }} />
                  <div style={{ display: "none" }} className="w-16 h-22 bg-[#0F213A] p-1 rounded shadow-xs border border-[#1E3A5F]">
                    <div className="w-full h-full bg-[#FCFBF7] border border-[#C8A45D] rounded-[2px] flex flex-col items-center justify-between p-1.5 text-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#CCFBF1] flex items-center justify-center"><div className="w-1 h-1 rounded-full bg-[#0D9488]"></div></div>
                      <div className="w-full space-y-1">
                        <div className="w-full h-0.5 bg-[#0F213A]/60 rounded"></div>
                        <div className="w-4/5 mx-auto h-0.5 bg-[#C8A45D] rounded"></div>
                        <div className="w-full h-0.5 bg-zinc-300 rounded"></div>
                      </div>
                      <div className="w-3.5 h-3.5 rounded-full bg-[#C8A45D] border border-[#F5E6B8]"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento 04 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-white border border-[#E4E4E7] rounded-xl">
                <div className="space-y-1.5 flex-1">
                  <span className="text-xs font-bold text-[#0D9488]" style={{ fontVariantNumeric: "tabular-nums" }}>04 /</span>
                  <h3 className="text-base font-bold text-[#09090B]">Tarbiyah Sessions &amp; Community</h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">Join live enrichment sessions, reminders, and a supportive sisterhood of learners.</p>
                </div>
                <div className="w-full sm:w-32 h-24 shrink-0 rounded-lg overflow-hidden bg-zinc-50 border border-[#E4E4E7] flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/landing/community-icon.webp" alt="Student community" className="w-full h-full object-contain p-2" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; const fb = (e.target as HTMLImageElement).nextElementSibling as HTMLElement; if (fb) fb.style.display = "flex"; }} />
                  <div style={{ display: "none" }} className="w-full h-full items-center justify-center bg-[#FAFAFA]">
                    <div className="flex -space-x-2">
                      <span className="w-8 h-8 rounded-full bg-[#F0FDFA] border border-[#0D9488]/30 flex items-center justify-center text-[#0D9488]"><User className="w-4 h-4" strokeWidth={1.75} /></span>
                      <span className="w-9 h-9 rounded-full bg-[#0D9488] border-2 border-white flex items-center justify-center text-white z-10 -mt-1"><Users className="w-4 h-4" strokeWidth={1.75} /></span>
                      <span className="w-8 h-8 rounded-full bg-[#F0FDFA] border border-[#0D9488]/30 flex items-center justify-center text-[#0D9488]"><User className="w-4 h-4" strokeWidth={1.75} /></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── LEARNING PATHS / PRICING ── */}
        <section id="plans" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">LEARNING PATHS</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#09090B]" style={{ letterSpacing: "-0.03em" }}>Choose the Path That Suits Your Study</h2>
            <p className="text-sm text-[#52525B] mt-2">Flexible options for students worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Free */}
            <div className="flex flex-col p-7 bg-white border border-[#E4E4E7] rounded-xl">
              <span className="inline-block w-fit text-xs font-semibold px-2.5 py-0.5 rounded-full bg-zinc-100 text-[#52525B] mb-4">Free</span>
              <h3 className="text-lg font-bold text-[#09090B]">Arabic Grammar Foundation</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-[#09090B]" style={{ fontVariantNumeric: "tabular-nums" }}>$0</span>
                <span className="text-sm text-[#71717A]">/ lifetime</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-[#52525B] mb-8">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Self-paced study</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Essential video lectures</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Student community</li>
              </ul>
              <a href="#courses" className="mt-auto w-full text-center py-2.5 px-4 text-sm font-semibold text-[#09090B] bg-white border border-[#09090B] rounded-lg hover:bg-zinc-50 transition-colors">Start Learning</a>
            </div>

            {/* Individual Course */}
            <div className="flex flex-col p-7 bg-white border border-[#E4E4E7] rounded-xl">
              <span className="inline-block w-fit text-xs font-semibold px-2.5 py-0.5 rounded-full bg-zinc-100 text-[#52525B] mb-4">Individual Course</span>
              <h3 className="text-lg font-bold text-[#09090B]">Single Subject Mastery</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-[#09090B]" style={{ fontVariantNumeric: "tabular-nums" }}>$49</span>
                <span className="text-sm text-[#71717A]">/ course</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-[#52525B] mb-8">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Full curriculum access</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Muallimah feedback</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Proctored final exam</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Verified Certificate</li>
              </ul>
              <a href="#courses" className="mt-auto w-full text-center py-2.5 px-4 text-sm font-semibold text-[#09090B] bg-white border border-[#09090B] rounded-lg hover:bg-zinc-50 transition-colors">Enroll Now</a>
            </div>

            {/* Alimah Program - Most Popular */}
            <div className="flex flex-col p-7 bg-white border-2 border-[#0D9488] rounded-xl">
              <span className="inline-block w-fit text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#0D9488] text-white mb-4">Most Popular</span>
              <h3 className="text-lg font-bold text-[#09090B]">Alimah Program</h3>
              <p className="text-xs text-[#71717A]">Full Classical Curriculum</p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-[#09090B]" style={{ fontVariantNumeric: "tabular-nums" }}>$99</span>
                <span className="text-sm text-[#71717A]">/ track</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-[#52525B] mb-8">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Complete multi-year program</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Personalized mentorship</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />All courses &amp; exams</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />Verified Diploma</li>
              </ul>
              <a href="#courses" className="mt-auto w-full text-center py-2.5 px-4 text-sm font-semibold text-white bg-[#0D9488] rounded-lg hover:bg-[#0F766E] transition-colors">Join the Program</a>
            </div>
          </div>
        </section>

        {/* ── STUDENT STORIES ── */}
        <section className="w-full bg-[#FAFAFA] border-y border-[#E4E4E7] py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">STUDENT STORIES</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#09090B]" style={{ letterSpacing: "-0.03em" }}>What Our Students Say</h2>
              <p className="text-sm text-[#52525B] mt-2">Real experiences from learners worldwide</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { quote: "The structured curriculum and personal Muallimah feedback completely transformed my understanding of Tajweed.", name: "Fatima Z.", role: "Alimah Student" },
                { quote: "Proctored exams give real academic credibility. I am proud to hold a verified certificate in Aqeedah.", name: "Aisha M.", role: "Fard Uloom" },
                { quote: "The self-paced Arabic lessons made learning classical grammar accessible while managing a busy schedule.", name: "Mariam K.", role: "Arabic Student" },
              ].map((t) => (
                <blockquote key={t.name} className="p-6 bg-white border border-[#E4E4E7] rounded-xl flex flex-col justify-between gap-5">
                  <p className="text-sm text-[#52525B] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  <div>
                    <p className="text-sm font-bold text-[#09090B]">{t.name}</p>
                    <p className="text-xs text-[#71717A]">{t.role}</p>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT US ── */}
        <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">CONTACT US</p>
                <h2 className="text-3xl font-extrabold text-[#09090B]" style={{ letterSpacing: "-0.03em" }}>Get in Touch</h2>
                <p className="text-sm text-[#52525B] mt-2 leading-relaxed">Have questions? Our admissions and support team are here to help you begin your journey.</p>
              </div>
              <div className="space-y-3 text-sm text-[#52525B]">
                <p className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} /><span>Email: <strong className="text-[#09090B] font-semibold">salam@lingualearn.com</strong></span></p>
                <p className="flex items-center gap-2.5"><Clock className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} /><span>Hours: Mon&ndash;Fri, 9am&ndash;5pm GMT</span></p>
              </div>
              <div className="pt-2 max-w-[200px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/landing/reading-girl.webp" alt="Student reading a book" className="w-full h-auto object-contain rounded-xl" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; const fb = (e.target as HTMLImageElement).nextElementSibling as HTMLElement; if (fb) fb.style.display = "flex"; }} />
                <div style={{ display: "none" }} className="w-full aspect-square rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex-col items-center justify-center p-4 text-center">
                  <MessageCircle className="w-8 h-8 text-[#0D9488] mb-2" strokeWidth={1.75} />
                  <p className="text-xs font-semibold text-[#09090B]">We&rsquo;re here to help</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <form className="p-6 sm:p-8 bg-white border border-[#E4E4E7] rounded-xl space-y-5" onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); showToast("Thank you! Your message has been sent."); }}>
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-[#09090B] mb-1.5">Full Name</label>
                  <input id="fullName" type="text" required placeholder="Enter your full name" className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-colors" />
                </div>
                <div>
                  <label htmlFor="contactEmail" className="block text-xs font-semibold text-[#09090B] mb-1.5">Email Address</label>
                  <input id="contactEmail" type="email" required placeholder="you@example.com" className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-colors" />
                </div>
                <div>
                  <label htmlFor="contactMessage" className="block text-xs font-semibold text-[#09090B] mb-1.5">Message</label>
                  <textarea id="contactMessage" rows={4} required placeholder="How can we help you?" className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-colors resize-none" />
                </div>
                <button type="submit" className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0D9488] rounded-lg hover:bg-[#0F766E] transition-colors">Send Message</button>
              </form>
            </div>
          </div>
        </section>

        {/* ── NEWSLETTER STRIP ── */}
        <section className="w-full bg-[#F4F4F5] border-y border-[#E4E4E7]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-extrabold text-[#09090B]">Stay Updated on New Courses</h3>
              <p className="text-sm text-[#52525B] mt-1">Join our newsletter for academic updates, reminders, and course announcements.</p>
            </div>
            <form className="w-full md:w-auto flex flex-col sm:flex-row gap-2.5" onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); showToast("You are subscribed to LinguaLearn updates."); }}>
              <input type="email" required placeholder="Your email address" className="w-full sm:w-72 px-3.5 py-2.5 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488]" />
              <button type="submit" className="px-5 py-2.5 text-sm font-semibold text-white bg-[#09090B] rounded-lg hover:bg-zinc-800 transition-colors shrink-0">Subscribe</button>
            </form>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="w-full bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488]">
                <Leaf className="w-3.5 h-3.5" strokeWidth={1.75} />
              </span>
              <span className="text-base font-extrabold tracking-[-0.03em] text-[#09090B]">Lingua<span className="text-[#0D9488]">Learn</span></span>
            </Link>
            <p className="text-xs text-[#52525B] leading-relaxed max-w-[210px]">Authentic Islamic education, online and accessible.</p>
            <p className="text-xs text-[#71717A]">&copy; 2027 LinguaLearn. All rights reserved.</p>
            <p className="text-xs text-[#71717A]">Designed and developed by ZulkerNyne</p>
            <div className="flex items-center gap-3 pt-1 text-[#71717A]">
              <a href="#contact" aria-label="Social" className="hover:text-[#09090B] transition-colors"><Globe className="w-4 h-4" strokeWidth={1.75} /></a>
              <a href="#contact" aria-label="Share" className="hover:text-[#09090B] transition-colors"><Share2 className="w-4 h-4" strokeWidth={1.75} /></a>
              <a href="#contact" aria-label="Community" className="hover:text-[#09090B] transition-colors"><Heart className="w-4 h-4" strokeWidth={1.75} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#09090B] mb-3">Courses</h4>
            <ul className="space-y-2 text-xs text-[#52525B]">
              <li><a href="#courses" className="hover:text-[#09090B] transition-colors">Arabic Grammar</a></li>
              <li><a href="#courses" className="hover:text-[#09090B] transition-colors">Tajweed</a></li>
              <li><a href="#courses" className="hover:text-[#09090B] transition-colors">Fard Uloom</a></li>
              <li><a href="#courses" className="hover:text-[#09090B] transition-colors">Alimah</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#09090B] mb-3">Resources</h4>
            <ul className="space-y-2 text-xs text-[#52525B]">
              <li><a href="#courses" className="hover:text-[#09090B] transition-colors">Syllabus</a></li>
              <li><a href="#how-it-works" className="hover:text-[#09090B] transition-colors">How It Works</a></li>
              <li><a href="#plans" className="hover:text-[#09090B] transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-[#09090B] transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#09090B] mb-3">About</h4>
            <ul className="space-y-2 text-xs text-[#52525B]">
              <li><a href="#home" className="hover:text-[#09090B] transition-colors">Faculty</a></li>
              <li><a href="#home" className="hover:text-[#09090B] transition-colors">Mission</a></li>
              <li><a href="#how-it-works" className="hover:text-[#09090B] transition-colors">Tarbiyah</a></li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Toast */}
      <div id="toast" role="status" aria-live="polite" className="fixed bottom-6 right-6 z-50 hidden items-center gap-2.5 px-4 py-3 rounded-xl bg-[#09090B] text-white text-sm font-medium shadow-lg border border-zinc-800">
        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={2} />
        <span id="toastMessage">Message sent successfully!</span>
      </div>
    </div>
  );
}
