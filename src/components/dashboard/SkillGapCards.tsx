"use client";

import { motion } from "framer-motion";
import type { SkillGap } from "@/types";

interface SkillGapCardsProps {
  gaps: SkillGap[];
}

const PRIORITY_STYLES: Record<string, { border: string; badge: string; emoji: string; actionLabel: string }> = {
  critical: {
    border: "border-red-500/30",
    badge: "bg-red-500/15 text-red-400",
    emoji: "🔥",
    actionLabel: "Fix Immediately",
  },
  high: {
    border: "border-amber-500/30",
    badge: "bg-amber-500/15 text-amber-400",
    emoji: "⚡",
    actionLabel: "Learn Next",
  },
  medium: {
    border: "border-violet-500/30",
    badge: "bg-violet-500/15 text-violet-400",
    emoji: "📚",
    actionLabel: "Nice to Have",
  },
  low: {
    border: "border-cyan-500/30",
    badge: "bg-cyan-500/15 text-cyan-400",
    emoji: "📌",
    actionLabel: "Optional",
  },
};

const LEVEL_LABELS = ["None", "Beginner", "Familiar", "Confident"];

export function SkillGapCards({ gaps }: SkillGapCardsProps) {
  // Show top 3 gaps only — keep dashboard clean and focused
  const topGaps = gaps.slice(0, 3);

  if (topGaps.length === 0) {
    return (
      <div className="glass-card p-6 sm:p-8">
        <p className="text-emerald-400 text-sm font-medium">
          🎉 No skill gaps — you meet all requirements!
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 sm:p-8">
      <p className="section-label mb-1">
        ⚡ Top Skill Gaps
      </p>
      <p className="text-xs text-[#60607A] mb-5">
        {gaps.length > 3
          ? `Showing top 3 of ${gaps.length} gaps — focus here first`
          : `${gaps.length} gap${gaps.length === 1 ? "" : "s"} to close`}
      </p>

      <div className="space-y-3">
        {topGaps.map((gap, i) => {
          const style = PRIORITY_STYLES[gap.priority] ?? PRIORITY_STYLES.medium;
          const isFirst = i === 0;

          return (
            <motion.div
              key={gap.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.06 }}
              className={`bg-[#08080F]/60 border ${style.border} rounded-xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                isFirst ? "hover:shadow-amber-500/5 ring-1 ring-amber-500/10" : "hover:shadow-violet-500/5"
              }`}
            >
              <div className="flex items-start justify-between mb-2.5">
                <h4 className="text-sm font-semibold text-[#F0F0FF]">{gap.name}</h4>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1 ${style.badge}`}
                >
                  <span>{style.emoji}</span>
                  <span>{style.actionLabel}</span>
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#A0A0C0] mb-3">
                <span>
                  You: <strong className="text-[#F0F0FF]">{LEVEL_LABELS[gap.current]}</strong>
                </span>
                <span className="text-[#60607A]">→</span>
                <span>
                  Need: <strong className="text-violet-400">{LEVEL_LABELS[gap.required]}</strong>
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-2 bg-[#16162A] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-500"
                  style={{ width: `${(gap.current / gap.required) * 100}%` }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
