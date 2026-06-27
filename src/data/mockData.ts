import type { UserProfile, CareerScore, RoadmapWeek, ProjectCard } from "@/types";

export const mockFrontendUser: UserProfile = {
  name: "Arjun",
  role: "frontend",
  companyTier: "product",
  goal: "internship",
  academicYear: "3rd",
  timelineMonths: 6,
  skills: [
    { id: "html_css",      name: "HTML & CSS",           level: "confident", levelScore: 3 },
    { id: "javascript",    name: "JavaScript",            level: "familiar",  levelScore: 2 },
    { id: "react",         name: "React",                 level: "familiar",  levelScore: 2 },
    { id: "git",           name: "Git & Version Control", level: "familiar",  levelScore: 2 },
    { id: "dsa_basic",     name: "DSA & Problem Solving", level: "beginner",  levelScore: 1 },
    { id: "system_design", name: "System Design",         level: "none",      levelScore: 0 },
    { id: "api_rest",      name: "REST APIs",             level: "familiar",  levelScore: 2 },
    { id: "testing",       name: "Testing & CI/CD",       level: "none",      levelScore: 0 },
    { id: "projects",      name: "Portfolio Projects",    level: "beginner",  levelScore: 1 },
    { id: "communication", name: "Communication",         level: "familiar",  levelScore: 2 },
  ],
};

export const mockFrontendScore: CareerScore = {
  overall: 68,
  label: "Almost Internship-Ready",
  sublabel: "2 skills away from a competitive profile at Indian Product Companies.",
  percentileText: "You're ahead of 61% of 3rd-year students.",
  categoryScores: { foundations: 83, frameworks: 67, tools: 50, softSkills: 67 },
};

export const mockRoadmap: RoadmapWeek[] = [
  {
    week: 1,
    title: "JavaScript Deep Dive",
    tasks: [
      "Master async/await and Promises",
      "Practice 15 array method challenges",
      "Build one mini project: weather card using fetch API",
    ],
    resources: ["javascript.info/async", "leetcode.com — array problems (Easy)"],
    why: "JS is the single largest gap between your profile and Product Company expectations.",
  },
  {
    week: 2,
    title: "React Foundations",
    tasks: [
      "Build components and understand props flow",
      "Implement useState and useEffect in a live project",
      "Complete one full CRUD app with local state",
    ],
    resources: ["react.dev/learn", "Traversy Media React crash course"],
    why: "React is required at Confident level for every Product Company frontend role.",
  },
  {
    week: 3,
    title: "System Design Intro",
    tasks: [
      "Understand load balancers, CDNs, and caching",
      "Study URL shortener design end-to-end",
      "Watch 3 system design interview walkthroughs",
    ],
    resources: ["github.com/donnemartin/system-design-primer", "Gaurav Sen — YouTube"],
    why: "System Design is your #1 missing skill for Product Company interviews.",
  },
];

export const mockProjects: ProjectCard[] = [
  {
    title: "Task Manager App",
    description: "A full CRUD task management app with categories, filters, and drag-and-drop sorting. Built with React and localStorage.",
    skills: ["React", "JavaScript", "Git", "LocalStorage"],
    difficulty: "beginner",
    why: "Builds the React foundation every Product Company checks for in frontend candidates.",
    scoreImpact: 6,
  },
  {
    title: "Expense Tracker with Charts",
    description: "A personal finance tracker that connects to a mock API and displays spending trends using Chart.js.",
    skills: ["React", "REST APIs", "Chart.js", "JavaScript"],
    difficulty: "beginner",
    why: "Closes your API integration gap — the #1 technical weakness in your current profile.",
    scoreImpact: 8,
  },
  {
    title: "GitHub Profile Finder",
    description: "A React app that fetches and displays GitHub user data, repos, and contribution stats using the GitHub REST API.",
    skills: ["React", "REST APIs", "Git", "Error Handling"],
    difficulty: "intermediate",
    why: "Combines API integration with real error handling — shows professional-level React thinking.",
    scoreImpact: 10,
  },
];