import type { UserProfile, CareerScore, RadarDataPoint, SkillGap, RoleRequirement } from "@/types";
import { REQUIREMENTS, RADAR_LABELS, getPercentile } from "@/data/skillData";

/**
 * Calculate the career readiness score for a user profile.
 * Uses weighted scoring against role + company-tier requirements.
 */
export function calculateScore(profile: UserProfile): CareerScore {
  const requirements: RoleRequirement[] | undefined =
    REQUIREMENTS[profile.role]?.[profile.companyTier];

  if (!requirements || requirements.length === 0) {
    return {
      overall: 0,
      label: "No Data",
      sublabel: "We don't have requirements for this role/tier yet.",
      percentileText: "",
      categoryScores: {},
    };
  }

  let totalWeightedScore = 0;
  let totalWeight = 0;

  for (const req of requirements) {
    const userSkill = profile.skills.find((s) => s.id === req.skillId);
    const userScore = userSkill?.levelScore ?? 0;
    const normalized = Math.min(userScore / req.requiredScore, 1);
    totalWeightedScore += normalized * req.weight;
    totalWeight += req.weight;
  }

  const overall = totalWeight > 0 ? Math.round((totalWeightedScore / totalWeight) * 100) : 0;
  const percentile = getPercentile(overall, profile.academicYear);

  const label = getLabel(overall);
  const sublabel = getSublabel(overall, profile.companyTier);
  const percentileText = `You're ahead of ${percentile}% of ${profile.academicYear}-year students.`;

  // Category scores (simple grouping)
  const categoryScores: Record<string, number> = {};
  const categories: Record<string, string[]> = {
    foundations: ["html_css", "javascript", "python_basics", "sql", "linux_bash"],
    frameworks: ["react", "node_express", "sklearn", "docker", "kubernetes"],
    tools: ["git", "testing", "bi_tools", "cicd", "monitoring", "mlops_basics"],
    softSkills: ["communication", "projects", "system_design"],
  };

  for (const [cat, skillIds] of Object.entries(categories)) {
    const matching = profile.skills.filter((s) => skillIds.includes(s.id));
    if (matching.length > 0) {
      const avg = matching.reduce((sum, s) => sum + (s.levelScore / 3) * 100, 0) / matching.length;
      categoryScores[cat] = Math.round(avg);
    }
  }

  return { overall, label, sublabel, percentileText, categoryScores };
}

/**
 * Build radar chart data comparing user skills vs requirements.
 */
export function buildRadarData(profile: UserProfile): RadarDataPoint[] {
  const requirements: RoleRequirement[] | undefined =
    REQUIREMENTS[profile.role]?.[profile.companyTier];

  if (!requirements) return [];

  return requirements.map((req) => {
    const userSkill = profile.skills.find((s) => s.id === req.skillId);
    return {
      skill: RADAR_LABELS[req.skillId] ?? req.skillId,
      you: userSkill?.levelScore ?? 0,
      required: req.requiredScore,
    };
  });
}

/**
 * Identify skill gaps sorted by priority.
 */
export function getSkillGaps(profile: UserProfile): SkillGap[] {
  const requirements: RoleRequirement[] | undefined =
    REQUIREMENTS[profile.role]?.[profile.companyTier];

  if (!requirements) return [];

  const gaps: SkillGap[] = [];

  for (const req of requirements) {
    const userSkill = profile.skills.find((s) => s.id === req.skillId);
    const current = userSkill?.levelScore ?? 0;
    const gap = req.requiredScore - current;

    if (gap > 0) {
      gaps.push({
        id: req.skillId,
        name: userSkill?.name ?? req.skillId,
        current,
        required: req.requiredScore,
        gap,
        weight: req.weight,
        priority: gap >= 2 ? "critical" : gap >= 1 && req.weight >= 12 ? "high" : gap >= 1 ? "medium" : "low",
      });
    }
  }

  return gaps.sort((a, b) => b.gap * b.weight - a.gap * a.weight);
}

// ── Helpers ────────────────────────────────────────────

function getLabel(score: number): string {
  if (score >= 85) return "Interview-Ready";
  if (score >= 70) return "Almost There";
  if (score >= 55) return "Almost Internship-Ready";
  if (score >= 40) return "Building Foundations";
  return "Just Getting Started";
}

function getSublabel(score: number, tier: string): string {
  const tierLabel =
    tier === "faang" ? "FAANG" :
    tier === "product" ? "Product Companies" :
    tier === "startup" ? "Startups" :
    "Service Companies";

  if (score >= 85) return `Your profile is competitive for ${tierLabel}.`;
  if (score >= 70) return `A few focused weeks could make you ${tierLabel}-ready.`;
  if (score >= 55) return `2 skills away from a competitive profile at ${tierLabel}.`;
  return `Focus on the critical gaps below to accelerate toward ${tierLabel}.`;
}
