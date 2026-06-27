"use client";

import { motion } from "framer-motion";
import type { UserProfile } from "@/types";
import { REQUIREMENTS } from "@/data/skillData";

interface StrongestSkillsProps {
  profile: UserProfile;
}

export function StrongestSkills({ profile }: StrongestSkillsProps) {
  const requirements = REQUIREMENTS[profile.role]?.[profile.companyTier];

  if (!requirements || requirements.length === 0) return null;

  // Compute fulfillment ratio per skill: how fully the user meets the requirement
  const skillStrengths = requirements
    .map((req) => {
      const userSkill = profile.skills.find((s) => s.id === req.skillId);
      const userScore = userSkill?.levelScore ?? 0;
      const ratio = req.requiredScore > 0 ? userScore / req.requiredScore : 0;
      const name = userSkill?.name ?? req.skillId;
      return { id: req.skillId, name, ratio, weight: req.weight };
    })
    .filter((s) => s.ratio > 0) // exclude skills the user hasn't touched
    .sort((a, b) => b.ratio - a.ratio || b.weight - a.weight) // ratio desc, then weight as tiebreaker
    .slice(0, 3);

  if (skillStrengths.length === 0) {
    return (
      <div className="glass-card p-6 sm:p-8">
        <p className="section-label mb-4">💪 Your Strongest Skills</p>
        <p className="text-sm text-[#60607A]">
          Rate at least one skill above to see your strengths.
        </p>
      </div>
    );
  }

  const tierLabel =
    profile.companyTier === "faang" ? "FAANG" :
    profile.companyTier === "product" ? "Product" :
    profile.companyTier === "startup" ? "Startup" :
    "Service";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.45, ease: "easeOut" }}
      className="glass-card p-6 sm:p-8"
    >
      <p className="section-label mb-1">💪 Your Strongest Skills</p>
      <p className="text-xs text-[#60607A] mb-5">
        Skills where you meet or exceed {tierLabel} requirements
      </p>

      <div className="flex flex-wrap gap-3">
        {skillStrengths.map((skill, i) => {
          const pct = Math.min(Math.round(skill.ratio * 100), 100);
          const isFull = pct >= 100;
          return (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22, delay: 0.52 + i * 0.07 }}
              className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 border ${
                isFull
                  ? "bg-emerald-500/10 border-emerald-500/25"
                  : "bg-violet-500/10 border-violet-500/20"
              }`}
            >
              <span className="text-base leading-none">
                {isFull ? "✅" : "⭐"}
              </span>
              <span className="text-sm font-semibold text-[#F0F0FF]">
                {skill.name}
              </span>
              <span
                className={`text-xs font-semibold ml-1 ${
                  isFull ? "text-emerald-400" : "text-violet-400"
                }`}
              >
                {pct}%
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
