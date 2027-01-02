"use client";

import Script from "next/script";

const htmlContent = `
  <!-- ==================== 1. STICKY TOP NAVBAR ==================== -->
  <header class="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-zinc-200">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
      <a href="#home" class="flex items-center gap-2.5 shrink-0">
        <span class="w-8 h-8 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488]">
          <i data-lucide="leaf" class="w-4 h-4" stroke-width="1.75"></i>
        </span>
        <span class="text-lg font-extrabold tracking-[-0.03em] text-[#09090B]">
          Lingua<span class="text-[#0D9488]">Learn</span>
        </span>
      </a>

      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B]" aria-label="Main Navigation">
        <a href="#home" class="text-[#09090B] font-bold border-b-2 border-[#0D9488] py-5">Home</a>
        <a href="#courses" class="hover:text-[#09090B] transition-colors py-5">Courses</a>
        <a href="#how-it-works" class="hover:text-[#09090B] transition-colors py-5">How It Works</a>
        <a href="#plans" class="hover:text-[#09090B] transition-colors py-5">Plans</a>
        <a href="#contact" class="hover:text-[#09090B] transition-colors py-5">Contact</a>
      </nav>

      <div class="flex items-center gap-3 shrink-0">
        <button id="searchBtn" type="button" aria-label="Search courses" class="p-2 text-[#52525B] hover:text-[#09090B] hover:bg-zinc-100 rounded-lg transition-colors">
          <i data-lucide="search" class="w-4 h-4" stroke-width="1.75"></i>
        </button>
        <a href="#plans" class="hidden sm:inline-flex items-center justify-center px-4 py-1.5 text-sm font-semibold text-[#09090B] bg-white border border-[#09090B] rounded-lg hover:bg-[#09090B] hover:text-white transition-colors">
          Get Started
        </a>
        <button id="mobileMenuBtn" type="button" aria-label="Toggle navigation menu" class="md:hidden p-2 text-[#09090B] hover:bg-zinc-100 rounded-lg transition-colors">
          <i data-lucide="menu" class="w-5 h-5" stroke-width="1.75"></i>
        </button>
      </div>
    </div>

    <div id="mobileMenu" class="hidden md:hidden border-t border-zinc-200 bg-white px-4 py-4 space-y-1.5">
      <a href="#home" class="block px-3 py-2 text-sm font-bold text-[#0D9488] bg-[#F0FDFA] rounded-lg">Home</a>
      <a href="#courses" class="block px-3 py-2 text-sm font-medium text-[#52525B] hover:bg-zinc-100 rounded-lg">Courses</a>
      <a href="#how-it-works" class="block px-3 py-2 text-sm font-medium text-[#52525B] hover:bg-zinc-100 rounded-lg">How It Works</a>
      <a href="#plans" class="block px-3 py-2 text-sm font-medium text-[#52525B] hover:bg-zinc-100 rounded-lg">Plans</a>
      <a href="#contact" class="block px-3 py-2 text-sm font-medium text-[#52525B] hover:bg-zinc-100 rounded-lg">Contact</a>
      <a href="#plans" class="mt-2 block w-full text-center px-4 py-2 text-sm font-semibold text-[#09090B] bg-white border border-[#09090B] rounded-lg">
        Get Started
      </a>
    </div>
  </header>

  <main>
    <!-- ==================== 2. WIDE ROUNDED HERO BANNER ==================== -->
    <section id="home" class="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16">
      <div class="relative overflow-hidden rounded-2xl bg-[#F0FDFA] border border-[#CCFBF1] px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div class="md:col-span-6 space-y-5">
            <h1 class="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.1] text-[#09090B]">
              Discover Islamic Knowledge, Strengthen Your Deen
            </h1>
            <p class="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-md">
              Structured online courses in Arabic, Tajweed, Fiqh, and Aqeedah with qualified teachers, Muallimah feedback, and proctored certificates.
            </p>
            <div class="pt-1 space-y-3">
              <a href="#courses" class="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0D9488] rounded-lg hover:bg-[#0F766E] transition-colors">
                Explore Courses
                <i data-lucide="arrow-right" class="w-4 h-4" stroke-width="1.75"></i>
              </a>
              <p class="flex items-center gap-2 text-xs font-medium text-[#71717A]">
                <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-[#0D9488] shrink-0" stroke-width="1.75"></i>
                <span>500+ Students &bull; Verified Certificates &bull; Flexible Learning</span>
              </p>
            </div>
          </div>

          <div class="md:col-span-6 flex justify-center md:justify-end">
            <div class="w-full max-w-md overflow-hidden rounded-xl">
              <img
                src="/landing/hero-student.webp"
                alt="Student studying Islamic sciences"
                class="w-full h-auto object-contain rounded-xl select-none"
                onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');"
              />
              <div class="hidden w-full aspect-[4/3] rounded-xl bg-white border border-[#CCFBF1] p-6 flex flex-col items-center justify-center text-center shadow-xs">
                <div class="w-16 h-16 rounded-2xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] mb-4">
                  <i data-lucide="book-open" class="w-8 h-8" stroke-width="1.75"></i>
                </div>
                <p class="text-sm font-bold text-[#09090B]">Hero Student Illustration</p>
                <p class="text-xs text-[#71717A] mt-1 max-w-[240px]">
                  Place <code class="px-1.5 py-0.5 rounded bg-zinc-100 text-[#09090B] font-mono text-[11px]">hero-student.webp</code> in <code class="px-1.5 py-0.5 rounded bg-zinc-100 text-[#09090B] font-mono text-[11px]">/landing/</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 3. OUR CURRICULUM ==================== -->
    <section id="courses" class="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div class="text-center mb-12">
        <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">OUR CURRICULUM</p>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#09090B]">Explore Our Courses</h2>
        <p class="text-sm text-[#52525B] mt-2">Structured online courses in Arabic, Tajweed, Fiqh, and Aqeedah</p>
      </div>

      <div class="flex flex-col md:flex-row gap-5 items-stretch">
        <div class="md:hidden px-4 py-2 rounded-xl bg-zinc-100 border border-[#E4E4E7] text-center">
          <span class="text-xs font-bold uppercase tracking-[0.12em] text-[#09090B]">&mdash; Courses</span>
        </div>
        <div class="hidden md:flex w-14 shrink-0 rounded-xl bg-zinc-100 border border-[#E4E4E7] items-center justify-center">
          <span class="-rotate-90 whitespace-nowrap text-base font-bold tracking-tight text-[#09090B] select-none">&mdash; Courses</span>
        </div>

        <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5">
          <article class="editorial-card flex items-start gap-4 p-6 bg-white border border-[#E4E4E7] rounded-xl">
            <div class="w-16 h-16 shrink-0 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center overflow-hidden">
              <img src="/landing/open-book-icon.webp" alt="Arabic Grammar" class="w-full h-full object-cover" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
              <i data-lucide="book-a" class="hidden w-7 h-7 text-[#0D9488]" stroke-width="1.75"></i>
            </div>
            <div class="flex flex-col h-full flex-1 min-w-0">
              <h3 class="text-base font-bold text-[#09090B]">Arabic Grammar</h3>
              <p class="text-sm text-[#52525B] mt-1 leading-relaxed">Foundation rules, vocabulary, and classical sentence structure for beginners.</p>
              <p class="text-sm font-extrabold text-[#09090B] mt-auto pt-4 tabular-nums">Free</p>
            </div>
          </article>

          <article class="editorial-card flex items-start gap-4 p-6 bg-white border border-[#E4E4E7] rounded-xl">
            <div class="w-16 h-16 shrink-0 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center overflow-hidden">
              <img src="/landing/mic-icon.webp" alt="Tajweed Rules" class="w-full h-full object-cover" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
              <i data-lucide="mic" class="hidden w-7 h-7 text-[#0D9488]" stroke-width="1.75"></i>
            </div>
            <div class="flex flex-col h-full flex-1 min-w-0">
              <h3 class="text-base font-bold text-[#09090B]">Tajweed Rules</h3>
              <p class="text-sm text-[#52525B] mt-1 leading-relaxed">Master the proper articulation and recitation of the Holy Quran.</p>
              <p class="text-sm font-extrabold text-[#09090B] mt-auto pt-4 tabular-nums">$49</p>
            </div>
          </article>

          <article class="editorial-card flex items-start gap-4 p-6 bg-white border border-[#E4E4E7] rounded-xl">
            <div class="w-16 h-16 shrink-0 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center overflow-hidden">
              <img src="/landing/bookmarks-icon.webp" alt="Fard Uloom" class="w-full h-full object-cover" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
              <i data-lucide="book-open-check" class="hidden w-7 h-7 text-[#0D9488]" stroke-width="1.75"></i>
            </div>
            <div class="flex flex-col h-full flex-1 min-w-0">
              <h3 class="text-base font-bold text-[#09090B]">Fard Uloom</h3>
              <p class="text-sm text-[#52525B] mt-1 leading-relaxed">Essential everyday Islamic knowledge, Aqeedah, and Fiqh fundamentals.</p>
              <p class="text-sm font-extrabold text-[#09090B] mt-auto pt-4 tabular-nums">$49</p>
            </div>
          </article>

          <article class="editorial-card flex items-start gap-4 p-6 bg-white border border-[#E4E4E7] rounded-xl">
            <div class="w-16 h-16 shrink-0 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center overflow-hidden">
              <img src="/landing/certificate-icon.webp" alt="Alimah Program" class="w-full h-full object-cover" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
              <i data-lucide="award" class="hidden w-7 h-7 text-[#0D9488]" stroke-width="1.75"></i>
            </div>
            <div class="flex flex-col h-full flex-1 min-w-0">
              <h3 class="text-base font-bold text-[#09090B]">Alimah Program</h3>
              <p class="text-sm text-[#52525B] mt-1 leading-relaxed">Comprehensive multi-year classical scholarship curriculum.</p>
              <p class="text-sm font-extrabold text-[#09090B] mt-auto pt-4 tabular-nums">$99</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ==================== 4. HOW IT WORKS ==================== -->
    <section id="how-it-works" class="w-full bg-[#FAFAFA] border-y border-[#E4E4E7] py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="text-center mb-12">
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">THE LEARNING EXPERIENCE</p>
          <h2 class="text-3xl md:text-4xl font-extrabold text-[#09090B]">How It Works</h2>
          <p class="text-sm text-[#52525B] mt-2">Structured steps to master the Islamic sciences</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-white border border-[#E4E4E7] rounded-xl">
            <div class="space-y-1.5 flex-1">
              <span class="text-xs font-bold text-[#0D9488] tabular-nums">01 /</span>
              <h3 class="text-base font-bold text-[#09090B]">Learn at Your Own Pace</h3>
              <p class="text-sm text-[#52525B] leading-relaxed">Access video lectures, reading guides, and direct Muallimah feedback at your convenience.</p>
            </div>
            <div class="w-full sm:w-32 h-24 shrink-0 rounded-lg overflow-hidden bg-zinc-50 border border-[#E4E4E7] flex items-center justify-center">
              <img src="/landing/video-player-icon.webp" alt="Video player preview" class="w-full h-full object-cover" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
              <div class="hidden w-full h-full p-3 flex flex-col justify-between bg-[#FAFAFA]">
                <div class="flex-1 flex items-center justify-center">
                  <div class="w-9 h-9 rounded-full bg-[#09090B] text-white flex items-center justify-center">
                    <i data-lucide="play" class="w-4 h-4 ml-0.5 fill-white" stroke-width="1.75"></i>
                  </div>
                </div>
                <div class="w-full h-1.5 rounded-full bg-zinc-200 overflow-hidden flex items-center">
                  <div class="w-2/5 h-full bg-[#0D9488] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-white border border-[#E4E4E7] rounded-xl">
            <div class="space-y-1.5 flex-1">
              <span class="text-xs font-bold text-[#0D9488] tabular-nums">02 /</span>
              <h3 class="text-base font-bold text-[#09090B]">Track Attendance &amp; Progress</h3>
              <p class="text-sm text-[#52525B] leading-relaxed">Interactive dashboards showing completed lectures, attendance streaks, and quiz performance.</p>
            </div>
            <div class="w-full sm:w-32 h-24 shrink-0 rounded-lg overflow-hidden bg-zinc-50 border border-[#E4E4E7] flex items-center justify-center">
              <img src="/landing/progress-chart.png" alt="Progress analytics chart" class="w-full h-full object-cover" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
              <div class="hidden w-full h-full p-3 flex flex-col justify-end gap-1.5 bg-[#FAFAFA]">
                <div class="flex items-end justify-between gap-1.5 h-12">
                  <div class="w-2.5 h-5 rounded-t bg-[#CCFBF1]"></div>
                  <div class="w-2.5 h-7 rounded-t bg-zinc-200"></div>
                  <div class="w-2.5 h-9 rounded-t bg-[#0D9488]"></div>
                  <div class="w-2.5 h-6 rounded-t bg-[#99F6E4]"></div>
                  <div class="w-2.5 h-10 rounded-t bg-[#0D9488]"></div>
                  <div class="w-2.5 h-12 rounded-t bg-[#14B8A6]"></div>
                </div>
                <div class="w-full h-px bg-zinc-200"></div>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-white border border-[#E4E4E7] rounded-xl">
            <div class="space-y-1.5 flex-1">
              <span class="text-xs font-bold text-[#0D9488] tabular-nums">03 /</span>
              <h3 class="text-base font-bold text-[#09090B]">Proctored Exams &amp; Verified Certificate</h3>
              <p class="text-sm text-[#52525B] leading-relaxed">Earn official recognition through identity-verified examinations, resulting in a verifiable gold-and-navy certificate.</p>
            </div>
            <div class="w-full sm:w-32 h-28 shrink-0 rounded-lg overflow-hidden bg-zinc-50 border border-[#E4E4E7] flex items-center justify-center p-1.5">
              <img src="/landing/certificate-achievement.png" alt="Certificate of Achievement preview" class="w-full h-full object-contain rounded" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
              <div class="hidden w-16 h-22 bg-[#0F213A] p-1 rounded shadow-xs border border-[#1E3A5F]">
                <div class="w-full h-full bg-[#FCFBF7] border border-[#C8A45D] rounded-[2px] flex flex-col items-center justify-between p-1.5 text-center">
                  <div class="w-2.5 h-2.5 rounded-full bg-[#CCFBF1] flex items-center justify-center"><div class="w-1 h-1 rounded-full bg-[#0D9488]"></div></div>
                  <div class="w-full space-y-1">
                    <div class="w-full h-0.5 bg-[#0F213A]/60 rounded"></div>
                    <div class="w-4/5 mx-auto h-0.5 bg-[#C8A45D] rounded"></div>
                    <div class="w-full h-0.5 bg-zinc-300 rounded"></div>
                  </div>
                  <div class="w-3.5 h-3.5 rounded-full bg-[#C8A45D] border border-[#F5E6B8]"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-6 bg-white border border-[#E4E4E7] rounded-xl">
            <div class="space-y-1.5 flex-1">
              <span class="text-xs font-bold text-[#0D9488] tabular-nums">04 /</span>
              <h3 class="text-base font-bold text-[#09090B]">Tarbiyah Sessions &amp; Community</h3>
              <p class="text-sm text-[#52525B] leading-relaxed">Join live enrichment sessions, reminders, and a supportive sisterhood of learners.</p>
            </div>
            <div class="w-full sm:w-32 h-24 shrink-0 rounded-lg overflow-hidden bg-zinc-50 border border-[#E4E4E7] flex items-center justify-center">
              <img src="/landing/community-icon.webp" alt="Student community" class="w-full h-full object-contain p-2" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
              <div class="hidden w-full h-full flex items-center justify-center bg-[#FAFAFA]">
                <div class="flex -space-x-2">
                  <span class="w-8 h-8 rounded-full bg-[#F0FDFA] border border-[#0D9488]/30 flex items-center justify-center text-[#0D9488]"><i data-lucide="user" class="w-4 h-4" stroke-width="1.75"></i></span>
                  <span class="w-9 h-9 rounded-full bg-[#0D9488] border-2 border-white flex items-center justify-center text-white z-10 -mt-1"><i data-lucide="users" class="w-4 h-4" stroke-width="1.75"></i></span>
                  <span class="w-8 h-8 rounded-full bg-[#F0FDFA] border border-[#0D9488]/30 flex items-center justify-center text-[#0D9488]"><i data-lucide="user" class="w-4 h-4" stroke-width="1.75"></i></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 5. PRICING ==================== -->
    <section id="plans" class="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div class="text-center mb-14">
        <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">LEARNING PATHS</p>
        <h2 class="text-3xl md:text-4xl font-extrabold text-[#09090B]">Choose the Path That Suits Your Study</h2>
        <p class="text-sm text-[#52525B] mt-2">Flexible options for students worldwide</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <div class="flex flex-col p-7 bg-white border border-[#E4E4E7] rounded-xl">
          <span class="inline-block w-fit text-xs font-semibold px-2.5 py-0.5 rounded-full bg-zinc-100 text-[#52525B] mb-4">Free</span>
          <h3 class="text-lg font-bold text-[#09090B]">Arabic Grammar Foundation</h3>
          <div class="mt-4 flex items-baseline gap-1"><span class="text-3xl font-extrabold text-[#09090B] tabular-nums">$0</span><span class="text-sm text-[#71717A]">/ lifetime</span></div>
          <ul class="mt-6 space-y-2.5 text-sm text-[#52525B] mb-8">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Self-paced study</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Essential video lectures</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Student community</li>
          </ul>
          <a href="#courses" class="mt-auto w-full text-center py-2.5 px-4 text-sm font-semibold text-[#09090B] bg-white border border-[#09090B] rounded-lg hover:bg-zinc-50 transition-colors">Start Learning</a>
        </div>

        <div class="flex flex-col p-7 bg-white border border-[#E4E4E7] rounded-xl">
          <span class="inline-block w-fit text-xs font-semibold px-2.5 py-0.5 rounded-full bg-zinc-100 text-[#52525B] mb-4">Individual Course</span>
          <h3 class="text-lg font-bold text-[#09090B]">Single Subject Mastery</h3>
          <div class="mt-4 flex items-baseline gap-1"><span class="text-3xl font-extrabold text-[#09090B] tabular-nums">$49</span><span class="text-sm text-[#71717A]">/ course</span></div>
          <ul class="mt-6 space-y-2.5 text-sm text-[#52525B] mb-8">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Full curriculum access</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Muallimah feedback</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Proctored final exam</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Verified Certificate</li>
          </ul>
          <a href="#courses" class="mt-auto w-full text-center py-2.5 px-4 text-sm font-semibold text-[#09090B] bg-white border border-[#09090B] rounded-lg hover:bg-zinc-50 transition-colors">Enroll Now</a>
        </div>

        <div class="flex flex-col p-7 bg-white border-2 border-[#0D9488] rounded-xl">
          <span class="inline-block w-fit text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#0D9488] text-white mb-4">Most Popular</span>
          <h3 class="text-lg font-bold text-[#09090B]">Alimah Program</h3>
          <p class="text-xs text-[#71717A]">Full Classical Curriculum</p>
          <div class="mt-3 flex items-baseline gap-1"><span class="text-3xl font-extrabold text-[#09090B] tabular-nums">$99</span><span class="text-sm text-[#71717A]">/ track</span></div>
          <ul class="mt-6 space-y-2.5 text-sm text-[#52525B] mb-8">
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Complete multi-year program</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Personalized mentorship</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>All courses &amp; exams</li>
            <li class="flex items-center gap-2"><i data-lucide="check" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i>Verified Diploma</li>
          </ul>
          <a href="#courses" class="mt-auto w-full text-center py-2.5 px-4 text-sm font-semibold text-white bg-[#0D9488] rounded-lg hover:bg-[#0F766E] transition-colors">Join the Program</a>
        </div>
      </div>
    </section>

    <!-- ==================== 6. TESTIMONIALS ==================== -->
    <section class="w-full bg-[#FAFAFA] border-y border-[#E4E4E7] py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="text-center mb-12">
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">STUDENT STORIES</p>
          <h2 class="text-3xl md:text-4xl font-extrabold text-[#09090B]">What Our Students Say</h2>
          <p class="text-sm text-[#52525B] mt-2">Real experiences from learners worldwide</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <blockquote class="p-6 bg-white border border-[#E4E4E7] rounded-xl flex flex-col justify-between gap-5">
            <p class="text-sm text-[#52525B] leading-relaxed">&ldquo;The structured curriculum and personal Muallimah feedback completely transformed my understanding of Tajweed.&rdquo;</p>
            <div><p class="text-sm font-bold text-[#09090B]">Fatima Z.</p><p class="text-xs text-[#71717A]">Alimah Student</p></div>
          </blockquote>
          <blockquote class="p-6 bg-white border border-[#E4E4E7] rounded-xl flex flex-col justify-between gap-5">
            <p class="text-sm text-[#52525B] leading-relaxed">&ldquo;Proctored exams give real academic credibility. I am proud to hold a verified certificate in Aqeedah.&rdquo;</p>
            <div><p class="text-sm font-bold text-[#09090B]">Aisha M.</p><p class="text-xs text-[#71717A]">Fard Uloom</p></div>
          </blockquote>
          <blockquote class="p-6 bg-white border border-[#E4E4E7] rounded-xl flex flex-col justify-between gap-5">
            <p class="text-sm text-[#52525B] leading-relaxed">&ldquo;The self-paced Arabic lessons made learning classical grammar accessible while managing a busy schedule.&rdquo;</p>
            <div><p class="text-sm font-bold text-[#09090B]">Mariam K.</p><p class="text-xs text-[#71717A]">Arabic Student</p></div>
          </blockquote>
        </div>
      </div>
    </section>

    <!-- ==================== 7. CONTACT ==================== -->
    <section id="contact" class="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div class="md:col-span-5 space-y-6">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-2">CONTACT US</p>
            <h2 class="text-3xl font-extrabold text-[#09090B]">Get in Touch</h2>
            <p class="text-sm text-[#52525B] mt-2 leading-relaxed">Have questions? Our admissions and support team are here to help you begin your journey.</p>
          </div>
          <div class="space-y-3 text-sm text-[#52525B]">
            <p class="flex items-center gap-2.5"><i data-lucide="mail" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i><span>Email: <strong class="text-[#09090B] font-semibold">salam@lingualearn.com</strong></span></p>
            <p class="flex items-center gap-2.5"><i data-lucide="clock" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="1.75"></i><span>Hours: Mon&ndash;Fri, 9am&ndash;5pm GMT</span></p>
          </div>
          <div class="pt-2 max-w-[200px]">
            <img src="/landing/reading-girl.webp" alt="Student reading a book" class="w-full h-auto object-contain rounded-xl" onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');" />
            <div class="hidden w-full aspect-square rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex flex-col items-center justify-center p-4 text-center">
              <i data-lucide="message-circle" class="w-8 h-8 text-[#0D9488] mb-2" stroke-width="1.75"></i>
              <p class="text-xs font-semibold text-[#09090B]">We&rsquo;re here to help</p>
            </div>
          </div>
        </div>
        <div class="md:col-span-7">
          <form id="contactForm" class="p-6 sm:p-8 bg-white border border-[#E4E4E7] rounded-xl space-y-5">
            <div><label for="fullName" class="block text-xs font-semibold text-[#09090B] mb-1.5">Full Name</label><input id="fullName" type="text" required placeholder="Enter your full name" class="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-colors" /></div>
            <div><label for="email" class="block text-xs font-semibold text-[#09090B] mb-1.5">Email Address</label><input id="email" type="email" required placeholder="you@example.com" class="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-colors" /></div>
            <div><label for="message" class="block text-xs font-semibold text-[#09090B] mb-1.5">Message</label><textarea id="message" rows="4" required placeholder="How can we help you?" class="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-colors resize-none"></textarea></div>
            <button type="submit" class="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0D9488] rounded-lg hover:bg-[#0F766E] transition-colors">Send Message</button>
          </form>
        </div>
      </div>
    </section>

    <!-- ==================== 8. NEWSLETTER ==================== -->
    <section class="w-full bg-[#F4F4F5] border-y border-[#E4E4E7]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="text-center md:text-left">
          <h3 class="text-lg font-extrabold text-[#09090B]">Stay Updated on New Courses</h3>
          <p class="text-sm text-[#52525B] mt-1">Join our newsletter for academic updates, reminders, and course announcements.</p>
        </div>
        <form id="newsletterForm" class="w-full md:w-auto flex flex-col sm:flex-row gap-2.5">
          <input type="email" required placeholder="Your email address" class="w-full sm:w-72 px-3.5 py-2.5 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488]" />
          <button type="submit" class="px-5 py-2.5 text-sm font-semibold text-white bg-[#09090B] rounded-lg hover:bg-zinc-800 transition-colors shrink-0">Subscribe</button>
        </form>
      </div>
    </section>
  </main>

  <!-- ==================== 9. FOOTER ==================== -->
  <footer class="w-full bg-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
      <div class="col-span-2 md:col-span-1 space-y-3">
        <a href="#home" class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-md bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488]"><i data-lucide="leaf" class="w-3.5 h-3.5" stroke-width="1.75"></i></span>
          <span class="text-base font-extrabold tracking-[-0.03em] text-[#09090B]">Lingua<span class="text-[#0D9488]">Learn</span></span>
        </a>
        <p class="text-xs text-[#52525B] leading-relaxed max-w-[210px]">Authentic Islamic education, online and accessible.</p>
        <p class="text-xs text-[#71717A]">&copy; 2027 LinguaLearn. All rights reserved.</p>
        <p class="text-xs text-[#71717A]">Designed and developed by ZulkerNyne</p>
        <div class="flex items-center gap-3 pt-1 text-[#71717A]">
          <a href="#contact" aria-label="Twitter" class="hover:text-[#09090B] transition-colors"><i data-lucide="twitter" class="w-4 h-4" stroke-width="1.75"></i></a>
          <a href="#contact" aria-label="YouTube" class="hover:text-[#09090B] transition-colors"><i data-lucide="youtube" class="w-4 h-4" stroke-width="1.75"></i></a>
          <a href="#contact" aria-label="Instagram" class="hover:text-[#09090B] transition-colors"><i data-lucide="instagram" class="w-4 h-4" stroke-width="1.75"></i></a>
        </div>
      </div>
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-[#09090B] mb-3">Courses</h4>
        <ul class="space-y-2 text-xs text-[#52525B]">
          <li><a href="#courses" class="hover:text-[#09090B] transition-colors">Arabic Grammar</a></li>
          <li><a href="#courses" class="hover:text-[#09090B] transition-colors">Tajweed</a></li>
          <li><a href="#courses" class="hover:text-[#09090B] transition-colors">Fard Uloom</a></li>
          <li><a href="#courses" class="hover:text-[#09090B] transition-colors">Alimah</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-[#09090B] mb-3">Resources</h4>
        <ul class="space-y-2 text-xs text-[#52525B]">
          <li><a href="#courses" class="hover:text-[#09090B] transition-colors">Syllabus</a></li>
          <li><a href="#how-it-works" class="hover:text-[#09090B] transition-colors">How It Works</a></li>
          <li><a href="#plans" class="hover:text-[#09090B] transition-colors">FAQ</a></li>
          <li><a href="#contact" class="hover:text-[#09090B] transition-colors">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-[#09090B] mb-3">About</h4>
        <ul class="space-y-2 text-xs text-[#52525B]">
          <li><a href="#home" class="hover:text-[#09090B] transition-colors">Faculty</a></li>
          <li><a href="#home" class="hover:text-[#09090B] transition-colors">Mission</a></li>
          <li><a href="#how-it-works" class="hover:text-[#09090B] transition-colors">Tarbiyah</a></li>
        </ul>
      </div>
    </div>
  </footer>

  <div id="toast" role="status" aria-live="polite" class="fixed bottom-6 right-6 z-50 hidden items-center gap-2.5 px-4 py-3 rounded-xl bg-[#09090B] text-white text-sm font-medium shadow-lg border border-zinc-800">
    <i data-lucide="check-circle-2" class="w-4 h-4 text-[#0D9488] shrink-0" stroke-width="2"></i>
    <span id="toastMessage">Message sent successfully!</span>
  </div>
`;

