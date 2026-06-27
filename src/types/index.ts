// ── Skill & Profile Types ──────────────────────────────

export type SkillLevel = "none" | "beginner" | "familiar" | "confident";

export interface UserSkill {
  id: string;
  name: string;
  level: SkillLevel;
  levelScore: number; // 0 = none, 1 = beginner, 2 = familiar, 3 = confident
}

export type CompanyTier = "service" | "startup" | "product" | "faang";

export interface UserProfile {
  name: string;
  role: string;
  companyTier: CompanyTier;
  goal: string;
  academicYear: string;
  timelineMonths: number;
  skills: UserSkill[];
}

// ── Score Types ────────────────────────────────────────

export interface CareerScore {
  overall: number;
  label: string;
  sublabel: string;
  percentileText: string;
  categoryScores: Record<string, number>;
}

// ── Roadmap Types ──────────────────────────────────────

export interface RoadmapWeek {
  week: number;
  title: string;
  tasks: string[];
  resources: string[];
  why: string;
}

// ── Project Types ──────────────────────────────────────

export interface ProjectCard {
  title: string;
  description: string;
  skills: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  why: string;
  scoreImpact: number;
}

// ── Role Requirement Types ─────────────────────────────

export interface RoleRequirement {
  skillId: string;
  requiredScore: number;
  weight: number;
}

// ── Zustand Store Types ────────────────────────────────

export interface AppState {
  profile: UserProfile | null;
  score: CareerScore | null;
  roadmap: RoadmapWeek[];
  projects: ProjectCard[];
  generatedAt: string | null;
  onboardingStep: number;
  completedTasks: Record<string, boolean>;
  setProfile: (profile: UserProfile) => void;
  setScore: (score: CareerScore) => void;
  setRoadmap: (roadmap: RoadmapWeek[]) => void;
  setProjects: (projects: ProjectCard[]) => void;
  setOnboardingStep: (step: number) => void;
  setGeneratedAt: (date: string) => void;
  toggleTaskCompletion: (taskId: string) => void;
  reset: () => void;
}

// ── Radar Chart Types ──────────────────────────────────

export interface RadarDataPoint {
  skill: string;
  you: number;
  required: number;
}

export interface SkillGap {
  id: string;
  name: string;
  current: number;
  required: number;
  gap: number;
  weight: number;
  priority: "critical" | "high" | "medium" | "low";
}
