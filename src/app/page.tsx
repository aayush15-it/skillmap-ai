"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#08080F] text-[#F0F0FF] font-sans selection:bg-violet-500/30 overflow-x-hidden">
      
      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-[#1A1A2E] bg-[#08080F]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400" />
            SkillMap AI
          </div>
          <Link
            href="/onboarding"
            className="text-sm font-semibold bg-[#1A1A2E] hover:bg-[#25253A] text-[#F0F0FF] px-4 py-2 rounded-lg transition-all border border-[#2A2A40]"
          >
            Sign In
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6 max-w-6xl mx-auto">
        
        {/* ── Hero Section ── */}
        <section className="text-center relative mb-32">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-8">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              Your Personal Career GPS
            </div>
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Stop guessing. <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                Start building.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-[#A0A0C0] max-w-2xl mx-auto mb-10 leading-relaxed">
              SkillMap AI analyzes your current skills, compares them against industry standards, and generates a personalized roadmap to get you hired.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/onboarding"
                className="w-full sm:w-auto bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-violet-500/25 flex items-center justify-center gap-2"
              >
                Get Started for Free
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
              <Link
                href="#how-it-works"
                className="w-full sm:w-auto bg-[#1A1A2E] hover:bg-[#25253A] text-[#A0A0C0] hover:text-[#F0F0FF] border border-[#2A2A40] font-semibold px-8 py-4 rounded-xl transition-all text-center"
              >
                How it works
              </Link>
            </div>
          </motion.div>

          {/* Abstract Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-20 relative z-10 mx-auto max-w-4xl"
          >
            <div className="rounded-2xl border border-[#2A2A40] bg-[#0F0F1A]/80 backdrop-blur-xl overflow-hidden shadow-2xl shadow-violet-900/20">
              <div className="h-12 border-b border-[#2A2A40] flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
              </div>
              <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="bg-[#1A1A2E]/50 border border-[#2A2A40] rounded-xl p-6">
                  <div className="text-xs font-semibold text-[#A0A0C0] uppercase tracking-wider mb-4">Readiness Score</div>
                  <div className="text-5xl font-bold text-[#F0F0FF] mb-2">85<span className="text-2xl text-violet-400">/100</span></div>
                  <div className="h-2 bg-[#2A2A40] rounded-full overflow-hidden mt-6">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 w-[85%]" />
                  </div>
                </div>
                <div className="bg-[#1A1A2E]/50 border border-[#2A2A40] rounded-xl p-6">
                  <div className="text-xs font-semibold text-[#A0A0C0] uppercase tracking-wider mb-4">Top Skill Gaps</div>
                  <div className="space-y-3">
                    {["System Design", "Advanced React", "CI/CD Pipelines"].map((gap, i) => (
                      <div key={gap} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[#F0F0FF]">{gap}</span>
                        <span className="text-[10px] uppercase font-bold text-red-400 bg-red-400/10 px-2 py-0.5 rounded">Critical</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Features Section ── */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need to level up.</h2>
            <p className="text-[#A0A0C0]">Data-driven insights to accelerate your career.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Career Readiness Score",
                desc: "Get a standardized score out of 100 based on the exact requirements of top-tier product companies.",
                icon: "🎯"
              },
              {
                title: "Skill Gap Analysis",
                desc: "Instantly see where you fall short. We identify your critical weaknesses so you can focus your time efficiently.",
                icon: "🔍"
              },
              {
                title: "Personalized Roadmap",
                desc: "Receive a week-by-week curriculum dynamically generated to close your specific skill gaps.",
                icon: "🗺️"
              },
              {
                title: "Project Recommendations",
                desc: "Don't just watch tutorials. Get role-specific project ideas that prove you've mastered your weak points.",
                icon: "🚀"
              }
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-[#0F0F1A] border border-[#1A1A2E] hover:border-violet-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1A1A2E] flex items-center justify-center text-2xl mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[#A0A0C0] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── How It Works ── */}
        <section id="how-it-works" className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How it works</h2>
            <p className="text-[#A0A0C0]">Four steps from beginner to hired.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Assess Skills", desc: "Tell us your role, goals, and current skill levels." },
              { step: "02", title: "Analyze Gaps", desc: "Our engine compares you against industry standards." },
              { step: "03", title: "Build Roadmap", desc: "Get a focused, week-by-week learning plan." },
              { step: "04", title: "Get Projects", desc: "Build exact projects that recruiters are looking for." }
            ].map((item, i) => (
              <div key={item.step} className="relative">
                {i !== 3 && <div className="hidden lg:block absolute top-6 left-[60%] w-full h-[1px] bg-gradient-to-r from-violet-500/50 to-transparent" />}
                <div className="text-violet-400 font-mono text-sm font-bold mb-4">{item.step}</div>
                <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-[#A0A0C0] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="text-center relative">
          <div className="absolute inset-0 bg-gradient-to-b from-violet-600/10 to-transparent rounded-3xl pointer-events-none" />
          <div className="border border-[#2A2A40] bg-[#0F0F1A] rounded-3xl p-12 sm:p-20 relative z-10 overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to know where you stand?</h2>
            <p className="text-[#A0A0C0] mb-10 max-w-lg mx-auto">
              Takes less than 2 minutes. No account required. All data is stored locally in your browser.
            </p>
            <Link
              href="/onboarding"
              className="inline-flex bg-white hover:bg-gray-100 text-[#08080F] font-bold px-8 py-4 rounded-xl transition-transform hover:scale-105 active:scale-95"
            >
              Start Free Assessment
            </Link>
          </div>
        </section>
        
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[#1A1A2E] py-8 text-center text-sm text-[#60607A]">
        <p>© {new Date().getFullYear()} SkillMap AI. Built for the Hackathon.</p>
      </footer>
    </div>
  );
}