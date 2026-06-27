"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSkillMapStore } from "@/store/useSkillMapStore";
import { StepProgress } from "@/components/onboarding/StepProgress";
import { StepName } from "@/components/onboarding/StepName";
import { StepRole } from "@/components/onboarding/StepRole";
import { StepTier } from "@/components/onboarding/StepTier";
import { StepGoal } from "@/components/onboarding/StepGoal";
import { StepSkills } from "@/components/onboarding/StepSkills";
import type { UserProfile } from "@/types";

const TOTAL_STEPS = 5;

export default function OnboardingPage() {
  const router = useRouter();
  const { onboardingStep, setOnboardingStep, setProfile, profile, setGeneratedAt } = useSkillMapStore();
  
  const [data, setData] = useState<Partial<UserProfile>>({
    name: profile?.name || "",
    academicYear: profile?.academicYear || "3rd",
    role: profile?.role || "",
    companyTier: profile?.companyTier || "product",
    goal: profile?.goal || "internship",
    timelineMonths: profile?.timelineMonths || 6,
    skills: profile?.skills || [],
  });

  const updateData = (updates: Partial<UserProfile>) => {
    const newData = { ...data, ...updates };
    setData(newData);
    // Persist to store immediately so data survives reloads
    setProfile(newData as UserProfile);
  };

  const handleNext = () => {
    if (onboardingStep < TOTAL_STEPS - 1) {
      setOnboardingStep(onboardingStep + 1);
    } else {
      // Final submit
      setGeneratedAt(new Date().toISOString());
      router.push("/generating");
    }
  };

  const handleBack = () => {
    if (onboardingStep > 0) {
      setOnboardingStep(onboardingStep - 1);
    }
  };

  // Hydration fix for zustand
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);
  if (!isMounted) return null;

  return (
    <main className="min-h-screen bg-[#08080F] flex items-center justify-center p-4">
      <div className="w-full max-w-xl glass-card p-6 sm:p-10 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-violet-500/10 blur-[100px] pointer-events-none" />
        
        <StepProgress currentStep={onboardingStep} totalSteps={TOTAL_STEPS} />

        <div className="relative z-10 min-h-[300px]">
          {onboardingStep === 0 && (
            <StepName data={data} updateData={updateData} onNext={handleNext} />
          )}
          {onboardingStep === 1 && (
            <StepRole data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />
          )}
          {onboardingStep === 2 && (
            <StepTier data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />
          )}
          {onboardingStep === 3 && (
            <StepGoal data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />
          )}
          {onboardingStep === 4 && (
            <StepSkills data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />
          )}
        </div>
      </div>
    </main>
  );
}
