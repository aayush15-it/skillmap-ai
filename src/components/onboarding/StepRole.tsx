"use client";

import { motion } from "framer-motion";
import type { UserProfile } from "@/types";

interface StepRoleProps {
  data: Partial<UserProfile>;
  updateData: (updates: Partial<UserProfile>) => void;
  onNext: () => void;
  onBack: () => void;
}

const ROLES = [
  { id: "frontend", label: "Frontend Developer", icon: "🎨", desc: "React, UI/UX, Web Performance" },
  { id: "backend", label: "Backend Developer", icon: "⚙️", desc: "Node.js, APIs, Databases" },
  { id: "fullstack", label: "Fullstack Developer", icon: "🌐", desc: "End-to-end Web Development" },
  { id: "data_analyst", label: "Data Analyst", icon: "📊", desc: "SQL, Python, Data Viz" },
  { id: "ml_engineer", label: "ML Engineer", icon: "🧠", desc: "AI, Models, Data Science" },
  { id: "devops", label: "DevOps Engineer", icon: "☁️", desc: "Cloud, CI/CD, Infrastructure" },
];

export function StepRole({ data, updateData, onNext, onBack }: StepRoleProps) {
  const isValid = !!data.role;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-[#F0F0FF] mb-2">Choose your path</h2>
        <p className="text-[#A0A0C0]">Select the primary role you want to prepare for.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ROLES.map((role) => {
          const isSelected = data.role === role.id;
          return (
            <button
              key={role.id}
              onClick={() => updateData({ role: role.id })}
              className={`p-4 rounded-xl text-left transition-all flex items-start gap-4 ${
                isSelected
                  ? "bg-violet-500/10 border-violet-500/50 ring-1 ring-violet-500/20"
                  : "bg-[#0F0F1A] border-[#1A1A2E] hover:border-[#60607A]"
              } border`}
            >
              <div className="text-2xl bg-[#1A1A2E] w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
                {role.icon}
              </div>
              <div>
                <div className={`font-semibold text-sm mb-1 ${isSelected ? "text-violet-400" : "text-[#F0F0FF]"}`}>
                  {role.label}
                </div>
                <div className="text-xs text-[#A0A0C0] line-clamp-1">{role.desc}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex gap-3 pt-6">
        <button
          onClick={onBack}
          className="px-6 py-3.5 rounded-xl font-semibold bg-[#0F0F1A] border border-[#1A1A2E] text-[#A0A0C0] hover:text-[#F0F0FF] hover:border-[#60607A] transition-all"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`flex-1 py-3.5 rounded-xl font-semibold transition-all ${
            isValid
              ? "bg-violet-600 text-white hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/20"
              : "bg-[#1A1A2E] text-[#60607A] cursor-not-allowed"
          }`}
        >
          Continue
        </button>
      </div>
    </motion.div>
  );
}
