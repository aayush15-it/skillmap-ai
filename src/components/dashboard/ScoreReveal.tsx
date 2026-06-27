"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface ScoreBreakdownItem {
  name: string;
  points: number; // positive = earned pts, negative = lost pts (pass as negative number)
}

interface ScoreRevealProps {
  score: number;
  label: string;
  sublabel: string;
  percentileText: string;
  scoreBreakdown?: {
    positives: ScoreBreakdownItem[];
    negatives: ScoreBreakdownItem[];
  };
}

const TIER_THRESHOLDS = [
  { label: "Service",  min: 40 },
  { label: "Startup",  min: 55 },
  { label: "Product",  min: 70 },
  { label: "FAANG",    min: 85 },
];

export function ScoreReveal({ score, label, sublabel, percentileText, scoreBreakdown }: ScoreRevealProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const duration = 1400;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * score));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    const timeout = setTimeout(() => {
      rafRef.current = requestAnimationFrame(animate);
    }, 400);

    return () => {
      clearTimeout(timeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [score]);

  const glowColor =
    score >= 80 ? "rgba(16,185,129,0.4)" :
    score >= 60 ? "rgba(124,58,237,0.4)" :
    "rgba(245,158,11,0.4)";

  const numberColor =
    score >= 80 ? "text-emerald-400" :
    score >= 60 ? "text-violet-400" :
    "text-amber-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3, ease: "easeOut" }}
      className="glass-card p-6 sm:p-8"
    >
      <p className="section-label mb-5">
        Career Readiness
      </p>

      {/* Hero Score with glow */}
      <div className="relative flex items-baseline gap-2 mb-6">
        <div className="score-glow">
          <div
            className={`text-[72px] sm:text-[96px] font-extrabold leading-none tracking-tight ${numberColor}`}
            style={{ textShadow: `0 0 80px ${glowColor}, 0 0 40px ${glowColor}` }}
          >
            {displayScore}
          </div>
        </div>
        <span className="text-2xl sm:text-3xl font-semibold text-[#60607A] self-end mb-2">
          /100
        </span>
      </div>

      {/* Progress Bar with shimmer */}
      <div className="h-3 bg-[#16162A] rounded-full overflow-hidden mb-6 bar-shimmer">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-700 via-violet-500 to-violet-400"
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
        />
      </div>

      {/* Label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.3 }}
        className="text-base sm:text-lg font-semibold text-[#F0F0FF] mb-2"
      >
        {label}
      </motion.p>

      {/* Percentile */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.3 }}
        className="text-sm text-[#A0A0C0] leading-relaxed"
      >
        {percentileText}
      </motion.p>

      {/* Sublabel */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.3 }}
        className="text-sm text-[#A0A0C0] mt-1.5 leading-relaxed"
      >
        {sublabel}
      </motion.p>

      {/* ── Why this score? (collapsible) ───────────── */}
      {scoreBreakdown && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.0, duration: 0.3 }}
          className="mt-5 pt-4 border-t border-[#1A1A2E]"
        >
          <button
            onClick={() => setShowBreakdown((v) => !v)}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#60607A] hover:text-violet-400 transition-colors group"
          >
            <span>Why this score?</span>
            <span className={`transition-transform duration-200 ${showBreakdown ? "rotate-180" : ""}`}>▾</span>
          </button>

          {showBreakdown && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5"
            >
              {/* Positive contributors */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/70 mb-2">Strengths</p>
                {scoreBreakdown.positives.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-[#A0A0C0] truncate mr-2">{item.name}</span>
                    <span className="text-emerald-400 font-semibold tabular-nums shrink-0">+{item.points} pts</span>
                  </div>
                ))}
              </div>
              {/* Negative contributors */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-red-400/70 mb-2">Gaps Costing You</p>
                {scoreBreakdown.negatives.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-[#A0A0C0] truncate mr-2">{item.name}</span>
                    <span className="text-red-400 font-semibold tabular-nums shrink-0">{item.points} pts</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* ── Hiring Readiness ─────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.3 }}
        className="mt-5 pt-4 border-t border-[#1A1A2E]"
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#60607A] mb-3">Hiring Readiness</p>
        <div className="grid grid-cols-2 gap-2">
          {TIER_THRESHOLDS.map((tier) => {
            const ready = score >= tier.min;
            return (
              <div
                key={tier.label}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                  ready
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : "bg-[#0F0F1A] border-[#1A1A2E] text-[#40405A]"
                }`}
              >
                <span className="text-base leading-none">{ready ? "✅" : "○"}</span>
                <span>{tier.label}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}