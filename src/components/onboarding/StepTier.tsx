"use client";

import { motion } from "framer-motion";
import type { UserProfile, CompanyTier } from "@/types";

interface StepTierProps {
  data: Partial<UserProfile>;
  updateData: (updates: Partial<UserProfile>) => void;
  onNext: () => void;
  onBack: () => void;
}

const TIERS: { id: CompanyTier; label: string; desc: string; examples: string }[] = [
  { id: "service", label: "Service Based", desc: "Consulting & IT Services", examples: "TCS, Infosys, Wipro, Cognizant" },
  { id: "startup", label: "Startup", desc: "Fast-paced & High Ownership", examples: "Early-stage, YC, Funded Startups" },
  { id: "product", label: "Product Based", desc: "Core Engineering & Scale", examples: "Flipkart, Razorpay, Swiggy, Cred" },
  { id: "faang", label: "FAANG / Big Tech", desc: "Global Scale & Top Tier", examples: "Google, Amazon, Microsoft, Meta" },
];

export function StepTier({ data, updateData, onNext, onBack }: StepTierProps) {
  const isValid = !!data.companyTier;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-[#F0F0FF] mb-2">Target Companies</h2>
        <p className="text-[#A0A0C0]">What type of companies are you aiming for?</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {TIERS.map((tier) => {
          const isSelected = data.companyTier === tier.id;
          return (
            <button
              key={tier.id}
              onClick={() => updateData({ companyTier: tier.id })}
              className={`p-4 rounded-xl text-left transition-all ${
                isSelected
                  ? "bg-violet-500/10 border-violet-500/50 ring-1 ring-violet-500/20"
                  : "bg-[#0F0F1A] border-[#1A1A2E] hover:border-[#60607A]"
              } border`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className={`font-semibold ${isSelected ? "text-violet-400" : "text-[#F0F0FF]"}`}>
                  {tier.label}
                </span>
                <span className="text-xs font-medium text-[#60607A] bg-[#1A1A2E] px-2 py-0.5 rounded">
                  {tier.desc}
                </span>
              </div>
              <div className="text-sm text-[#A0A0C0]">
                e.g. {tier.examples}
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
