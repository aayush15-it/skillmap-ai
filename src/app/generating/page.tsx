"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useSkillMapStore } from "@/store/useSkillMapStore";

const MESSAGES = [
  "Analyzing skill profile...",
  "Matching industry benchmarks...",
  "Calculating readiness score...",
  "Detecting skill gaps...",
  "Generating personalized roadmap...",
  "Selecting recommended projects..."
];

export default function GeneratingPage() {
  const router = useRouter();
  const { profile } = useSkillMapStore();
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    // If somehow landed here without a profile, skip to dashboard (which will redirect to onboarding)
    if (!profile) {
      router.push("/dashboard");
      return;
    }

    // Total duration ~2.4 seconds (400ms per message for 6 messages)
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => {
        if (prev < MESSAGES.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 400);

    // Redirect after all messages are shown + a small pause
    const timeout = setTimeout(() => {
      router.push("/dashboard");
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [profile, router]);

  if (!profile) return null;

  return (
    <main className="min-h-screen bg-[#08080F] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center w-full max-w-md">
        
        {/* Animated spinner */}
        <div className="relative w-24 h-24 mb-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, ease: "linear", repeat: Infinity }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-500 border-r-cyan-400 opacity-80"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, ease: "linear", repeat: Infinity }}
            className="absolute inset-2 rounded-full border-2 border-transparent border-l-violet-400 border-b-cyan-500 opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400 animate-pulse shadow-lg shadow-violet-500/20" />
          </div>
        </div>

        {/* Dynamic Context Header */}
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-2">
            Preparing AI Map
          </p>
          <h2 className="text-2xl font-bold text-[#F0F0FF]">
            {profile.role.replace("_", " ")}
          </h2>
          <p className="text-[#A0A0C0] text-sm mt-1 capitalize">
            Target: {profile.companyTier} Companies
          </p>
        </div>

        {/* Message Carousel */}
        <div className="h-12 w-full flex items-center justify-center text-center relative overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentMessageIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute text-lg font-medium text-[#F0F0FF]"
            >
              <div className="flex items-center gap-3">
                <span className="text-violet-500 text-sm">✓</span>
                {MESSAGES[currentMessageIndex]}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-[#1A1A2E] rounded-full mt-10 overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.8, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
          />
        </div>

      </div>
    </main>
  );
}
