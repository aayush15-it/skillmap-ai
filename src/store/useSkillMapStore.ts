import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppState, UserProfile, CareerScore, RoadmapWeek, ProjectCard } from "@/types";

export const useSkillMapStore = create<AppState>()(
  persist(
    (set) => ({
      profile: null,
      score: null,
      roadmap: [],
      projects: [],
      generatedAt: null,
      onboardingStep: 0,
      completedTasks: {},
      setProfile: (profile: UserProfile) => set({ profile }),
      setScore: (score: CareerScore) => set({ score }),
      setRoadmap: (roadmap: RoadmapWeek[]) => set({ roadmap }),
      setProjects: (projects: ProjectCard[]) => set({ projects }),
      setOnboardingStep: (step: number) => set({ onboardingStep: step }),
      setGeneratedAt: (date: string) => set({ generatedAt: date }),
      toggleTaskCompletion: (taskId: string) =>
        set((state) => ({
          completedTasks: {
            ...state.completedTasks,
            [taskId]: !state.completedTasks[taskId],
          },
        })),
      reset: () =>
        set({ profile: null, score: null, roadmap: [], projects: [], generatedAt: null, onboardingStep: 0, completedTasks: {} }),
    }),
    { name: "skillmap_user" }
  )
);