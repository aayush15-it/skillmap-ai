import type { UserProfile, SkillGap, RoadmapWeek } from "@/types";

// Static mapping of skill IDs to learning modules
const SKILL_MODULES: Record<string, { title: string; tasks: string[]; resources: string[]; why: string }> = {
  html_css: {
    title: "Master HTML & CSS Foundations",
    tasks: ["Learn Semantic HTML", "Master Flexbox & Grid", "Build a responsive landing page"],
    resources: ["MDN Web Docs", "CSS Tricks"],
    why: "Every frontend application relies on a solid structural and visual foundation.",
  },
  javascript: {
    title: "JavaScript Core Concepts",
    tasks: ["Master Promises & Async/Await", "Understand Closures & Scope", "Practice DOM manipulation"],
    resources: ["JavaScript.info", "You Don't Know JS"],
    why: "JavaScript is the engine of the web. Deep knowledge is required for any complex UI.",
  },
  react: {
    title: "Advanced React Patterns",
    tasks: ["Understand Hooks deeply (useEffect, useMemo)", "Learn state management (Zustand/Redux)", "Build a dynamic CRUD app"],
    resources: ["React Official Docs", "Frontend Masters"],
    why: "React is the industry standard for UI development.",
  },
  node_express: {
    title: "Backend with Node & Express",
    tasks: ["Build RESTful APIs", "Implement authentication (JWT)", "Handle error & logging middlewares"],
    resources: ["Node.js Docs", "Express.js Guide"],
    why: "Robust backends are essential for data-driven applications.",
  },
  databases: {
    title: "Database Design & SQL/NoSQL",
    tasks: ["Write complex SQL joins", "Design a normalized database schema", "Connect an app to PostgreSQL/MongoDB"],
    resources: ["PostgreSQL Tutorial", "MongoDB Docs"],
    why: "Data persistence is the core of any product.",
  },
  python_basics: {
    title: "Python Fundamentals",
    tasks: ["Master data structures (Lists, Dicts, Sets)", "Understand OOP in Python", "Write automation scripts"],
    resources: ["Real Python", "Automate the Boring Stuff"],
    why: "Python is essential for data analysis and ML.",
  },
  sql: {
    title: "Advanced SQL & Analytics",
    tasks: ["Learn window functions", "Optimize slow queries", "Perform data aggregation"],
    resources: ["Mode SQL Tutorial", "LeetCode Database"],
    why: "SQL is the universal language for extracting insights from data.",
  },
  dsa_basic: {
    title: "Data Structures & Algorithms",
    tasks: ["Practice Arrays & Strings", "Understand Hash Maps", "Solve basic LeetCode Easy/Mediums"],
    resources: ["NeetCode", "Cracking the Coding Interview"],
    why: "DSA is a standard filter for top-tier and product companies.",
  },
  system_design: {
    title: "System Design Basics",
    tasks: ["Understand scalability (Vertical vs Horizontal)", "Learn caching & load balancing", "Design a URL shortener"],
    resources: ["ByteByteGo", "Grokking the System Design Interview"],
    why: "Crucial for mid-to-senior roles and large-scale applications.",
  },
  git: {
    title: "Version Control & Collaboration",
    tasks: ["Learn branching & merging", "Resolve merge conflicts", "Understand PR workflows"],
    resources: ["Pro Git Book", "Atlassian Git Tutorial"],
    why: "Essential for working in any engineering team.",
  },
  projects: {
    title: "Portfolio Building",
    tasks: ["Plan a full-stack project", "Implement core features", "Deploy to Vercel/Netlify"],
    resources: ["GitHub", "Vercel Docs"],
    why: "Projects demonstrate your practical ability to ship code.",
  },
  // Fallback for any other skill
  default: {
    title: "Focus on Core Weakness",
    tasks: ["Review fundamental concepts", "Complete hands-on tutorials", "Build a small proof-of-concept"],
    resources: ["Official Documentation", "YouTube Tutorials"],
    why: "Closing this gap is critical for your target role.",
  }
};

export function generateRoadmap(profile: UserProfile, skillGaps: SkillGap[]): RoadmapWeek[] {
  // If no gaps, return a generic "maintain" roadmap
  if (skillGaps.length === 0) {
    return [
      {
        week: 1,
        title: "Maintain & Polish",
        tasks: ["Review open source projects", "Refactor existing code", "Prepare for interviews"],
        resources: ["GitHub", "LeetCode"],
        why: "You have no major skill gaps! Time to polish and shine.",
      }
    ];
  }

  // Determine how many weeks we can allocate.
  // We'll give 1 week per gap for up to a max number of weeks based on timeline.
  // 3 months (~12 weeks), 6 months (~24 weeks), 12 months (~48 weeks).
  // But for the dashboard UI, we usually show a focused 3-6 week plan.
  const maxWeeksToShow = profile.timelineMonths === 3 ? 4 : profile.timelineMonths === 6 ? 6 : 8;

  // Filter out low priority gaps if we have enough critical/high ones
  const criticalGaps = skillGaps.filter(g => g.priority === "critical" || g.priority === "high");
  const targetGaps = criticalGaps.length > 0 ? criticalGaps : skillGaps;

  // Sort by gap severity (already sorted by getSkillGaps, but we ensure top priorities first)
  const topGaps = targetGaps.slice(0, maxWeeksToShow);

  const roadmap: RoadmapWeek[] = topGaps.map((gap, index) => {
    const moduleTemplate = SKILL_MODULES[gap.id] || SKILL_MODULES.default;
    
    // Adjust wording slightly based on goal
    let whyText = moduleTemplate.why;
    if (profile.goal === "internship") {
      whyText += " This is highly sought after for internships.";
    } else if (profile.goal === "product_job") {
      whyText += " Product companies expect a high standard in this area.";
    }

    return {
      week: index + 1,
      title: moduleTemplate.title,
      tasks: moduleTemplate.tasks,
      resources: moduleTemplate.resources,
      why: whyText,
    };
  });

  // Always end with a project/portfolio week if not already included
  if (!roadmap.some(r => r.title === SKILL_MODULES.projects.title) && roadmap.length < maxWeeksToShow) {
    roadmap.push({
      week: roadmap.length + 1,
      title: SKILL_MODULES.projects.title,
      tasks: SKILL_MODULES.projects.tasks,
      resources: SKILL_MODULES.projects.resources,
      why: "Real-world projects prove your skills to recruiters. " + SKILL_MODULES.projects.why,
    });
  }

  return roadmap;
}
