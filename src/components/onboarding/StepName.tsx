"use client";

import { motion } from "framer-motion";
import type { UserProfile } from "@/types";

interface StepNameProps {
  data: Partial<UserProfile>;
  updateData: (updates: Partial<UserProfile>) => void;
  onNext: () => void;
}

const ACADEMIC_YEARS = [
  { id: "1st", label: "1st Year" },
  { id: "2nd", label: "2nd Year" },
  { id: "3rd", label: "3rd Year" },
  { id: "final", label: "Final Year" },
  { id: "grad", label: "Graduate" },
];

export function StepName({ data, updateData, onNext }: StepNameProps) {
  const isValid = data.name?.trim().length && data.academicYear;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-[#F0F0FF] mb-2">Let&apos;s get to know you</h2>
        <p className="text-[#A0A0C0]">Enter your details to personalize your skill map.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#A0A0C0] mb-1.5">
            What is your name?
          </label>
          <input
            type="text"
            value={data.name || ""}
            onChange={(e) => updateData({ name: e.target.value })}
            placeholder="e.g. Arjun"
            className="w-full bg-[#0F0F1A] border border-[#1A1A2E] rounded-xl px-4 py-3 text-[#F0F0FF] placeholder:text-[#60607A] focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all"
            autoFocus
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#A0A0C0] mb-3 mt-6">
            What is your current academic year?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ACADEMIC_YEARS.map((year) => {
              const isSelected = data.academicYear === year.id;
              return (
                <button
                  key={year.id}
                  onClick={() => updateData({ academicYear: year.id })}
                  className={`py-2.5 px-4 rounded-xl text-sm font-medium transition-all ${
                    isSelected
                      ? "bg-violet-500/20 text-violet-400 border border-violet-500/50 ring-1 ring-violet-500/20"
                      : "bg-[#0F0F1A] text-[#A0A0C0] border border-[#1A1A2E] hover:border-[#60607A]"
                  }`}
                >
                  {year.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pt-6">
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`w-full py-3.5 rounded-xl font-semibold transition-all ${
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
