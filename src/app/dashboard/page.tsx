"use client";

import { useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSkillMapStore } from "@/store/useSkillMapStore";
import { ScoreReveal } from "@/components/dashboard/ScoreReveal";
import { CareerSnapshot } from "@/components/dashboard/CareerSnapshot";
import { DualRadarChart } from "@/components/dashboard/DualRadarChart";
import { SkillGapCards } from "@/components/dashboard/SkillGapCards";
import { StrongestSkills } from "@/components/dashboard/StrongestSkills";
import { calculateScore, buildRadarData, getSkillGaps } from "@/lib/scoreCalc";
import { generateRoadmap } from "@/lib/generateRoadmap";
import { generateProjects } from "@/lib/generateProjects";
import { REQUIREMENTS, RADAR_LABELS } from "@/data/skillData";

export default function DashboardPage() {
  const router = useRouter();
  const { profile, completedTasks, toggleTaskCompletion } = useSkillMapStore();

  useEffect(() => {
    if (!profile) {
      router.push("/onboarding");
    }
  }, [profile, router]);

  const radarData = useMemo(() => profile ? buildRadarData(profile) : [], [profile]);
  const skillGaps = useMemo(() => profile ? getSkillGaps(profile) : [], [profile]);
  const computedScore = useMemo(() => profile ? calculateScore(profile) : null, [profile]);
  const roadmap = useMemo(() => profile ? generateRoadmap(profile, skillGaps) : [], [profile, skillGaps]);
  const projects = useMemo(() => profile && computedScore ? generateProjects(profile, skillGaps, computedScore) : [], [profile, skillGaps, computedScore]);

  // Phase 3: derive score breakdown — which skills helped/hurt the score
  const scoreBreakdown = useMemo(() => {
    if (!profile || !computedScore) return undefined;
    const requirements = REQUIREMENTS[profile.role]?.[profile.companyTier];
    if (!requirements || requirements.length === 0) return undefined;

    const totalWeight = requirements.reduce((sum, r) => sum + r.weight, 0);
    if (totalWeight === 0) return undefined;

    const items = requirements.map((req) => {
      const userSkill = profile.skills.find((s) => s.id === req.skillId);
      const userScore = userSkill?.levelScore ?? 0;
      const normalized = Math.min(userScore / req.requiredScore, 1);
      const earned = Math.round((normalized * req.weight / totalWeight) * 100);
      const max = Math.round((req.weight / totalWeight) * 100);
      const name = userSkill?.name ?? RADAR_LABELS[req.skillId] ?? req.skillId;
      return { name, earned, max, normalized };
    });

    const positives = items
      .filter((i) => i.normalized >= 1)
      .sort((a, b) => b.earned - a.earned)
      .slice(0, 3)
      .map((i) => ({ name: i.name, points: i.earned }));

    const negatives = items
      .filter((i) => i.normalized < 1 && i.max > i.earned)
      .sort((a, b) => (b.max - b.earned) - (a.max - a.earned))
      .slice(0, 3)
      .map((i) => ({ name: i.name, points: -(i.max - i.earned) }));

    return { positives, negatives };
  }, [profile, computedScore]);

  if (!profile || !computedScore) {
    return (
      <main className="min-h-screen bg-[#08080F] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 sm:px-8 py-12 sm:py-16 max-w-6xl mx-auto pb-20">

      {/* ── Greeting ─────────────────────────────────── */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-violet-400 bg-violet-500/10 px-3 py-1 rounded-full">
            Dashboard
          </span>
          <button 
            onClick={() => router.push("/onboarding")}
            className="text-[10px] font-semibold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full hover:bg-cyan-500/20 transition-colors"
          >
            Retake Assessment ↺
          </button>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
          <span className="text-[#F0F0FF]">Hey </span>
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            {profile.name}
          </span>
          <span className="text-[#F0F0FF]"> 👋</span>
        </h1>
        <p className="text-[#A0A0C0] text-base sm:text-lg leading-relaxed">
          Here&apos;s your career readiness snapshot for{" "}
          <span className="text-violet-400 font-medium capitalize">
            {profile.role.replace("_", " ")}
          </span>{" "}
          roles at{" "}
          <span className="text-cyan-400 font-medium capitalize">
            {profile.companyTier}
          </span>{" "}
          companies.
        </p>
      </div>

      {/* ── Score + Snapshot ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ScoreReveal
          score={computedScore.overall}
          label={computedScore.label}
          sublabel={computedScore.sublabel}
          percentileText={computedScore.percentileText}
          scoreBreakdown={scoreBreakdown}
        />
        <CareerSnapshot score={computedScore} />
      </div>

      {/* ── Radar + Gaps ────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <DualRadarChart data={radarData} />
        <SkillGapCards gaps={skillGaps} />
      </div>

      {/* ── Strongest Skills ──────────────────────── */}
      <div className="mb-8">
        <StrongestSkills profile={profile} />
      </div>

      {/* ── Roadmap Preview ──────────────────────────── */}
      <div className="glass-card p-6 sm:p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <p className="section-label mb-0">
            🗺️ Your Roadmap
          </p>
          <button
            onClick={() => window.print()}
            className="text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            Export PDF
          </button>
        </div>
        <div className="space-y-5">
          {roadmap.map((week) => (
            <div
              key={week.week}
              className="group relative border-l-2 border-violet-600/30 pl-5 py-1 transition-all duration-200 hover:border-violet-500/60"
            >
              {/* Week badge */}
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-[#0F0F1A] border-2 border-violet-600/40 group-hover:border-violet-500 transition-colors flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-violet-500/60 group-hover:bg-violet-400 transition-colors" />
              </div>

              <p className="text-sm font-semibold text-[#F0F0FF] mb-1.5">
                <span className="text-violet-400/70 font-normal mr-1">Week {week.week}:</span>{" "}
                {week.title}
              </p>
              <ul className="text-xs text-[#A0A0C0] space-y-1">
                {week.tasks.map((task, i) => {
                  const taskId = `week${week.week}-task${i}`;
                  const isCompleted = completedTasks[taskId] || false;
                  return (
                    <li 
                      key={i} 
                      className="flex items-start gap-2 cursor-pointer group/task"
                      onClick={() => toggleTaskCompletion(taskId)}
                    >
                      <button className={`mt-0.5 shrink-0 w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-colors ${
                        isCompleted 
                          ? "bg-violet-500 border-violet-500 text-white" 
                          : "border-violet-500/50 group-hover/task:border-violet-400"
                      }`}>
                        {isCompleted && (
                          <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        )}
                      </button>
                      <span className={`transition-all ${isCompleted ? "line-through text-[#60607A]" : "group-hover/task:text-[#F0F0FF]"}`}>
                        {task}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Recommended Projects ─────────────────────── */}
      <div className="glass-card p-6 sm:p-8">
        <p className="section-label mb-6">
          🚀 Recommended Projects
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-[#08080F]/60 border border-[#1A1A2E] rounded-xl p-5 transition-all duration-200 hover:border-violet-500/20 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/5"
            >
              <h4 className="text-sm font-semibold text-[#F0F0FF] mb-1.5">{project.title}</h4>
              <p className="text-xs text-[#A0A0C0] mb-3 line-clamp-2 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-emerald-400 font-semibold">
                +{project.scoreImpact} pts impact
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