const initScript = `
  if (typeof lucide !== 'undefined') lucide.createIcons();

  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function() { mobileMenu.classList.toggle('hidden'); });
    mobileMenu.querySelectorAll('a').forEach(function(link) { link.addEventListener('click', function() { mobileMenu.classList.add('hidden'); }); });
  }

  var searchBtn = document.getElementById('searchBtn');
  if (searchBtn) { searchBtn.addEventListener('click', function() { var el = document.getElementById('courses'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }); }

  function showToast(text) {
    var toast = document.getElementById('toast');
    var msg = document.getElementById('toastMessage');
    if (!toast || !msg) return;
    msg.textContent = text;
    toast.classList.remove('hidden'); toast.classList.add('flex');
    setTimeout(function() { toast.classList.add('hidden'); toast.classList.remove('flex'); }, 3500);
  }

  var contactForm = document.getElementById('contactForm');
  if (contactForm) { contactForm.addEventListener('submit', function(e) { e.preventDefault(); contactForm.reset(); showToast('Thank you! Your message has been sent.'); }); }

  var newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) { newsletterForm.addEventListener('submit', function(e) { e.preventDefault(); newsletterForm.reset(); showToast('You are subscribed to LinguaLearn updates.'); }); }
`;

export default function LandingClient() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; background-color: #FFFFFF; color: #09090B; -webkit-font-smoothing: antialiased; }
        h1, h2, .display-track { letter-spacing: -0.03em; }
        .tabular-nums { font-variant-numeric: tabular-nums; }
        .editorial-card { transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease; }
        .editorial-card:hover { border-color: #0D9488; transform: translateY(-2px); box-shadow: 0 6px 20px -12px rgba(13, 148, 136, 0.25); }
      `}} />
      <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
      <Script src="https://unpkg.com/lucide@latest" strategy="afterInteractive" onLoad={() => { if (typeof window !== "undefined" && (window as any).lucide) (window as any).lucide.createIcons(); }} />
      <div
        className="bg-white text-[#09090B] antialiased selection:bg-teal-100 selection:text-teal-900 overflow-x-hidden"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
      <Script id="landing-init" strategy="lazyOnload" dangerouslySetInnerHTML={{ __html: initScript }} />
    </>
  );
}
