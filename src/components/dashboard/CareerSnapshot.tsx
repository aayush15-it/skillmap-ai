"use client";

import { motion } from "framer-motion";
import type { CareerScore } from "@/types";

interface CareerSnapshotProps {
  score: CareerScore;
}

const CATEGORY_LABELS: Record<string, string> = {
  foundations: "Foundations",
  frameworks: "Frameworks",
  tools: "Tools & DevOps",
  softSkills: "Soft Skills",
};

export function CareerSnapshot({ score }: CareerSnapshotProps) {
  const categories = Object.entries(score.categoryScores);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.5, ease: "easeOut" }}
      className="glass-card p-6 sm:p-8"
    >
      <p className="section-label mb-6">
        📊 Category Breakdown
      </p>

      <div className="space-y-5">
        {categories.map(([key, value], i) => {
          const barGradient =
            value >= 80
              ? "linear-gradient(to right, #10B981, #34D399)"
              : value >= 60
              ? "linear-gradient(to right, #7C3AED, #A78BFA)"
              : "linear-gradient(to right, #F59E0B, #FBBF24)";

          const dotColor =
            value >= 80 ? "bg-emerald-400" :
            value >= 60 ? "bg-violet-400" :
            "bg-amber-400";

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: 0.6 + i * 0.08 }}
            >
              <div className="flex justify-between items-center text-sm mb-2">
                <span className="flex items-center gap-2 text-[#A0A0C0]">
                  <span className={`w-2 h-2 rounded-full ${dotColor} shrink-0`} />
                  {CATEGORY_LABELS[key] ?? key}
                </span>
                <span className="text-[#F0F0FF] font-semibold tabular-nums">{value}%</span>
              </div>
              <div className="h-2.5 bg-[#16162A] rounded-full overflow-hidden bar-shimmer">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: barGradient }}
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 0.8, delay: 0.7 + i * 0.08, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
