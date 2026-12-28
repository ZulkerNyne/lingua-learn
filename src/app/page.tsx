import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-secondary text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center font-bold text-xl">
            L
          </div>
          <span className="text-xl font-bold">LinguaLearn</span>
        </div>
        <div className="flex gap-3">
          <Link
            href="/login"
            className="px-5 py-2 border border-white/30 rounded-lg hover:bg-white/10 transition"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main className="flex-1">
        <section className="bg-gradient-to-br from-secondary to-secondary/80 text-white py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Master Any Language with Structured Learning
            </h1>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Video lectures, downloadable resources, interactive exams, and
              certificates — everything you need to learn a new language.
            </p>
            <Link
              href="/register"
              className="inline-block px-8 py-4 bg-primary text-white text-lg font-semibold rounded-xl hover:bg-primary-dark transition shadow-lg"
            >
              Start Learning Today
            </Link>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why LinguaLearn?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Structured Courses",
                  desc: "Semester-based curriculum with lectures, readings, and downloadable resources.",
                  icon: "📚",
                },
                {
                  title: "Proctored Exams",
                  desc: "Secure exam environment with anti-cheat protection and instant grading.",
                  icon: "📝",
                },
                {
                  title: "Certificates",
                  desc: "Earn certificates upon completion. Track progress with your personal dashboard.",
                  icon: "🎓",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center"
                >
                  <div className="text-4xl mb-4">{f.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                  <p className="text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary text-white/60 py-8 px-6 text-center">
        <p>&copy; 2026 LinguaLearn. All rights reserved.</p>
      </footer>
    </div>
  );
}
