import Link from "next/link";
import HeroStudent from "@/components/illustrations/HeroStudent";
import StudyGroup from "@/components/illustrations/StudyGroup";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Nav */}
      <nav className="bg-white sticky top-0 z-50 border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center font-bold text-white">
              L
            </div>
            <span className="text-lg font-semibold text-secondary tracking-tight">
              LinguaLearn
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-secondary hover:text-primary transition">Home</Link>
            <Link href="/courses" className="text-sm font-medium text-muted hover:text-primary transition">Categories</Link>
            <Link href="#about" className="text-sm font-medium text-muted hover:text-primary transition">About</Link>
            <Link href="#contact" className="text-sm font-medium text-muted hover:text-primary transition">Contact Us</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2 text-sm font-medium bg-primary text-white rounded-full hover:bg-primary-dark transition shadow-md shadow-primary/20"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero - Oxzon inspired with pastel bg and illustration */}
        <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-72 h-72 bg-purple-300 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-20 w-96 h-96 bg-pink-200 rounded-full blur-3xl" />
            <div className="absolute top-40 right-40 w-64 h-64 bg-blue-200 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm text-primary font-medium mb-6 shadow-sm">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  Now enrolling for 2027 semester
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold text-secondary leading-tight mb-6">
                  Get Free
                  <br />
                  <span className="text-primary">Islamic Education</span>
                </h1>
                <p className="text-lg text-muted leading-relaxed mb-8 max-w-lg">
                  Get free education and high quality Islamic courses to help you advance in your knowledge. Learn Aqeedah, Fiqh, Arabic, and more.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/register"
                    className="px-8 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition shadow-lg shadow-primary/30"
                  >
                    Learn More
                  </Link>
                  <Link
                    href="/courses"
                    className="px-8 py-3.5 bg-white text-secondary font-semibold rounded-full hover:bg-purple-50 transition border border-purple-200"
                  >
                    Browse Courses
                  </Link>
                </div>
              </div>
              <div className="animate-fade-in delay-200 flex justify-center">
                <HeroStudent className="w-full max-w-md animate-float" />
              </div>
            </div>
          </div>
        </section>

        {/* Categories - Oxzon inspired colored cards */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-1.5 h-10 bg-primary rounded-full" />
              <h2 className="text-3xl font-bold text-secondary">Categories</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Aqeedah", desc: "Study the fundamentals of Islamic creed and belief system.", color: "bg-purple-100", iconBg: "bg-purple-500", icon: "📖" },
                { title: "Fiqh", desc: "Islamic jurisprudence covering worship, transactions, and daily life.", color: "bg-pink-100", iconBg: "bg-pink-500", icon: "⚖️" },
                { title: "Arabic", desc: "Learn Arabic fundamentals including grammar, vocabulary, and reading.", color: "bg-sky-100", iconBg: "bg-sky-500", icon: "🗣️" },
                { title: "Hadith", desc: "Study of Prophetic traditions, authentication and categorization.", color: "bg-green-100", iconBg: "bg-green-500", icon: "📜" },
                { title: "Tafsir", desc: "Quranic exegesis covering interpretation and understanding.", color: "bg-amber-100", iconBg: "bg-amber-500", icon: "📚" },
                { title: "Seerah", desc: "The biography of Prophet Muhammad (peace be upon him).", color: "bg-rose-100", iconBg: "bg-rose-500", icon: "🌙" },
                { title: "Tajweed", desc: "Rules of proper Quranic recitation and pronunciation.", color: "bg-teal-100", iconBg: "bg-teal-500", icon: "🎙️" },
                { title: "History", desc: "Islamic civilization, contributions, and historical events.", color: "bg-indigo-100", iconBg: "bg-indigo-500", icon: "🏛️" },
              ].map((cat, i) => (
                <Link
                  key={cat.title}
                  href="/courses"
                  className={`${cat.color} rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className={`w-12 h-12 ${cat.iconBg} rounded-xl flex items-center justify-center text-xl mb-4 shadow-md`}>
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-secondary mb-2">{cat.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{cat.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Bar with animated counters */}
        <section className="bg-gradient-to-r from-primary via-purple-600 to-pink-500 py-14">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: "6+", label: "Available Courses" },
                { value: "30+", label: "Video Lectures" },
                { value: "500+", label: "Students Enrolled" },
                { value: "24/7", label: "Access Anytime" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features - pastel cards */}
        <section className="py-20 px-6 bg-purple-50/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-muted text-lg max-w-2xl mx-auto">
                A complete learning platform built for Islamic education
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Structured Curriculum",
                  desc: "Semester-based courses organized with lectures, readings, and downloadable resources.",
                  color: "from-purple-500 to-indigo-500",
                  bg: "bg-purple-50",
                  icon: "📚",
                },
                {
                  title: "Proctored Exams",
                  desc: "Secure exam environment with anti-cheat measures including tab detection and fullscreen mode.",
                  color: "from-pink-500 to-rose-500",
                  bg: "bg-pink-50",
                  icon: "🛡️",
                },
                {
                  title: "Track Progress",
                  desc: "Personal dashboard with enrollment status, upcoming exams, scores, and certificates.",
                  color: "from-sky-500 to-cyan-500",
                  bg: "bg-sky-50",
                  icon: "📊",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className={`${f.bg} rounded-2xl p-8 border border-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${f.color} rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-secondary mb-3">
                    {f.title}
                  </h3>
                  <p className="text-muted leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA with illustration */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-primary/5 via-pink-50 to-sky-50 rounded-3xl p-8 lg:p-16 flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">
                  Ready to Start Your Journey?
                </h2>
                <p className="text-muted text-lg mb-8 max-w-lg">
                  Create your free account and begin learning today. Join our community of students seeking knowledge.
                </p>
                <Link
                  href="/register"
                  className="inline-block px-8 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition shadow-lg shadow-primary/30"
                >
                  Create Free Account
                </Link>
              </div>
              <div className="flex-1 flex justify-center">
                <StudyGroup className="w-full max-w-sm" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-sm text-white">
                  L
                </div>
                <span className="font-semibold text-white">LinguaLearn</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed">
                A structured Islamic learning platform with proctored exams and progress tracking.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Platform</h4>
              <div className="space-y-2">
                <Link href="/courses" className="block text-sm text-white/40 hover:text-white/70 transition">Courses</Link>
                <Link href="/register" className="block text-sm text-white/40 hover:text-white/70 transition">Register</Link>
                <Link href="/login" className="block text-sm text-white/40 hover:text-white/70 transition">Sign In</Link>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Features</h4>
              <div className="space-y-2">
                <span className="block text-sm text-white/40">Video Lectures</span>
                <span className="block text-sm text-white/40">Proctored Exams</span>
                <span className="block text-sm text-white/40">Certificates</span>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Legal</h4>
              <div className="space-y-2">
                <span className="block text-sm text-white/40">Privacy Policy</span>
                <span className="block text-sm text-white/40">Terms of Service</span>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-10 pt-6 text-center">
            <p className="text-sm text-white/30">
              &copy; 2026 LinguaLearn. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
