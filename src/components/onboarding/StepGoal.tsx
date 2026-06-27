"use client";

import { motion } from "framer-motion";
import type { UserProfile } from "@/types";

interface StepGoalProps {
  data: Partial<UserProfile>;
  updateData: (updates: Partial<UserProfile>) => void;
  onNext: () => void;
  onBack: () => void;
}

const GOALS = [
  { id: "internship", label: "Internship" },
  { id: "product_job", label: "Product Company Job" },
  { id: "service_job", label: "Service Company Job" },
  { id: "freelancing", label: "Freelancing" },
  { id: "higher_studies", label: "Higher Studies" },
];

const TIMELINES = [
  { id: 3, label: "3 Months" },
  { id: 6, label: "6 Months" },
  { id: 12, label: "12 Months" },
];

export function StepGoal({ data, updateData, onNext, onBack }: StepGoalProps) {
  const isValid = !!data.goal && !!data.timelineMonths;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold text-[#F0F0FF] mb-2">Goals & Timeline</h2>
        <p className="text-[#A0A0C0]">What are you optimizing for?</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-[#A0A0C0] mb-3">
            Primary Goal
          </label>
          <div className="flex flex-wrap gap-3">
            {GOALS.map((goal) => {
              const isSelected = data.goal === goal.id;
              return (
                <button
                  key={goal.id}
                  onClick={() => updateData({ goal: goal.id })}
                  className={`py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-violet-500/20 text-violet-400 border border-violet-500/50 ring-1 ring-violet-500/20"
                      : "bg-[#0F0F1A] text-[#A0A0C0] border border-[#1A1A2E] hover:border-[#60607A]"
                  }`}
                >
                  {goal.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#A0A0C0] mb-3">
            Target Timeline
          </label>
          <div className="flex flex-wrap gap-3">
            {TIMELINES.map((time) => {
              const isSelected = data.timelineMonths === time.id;
              return (
                <button
                  key={time.id}
                  onClick={() => updateData({ timelineMonths: time.id })}
                  className={`py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-violet-500/20 text-violet-400 border border-violet-500/50 ring-1 ring-violet-500/20"
                      : "bg-[#0F0F1A] text-[#A0A0C0] border border-[#1A1A2E] hover:border-[#60607A]"
                  }`}
                >
                  {time.label}
                </button>
              );
            })}
          </div>
        </div>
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
