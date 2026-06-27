"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { UserProfile, UserSkill, SkillLevel } from "@/types";
import { SKILLS_BY_ROLE } from "@/data/skillData";

interface StepSkillsProps {
  data: Partial<UserProfile>;
  updateData: (updates: Partial<UserProfile>) => void;
  onNext: () => void;
  onBack: () => void;
}

const LEVELS: { id: SkillLevel; score: number; label: string; description: string }[] = [
  { id: "none",      score: 0, label: "None",      description: "I have never used this technology." },
  { id: "beginner",  score: 1, label: "Beginner",  description: "I can follow tutorials and build very basic examples." },
  { id: "familiar",  score: 2, label: "Familiar",  description: "I have built projects using this technology but still use references." },
  { id: "confident", score: 3, label: "Confident", description: "I can independently build projects and solve problems using this skill." },
];

const CATEGORY_MAP: Record<string, string> = {
  html_css: "Core Technologies", javascript: "Core Technologies", python_basics: "Core Technologies", scripting: "Core Technologies", python_ml: "Core Technologies",
  react: "Frameworks", node_express: "Frameworks", sklearn: "Frameworks", deep_learning: "Frameworks",
  databases: "Tools", sql: "Tools", git: "Tools", docker: "Tools", cicd: "Tools", kubernetes: "Tools", cloud_aws: "Tools", pandas_numpy: "Tools", data_viz: "Tools", bi_tools: "Tools", linux_bash: "Tools", monitoring: "Tools", testing: "Tools",
  dsa_basic: "Concepts", system_design: "Concepts", math_stats: "Concepts", ml_fundamentals: "Concepts", mlops_basics: "Concepts", statistics: "Concepts", api_rest: "Concepts", auth_security: "Concepts", networking: "Concepts", communication: "Concepts", cloud_basics: "Concepts"
};

export function StepSkills({ data, updateData, onNext, onBack }: StepSkillsProps) {
  const [localSkills, setLocalSkills] = useState<UserSkill[]>([]);

  useEffect(() => {
    if (data.role && data.skills?.length === 0) {
      // Initialize skills if empty
      const roleSkills = SKILLS_BY_ROLE[data.role] || [];
      const initSkills = roleSkills.map(s => ({ ...s }));
      setLocalSkills(initSkills);
      updateData({ skills: initSkills });
    } else if (data.skills) {
      setLocalSkills(data.skills);
    }
  }, [data.role, data.skills, updateData]);

  const handleSkillChange = (skillId: string, levelId: SkillLevel, score: number) => {
    const updated = localSkills.map(s => 
      s.id === skillId ? { ...s, level: levelId, levelScore: score } : s
    );
    setLocalSkills(updated);
    updateData({ skills: updated });
  };

  const isAllAnswered = localSkills.length > 0 && localSkills.every(s => s.level !== "none" || true); // We actually allow "none"

  // Group skills by category
  const groupedSkills = localSkills.reduce((acc, skill) => {
    const cat = CATEGORY_MAP[skill.id] || "Core Technologies";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {} as Record<string, UserSkill[]>);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-[#F0F0FF] mb-2">Self Assessment</h2>
        <p className="text-[#A0A0C0]">Be honest. This generates your personalized roadmap.</p>
      </div>

      <div className="space-y-8 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
        {Object.entries(groupedSkills).map(([category, skills]) => (
          <div key={category} className="space-y-4">
            <h3 className="text-sm font-bold text-violet-400 uppercase tracking-wider sticky top-0 bg-[#08080F] py-2 z-10">
              {category}
            </h3>
            {skills.map((skill) => {
              const selectedLevel = LEVELS.find((l) => l.id === skill.level);
              return (
                <div key={skill.id} className="bg-[#0F0F1A] border border-[#1A1A2E] rounded-xl p-4">
                  <div className="text-sm font-semibold text-[#F0F0FF] mb-3">{skill.name}</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2">
                    {LEVELS.map((lvl) => {
                      const isSelected = skill.level === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          onClick={() => handleSkillChange(skill.id, lvl.id, lvl.score)}
                          className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-all ${
                            isSelected
                              ? "bg-violet-500/20 text-violet-400 border border-violet-500/50"
                              : "bg-[#1A1A2E] text-[#60607A] border border-transparent hover:text-[#A0A0C0] hover:bg-[#1A1A2E]/80"
                          }`}
                        >
                          {lvl.label}
                        </button>
                      );
                    })}
                  </div>
                  {selectedLevel && (
                    <p className="text-[11px] text-[#60607A] leading-snug italic transition-all">
                      {selectedLevel.id === "none"
                        ? <span className="text-[#404060]">↑ Select your proficiency level</span>
                        : selectedLevel.description
                      }
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex gap-3 pt-4">
        <button
          onClick={onBack}
          className="px-6 py-3.5 rounded-xl font-semibold bg-[#0F0F1A] border border-[#1A1A2E] text-[#A0A0C0] hover:text-[#F0F0FF] hover:border-[#60607A] transition-all"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 py-3.5 rounded-xl font-semibold bg-violet-600 text-white hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/20 transition-all"
        >
          Generate Report
        </button>
      </div>
    </motion.div>
  );
}
