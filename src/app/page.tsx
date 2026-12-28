import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Nav */}
      <nav className="bg-[#1a2332] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#c8961e] rounded-lg flex items-center justify-center font-bold text-white">
              L
            </div>
            <span className="text-lg font-semibold text-white tracking-tight">
              LinguaLearn
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2 text-sm font-medium bg-[#c8961e] text-white rounded-lg hover:bg-[#a67c17] transition"
            >
              Join for Free
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a2332] via-[#243447] to-[#1a2332]" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#c8961e] rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-20 w-96 h-96 bg-[#0066cc] rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-[#c8961e] font-medium mb-6">
                <span className="w-2 h-2 bg-[#c8961e] rounded-full animate-pulse" />
                Now enrolling for 2027 semester
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Master Any Language
                <br />
                <span className="text-[#c8961e]">with Structure</span>
              </h1>
              <p className="text-lg lg:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl">
                Join thousands of students in structured, semester-based language
                courses with video lectures, downloadable resources, and
                proctored exams.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/register"
                  className="px-8 py-3.5 bg-[#c8961e] text-white font-semibold rounded-lg hover:bg-[#a67c17] transition shadow-lg shadow-[#c8961e]/20"
                >
                  Get Started Free
                </Link>
                <Link
                  href="/courses"
                  className="px-8 py-3.5 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition backdrop-blur-sm border border-white/10"
                >
                  Browse Courses
                </Link>
              </div>
              <div className="flex items-center gap-8 mt-12 text-sm text-white/50">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#c8961e]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Free to start</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#c8961e]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Proctored exams</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#c8961e]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Certificates</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: "6+", label: "Available Courses" },
                { value: "30+", label: "Video Lectures" },
                { value: "100%", label: "Online Learning" },
                { value: "24/7", label: "Access Anytime" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-[#1a2332]">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-6 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                A complete learning management system built for serious language students
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Structured Curriculum",
                  desc: "Semester-based courses organized with lectures, readings, and downloadable resources. Progress at your own pace within each term.",
                  icon: (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  ),
                },
                {
                  title: "Proctored Exams",
                  desc: "Secure exam environment with anti-cheat measures including tab detection, fullscreen enforcement, and automated flagging.",
                  icon: (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                },
                {
                  title: "Track Progress",
                  desc: "Personal dashboard with enrollment status, upcoming exams, scores, and completion certificates all in one place.",
                  icon: (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  ),
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#c8961e]/30 hover:shadow-lg hover:shadow-[#c8961e]/5 transition-all group"
                >
                  <div className="w-12 h-12 bg-[#c8961e]/10 text-[#c8961e] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#c8961e] group-hover:text-white transition-colors">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-[#1a2332] mb-3">
                    {f.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2332] mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-gray-500 text-lg mb-8 max-w-xl mx-auto">
              Create your free account and start your first course today.
              No credit card required.
            </p>
            <Link
              href="/register"
              className="inline-block px-8 py-3.5 bg-[#c8961e] text-white font-semibold rounded-lg hover:bg-[#a67c17] transition shadow-lg shadow-[#c8961e]/20"
            >
              Create Free Account
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-[#1a2332] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#c8961e] rounded-lg flex items-center justify-center font-bold text-sm text-white">
                  L
                </div>
                <span className="font-semibold text-white">LinguaLearn</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed">
                A structured language learning platform with proctored exams
                and progress tracking.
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
