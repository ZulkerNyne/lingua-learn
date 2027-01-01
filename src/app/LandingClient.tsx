"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / 125;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target]);

  return <span ref={ref} className="tabular-nums">{count.toLocaleString()}{suffix}</span>;
}

export default function LandingClient() {
  const [contactTab, setContactTab] = useState<"sayhi" | "quote">("sayhi");

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">

      {/* ─── NAVBAR ─── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <div className="w-7 h-7 bg-[#09090B] flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-[#0D9488]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>
            </div>
            LinguaLearn
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#52525B]">
            <a href="#about" className="hover:text-[#09090B] transition">Our Courses</a>
            <a href="#features" className="hover:text-[#09090B] transition">How It Works</a>
            <a href="#pricing" className="hover:text-[#09090B] transition">Plans</a>
            <a href="#contact" className="hover:text-[#09090B] transition">Get in Touch</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:inline-block text-[13px] font-medium text-[#52525B] hover:text-[#09090B] transition">Sign In</Link>
            <Link href="/register" className="bg-[#0D9488] hover:bg-[#0F766E] text-white text-[13px] font-semibold px-5 py-2 transition">
              Begin Your Journey
            </Link>
          </div>
        </div>
      </header>

      {/* ─── HERO ─── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 pt-16 pb-12 lg:pt-24 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left */}
          <div className="space-y-6">
            <h1 className="text-[2.5rem] sm:text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.03em]">
              Discover Islamic Knowledge,{" "}
              <span className="text-[#0D9488]">Strengthen Your Deen</span>
            </h1>
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-1.5">
                {["#A1A1AA", "#71717A", "#52525B", "#3F3F46"].map((c, i) => (
                  <div key={i} className="w-7 h-7 border-2 border-white flex items-center justify-center text-white text-[9px] font-semibold" style={{ background: c }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="text-[11px] font-medium text-[#52525B] bg-[#F4F4F5] px-3 py-1">500+ Students Learning Worldwide</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register" className="bg-[#09090B] hover:bg-[#27272A] text-white text-[13px] font-semibold px-6 py-3 transition inline-flex items-center gap-2">
                Explore Courses <span className="text-[#0D9488]">&rarr;</span>
              </Link>
              <Link href="/register" className="border border-[#E4E4E7] hover:border-[#09090B] text-[#09090B] text-[13px] font-semibold px-6 py-3 transition inline-flex items-center gap-2">
                Join Our Academy
              </Link>
            </div>
            <p className="text-xs text-[#71717A] max-w-sm leading-relaxed pt-2">
              Join a growing community of students seeking authentic Islamic knowledge from qualified teachers.
            </p>
          </div>

          {/* Right — course grid */}
          <div className="space-y-5">
            <p className="text-sm text-[#52525B] leading-relaxed max-w-md font-medium">
              Begin your journey into the Islamic sciences. From Arabic and Tajweed to Fiqh and Aqeedah, with guided lessons, qualified teachers, and a supportive learning community.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "Arabic Grammar", price: "Free", meta: "20 Lessons", accent: "#0D9488" },
                { name: "Tajweed", price: "$49", meta: "24 Lessons · Certified", accent: "#09090B" },
                { name: "Fard Uloom", price: "$49", meta: "18 Lessons · Essentials", accent: "#09090B" },
                { name: "Aalimah Course", price: "$99", meta: "32 Lessons · Dars-e-Nizami", accent: "#09090B" },
              ].map((c) => (
                <div key={c.name} className="bg-white border border-[#E4E4E7] p-4 hover:border-[#0D9488]/40 transition group cursor-pointer">
                  <div className="text-[11px] font-medium text-[#71717A] mb-1">{c.name}</div>
                  <div className="text-2xl font-semibold tabular-nums" style={{ color: c.accent }}>{c.price}</div>
                  <div className="text-[10px] text-[#A1A1AA] mt-1">{c.meta}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SCROLLING MARQUEE ─── */}
      <div className="border-y border-[#E4E4E7] bg-white py-3 overflow-hidden">
        <div className="flex items-center gap-8 whitespace-nowrap text-[13px] font-medium text-[#52525B] animate-marquee">
          {[
            "Authentic Islamic Knowledge", "Proctored Exams", "Verified Certificates", "Assignment Submission",
            "Qualified Muallimah Guidance", "Video Lessons", "Tarbiyah Sessions", "Secure Enrollment",
            "Authentic Islamic Knowledge", "Proctored Exams", "Verified Certificates", "Assignment Submission",
            "Qualified Muallimah Guidance", "Video Lessons", "Tarbiyah Sessions", "Secure Enrollment",
          ].map((item, i) => (
            <span key={i} className="flex items-center gap-2.5">
              <span className="text-[#0D9488]">&#10022;</span> {item}
            </span>
          ))}
        </div>
        <style jsx>{`
          @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          .animate-marquee { animation: marquee 30s linear infinite; }
        `}</style>
      </div>

      {/* ─── HOW IT WORKS ─── */}
      <section id="features" className="max-w-7xl mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div className="grid md:grid-cols-2 gap-8 mb-14">
          <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.03em]">
            Everything you need to study the Islamic sciences
          </h2>
          <p className="text-sm text-[#52525B] leading-relaxed max-w-md self-end">
            From enrolling in a course to earning your certificate, here is how your learning journey unfolds at LinguaLearn.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Card 1 */}
          <div className="bg-white border border-[#E4E4E7] p-6 space-y-4">
            <div className="w-8 h-8 bg-[#F4F4F5] flex items-center justify-center">
              <svg className="w-4 h-4 text-[#09090B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
            </div>
            <h3 className="text-sm font-semibold text-[#09090B]">Learn at Your Own Pace</h3>
            <p className="text-xs text-[#52525B] leading-relaxed">Study Arabic Grammar for free, or enroll in Tajweed, Fard Uloom, or the full Aalimah program. Each course includes video lessons, reading materials, and guidance from your Muallimah.</p>
            <div className="bg-[#FAFAFA] border border-[#F4F4F5] p-3">
              <div className="space-y-2">
                {["Introduction to Arabic Letters", "Harakat and Vowel Signs", "Joining Letters and Reading"].map((l, i) => (
                  <div key={l} className="flex items-center gap-2.5">
                    <div className={`w-4 h-4 flex items-center justify-center text-[9px] font-semibold ${i < 2 ? "bg-[#0D9488] text-white" : "border border-[#E4E4E7] text-[#A1A1AA]"}`}>
                      {i < 2 ? "&#10003;" : (i + 1)}
                    </div>
                    <span className="text-[11px] text-[#52525B]">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-[#E4E4E7] p-6 space-y-4">
            <div className="w-8 h-8 bg-[#F4F4F5] flex items-center justify-center">
              <svg className="w-4 h-4 text-[#09090B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>
            </div>
            <h3 className="text-sm font-semibold text-[#09090B]">Stay on Track with Your Studies</h3>
            <p className="text-xs text-[#52525B] leading-relaxed">See which lessons you have completed, check your attendance, and review your scores. Submit assignments and receive personalized feedback from your Muallimah.</p>
            <div className="bg-[#FAFAFA] border border-[#F4F4F5] p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-[#09090B]">Course Progress</span>
                <span className="text-[10px] text-[#A1A1AA]">This Semester</span>
              </div>
              <div className="flex items-end gap-1.5 h-14">
                {[40, 65, 80, 55, 90, 70, 85].map((h, i) => (
                  <div key={i} className="flex-1" style={{ height: `${h}%`, background: i === 4 ? "#0D9488" : "#E4E4E7" }} />
                ))}
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-[#E4E4E7] p-6 space-y-4">
            <div className="w-8 h-8 bg-[#F4F4F5] flex items-center justify-center">
              <svg className="w-4 h-4 text-[#09090B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
            </div>
            <h3 className="text-sm font-semibold text-[#09090B]">Earn Your Certificate with Integrity</h3>
            <p className="text-xs text-[#52525B] leading-relaxed">Complete your course exams in a secure environment with fullscreen mode, no tab switching, and no copying. Pass your exams honestly and receive a verified certificate of completion.</p>
            <div className="bg-[#FAFAFA] border border-[#F4F4F5] p-3 flex flex-wrap gap-2">
              {["Fullscreen Lock", "Tab Detection", "No Copy/Paste"].map((l) => (
                <span key={l} className="text-[10px] font-medium text-[#0D9488] bg-[#F0FDF4] border border-[#BBF7D0] px-2 py-1">{l}</span>
              ))}
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white border border-[#E4E4E7] p-6 space-y-4">
            <div className="w-8 h-8 bg-[#F4F4F5] flex items-center justify-center">
              <svg className="w-4 h-4 text-[#09090B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" /></svg>
            </div>
            <h3 className="text-sm font-semibold text-[#09090B]">Tarbiyah Sessions and Community</h3>
            <p className="text-xs text-[#52525B] leading-relaxed">Join free Tarbiyah sessions including Islamic lectures, reminders, and beneficial talks to nourish your soul alongside your studies. Support the academy through voluntary contributions.</p>
            <div className="bg-[#FAFAFA] border border-[#F4F4F5] p-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-[#0D9488] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" /></svg>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#09090B]">Tarbiyah Sessions</div>
                <div className="text-[10px] text-[#A1A1AA]">Free for all students</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── COURSES & SOCIAL PROOF ─── */}
      <section id="about" className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-14">
            <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold tracking-[-0.03em]">Explore Our Free and Paid Courses</h2>
            <p className="text-sm text-[#52525B] mt-3 max-w-xl mx-auto leading-relaxed">
              Whether you are just beginning or continuing your studies, we have courses in Arabic, Tajweed, Fiqh, Aqeedah, Hadith, Seerah, and more. All taught by qualified teachers.
            </p>
          </div>

          {/* Credibility bar */}
          <div className="bg-[#0D9488] p-4 flex flex-wrap items-center justify-center gap-6 text-white mb-14">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-7.54 0" /></svg>
              <span className="text-xs font-semibold">Excellence in Islamic Education</span>
            </div>
            <span className="w-px h-5 bg-white/30 hidden sm:block" />
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.745 3.745 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>
              <span className="text-xs font-semibold">Verified Certificates Upon Completion</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight"><AnimatedCounter target={500} suffix="+" /></div>
              <div className="text-[11px] text-[#71717A] mt-1.5 uppercase tracking-wider font-medium">Students Worldwide</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight"><AnimatedCounter target={4} /></div>
              <div className="text-[11px] text-[#71717A] mt-1.5 uppercase tracking-wider font-medium">Islamic Sciences</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight"><AnimatedCounter target={98} suffix="%" /></div>
              <div className="text-[11px] text-[#71717A] mt-1.5 uppercase tracking-wider font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <div className="grid md:grid-cols-2 gap-8 mb-14">
          <div>
            <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.03em]">
              Choose the path that suits your learning
            </h2>
            <p className="text-sm text-[#52525B] mt-3 leading-relaxed">
              Start with our free Arabic Grammar course, or enroll in a paid course to access exams, certificates, and Muallimah feedback.
            </p>
          </div>
          <div className="border border-[#E4E4E7] bg-white p-5 self-start">
            <h3 className="text-xs font-semibold text-[#09090B] mb-3">Every student receives:</h3>
            <ul className="space-y-2">
              {["Free Arabic Grammar course", "Personal progress tracker", "Assignment submission and feedback", "Access to Tarbiyah sessions", "Secure online enrollment"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-[#52525B]">
                  <svg className="w-3.5 h-3.5 text-[#0D9488] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { name: "Free", price: "0.00", sub: "/forever", desc: "Begin with our free Arabic Grammar course. Video lessons, no fees, no commitment.", cta: "Start Learning", highlight: false },
            { name: "Individual Course", price: "49", sub: "/course", desc: "Enroll in Tajweed, Fard Uloom, or any paid course. Includes exams, feedback, and a certificate.", cta: "Enroll Now", highlight: true },
            { name: "Aalimah Program", price: "Custom", sub: "", desc: "The complete Dars-e-Nizami path covering all Islamic sciences, for those committed to in-depth study.", cta: "Enquire", highlight: false },
          ].map((plan) => (
            <div key={plan.name} className={`bg-white border p-6 flex flex-col justify-between ${plan.highlight ? "border-[#0D9488] border-2" : "border-[#E4E4E7]"}`}>
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#09090B]">{plan.name}</h3>
                  {plan.highlight && <span className="text-[9px] font-semibold uppercase tracking-wider bg-[#0D9488] text-white px-2 py-0.5">Recommended</span>}
                </div>
                <p className="text-[11px] text-[#71717A] mt-1.5 mb-4 leading-relaxed">{plan.desc}</p>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-[11px] text-[#A1A1AA]">$</span>
                  <span className="text-3xl font-semibold tabular-nums">{plan.price}</span>
                  {plan.sub && <span className="text-[11px] text-[#A1A1AA]">{plan.sub}</span>}
                </div>
                <p className="text-[10px] text-[#A1A1AA] mt-0.5">One-time enrollment</p>
              </div>
              <Link href="/register" className={`mt-6 inline-flex items-center justify-center gap-2 text-[13px] font-semibold px-5 py-2.5 transition ${
                plan.highlight ? "bg-[#0D9488] hover:bg-[#0F766E] text-white" : plan.name === "Free" ? "bg-[#09090B] hover:bg-[#27272A] text-white" : "border border-[#E4E4E7] text-[#09090B] hover:bg-[#F4F4F5]"
              }`}>
                {plan.cta} <span>&rarr;</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TESTIMONIAL ─── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center">
          <h2 className="text-[2rem] font-semibold tracking-[-0.03em] mb-10">What our students say</h2>
          <blockquote className="text-sm text-[#52525B] leading-relaxed max-w-lg mx-auto">
            &ldquo;Alhamdulillah, studying here has completely changed how I approach seeking knowledge. The lessons are clear, the Muallimah is supportive, and the structure keeps me consistent. I feel like I am truly growing in my Deen.&rdquo;
          </blockquote>
          <p className="text-xs font-semibold text-[#09090B] mt-5">Student of Knowledge</p>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="max-w-7xl mx-auto px-6 sm:px-10 py-20 lg:py-28">
        <h2 className="text-[2rem] sm:text-[2.5rem] font-semibold tracking-[-0.03em] text-center mb-3">
          Have a Question?
        </h2>
        <p className="text-center text-sm text-[#52525B] mb-12 max-w-md mx-auto leading-relaxed">
          Whether you need help choosing a course, have a question about enrollment, or want to learn more, we are here for you.
        </p>

        <div className="grid md:grid-cols-2 gap-6 bg-white border border-[#E4E4E7] p-6 max-w-3xl mx-auto">
          <div>
            <div className="flex gap-4 mb-5">
              <button onClick={() => setContactTab("sayhi")} className={`flex items-center gap-2 text-[13px] font-medium ${contactTab === "sayhi" ? "text-[#09090B]" : "text-[#A1A1AA]"}`}>
                <span className={`w-2.5 h-2.5 ${contactTab === "sayhi" ? "bg-[#0D9488]" : "border border-[#D4D4D8]"}`} />
                Say Hi
              </button>
              <button onClick={() => setContactTab("quote")} className={`flex items-center gap-2 text-[13px] font-medium ${contactTab === "quote" ? "text-[#09090B]" : "text-[#A1A1AA]"}`}>
                <span className={`w-2.5 h-2.5 ${contactTab === "quote" ? "bg-[#0D9488]" : "border border-[#D4D4D8]"}`} />
                Get a Quote
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] block mb-1">Name</label>
                <input type="text" placeholder="Name" className="w-full border border-[#E4E4E7] px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#09090B]" />
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] block mb-1">Email</label>
                <input type="email" placeholder="Email" className="w-full border border-[#E4E4E7] px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#09090B]" />
              </div>
              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] block mb-1">Message</label>
                <textarea placeholder="Message" rows={4} className="w-full border border-[#E4E4E7] px-3 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#09090B] resize-none" />
              </div>
              <button className="w-full bg-[#09090B] hover:bg-[#27272A] text-white text-xs font-semibold py-2.5 transition">
                Send Message
              </button>
            </div>
          </div>
          <div className="hidden md:flex flex-col items-center justify-center text-center px-6">
            <div className="w-14 h-14 bg-[#F4F4F5] flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-[#0D9488]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
            </div>
            <h3 className="text-sm font-semibold text-[#09090B] mb-1">Reach out anytime</h3>
            <p className="text-[11px] text-[#71717A] leading-relaxed">We typically respond within 24 hours. Whether it is about a course, enrollment, or just a question, we are happy to help.</p>
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 pb-10">
        <div className="bg-[#09090B] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-white">
            <h3 className="text-sm font-semibold">Stay Connected</h3>
            <p className="text-[11px] text-[#A1A1AA] mt-0.5">Get notified about new courses, Tarbiyah sessions, and academy updates.</p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 sm:w-56 bg-[#27272A] border border-[#3F3F46] px-3 py-2.5 text-xs text-white placeholder-[#71717A] focus:outline-none focus:ring-1 focus:ring-[#0D9488]" />
            <button className="bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold px-5 py-2.5 transition shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-[#E4E4E7] bg-white py-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 text-sm font-semibold mb-2">
                <div className="w-6 h-6 bg-[#09090B] flex items-center justify-center">
                  <svg className="w-3 h-3 text-[#0D9488]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>
                </div>
                LinguaLearn
              </div>
              <p className="text-[11px] text-[#71717A]">Seek knowledge from the cradle to the grave.</p>
            </div>
            {[
              { title: "Platform", links: ["Courses", "Plans", "About"] },
              { title: "Courses", links: ["Arabic Grammar", "Tajweed", "Fard Uloom", "Aalimah"] },
              { title: "Support", links: ["Help", "FAQ", "Contact"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-[11px] font-semibold text-[#09090B] uppercase tracking-wider mb-2.5">{col.title}</h4>
                <ul className="space-y-1.5">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="text-[11px] text-[#71717A] hover:text-[#09090B] transition">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#F4F4F5] pt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[11px] text-[#A1A1AA]">&copy; 2027 LinguaLearn. All rights reserved.</p>
            <p className="text-[11px] text-[#A1A1AA]">Designed and developed by <span className="font-medium text-[#71717A]">ZulkerNyne</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
