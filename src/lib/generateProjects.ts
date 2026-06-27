import type { UserProfile, SkillGap, CareerScore, ProjectCard } from "@/types";

const PROJECT_CATALOG: Record<string, ProjectCard[]> = {
  frontend: [
    {
      title: "Responsive Portfolio",
      description: "A mobile-first personal portfolio website with a contact form and project gallery.",
      skills: ["html_css", "javascript", "git"],
      difficulty: "beginner",
      why: "Builds a strong foundation in core web technologies while creating a showcase for future work.",
      scoreImpact: 10,
    },
    {
      title: "Weather Dashboard",
      description: "An interactive dashboard that fetches real-time weather data using a public API.",
      skills: ["javascript", "api_rest", "react"],
      difficulty: "beginner",
      why: "Introduces asynchronous JavaScript and API integrations, essential for any frontend app.",
      scoreImpact: 15,
    },
    {
      title: "E-Commerce Frontend",
      description: "A multi-page product storefront with cart management, filtering, and a mock checkout flow.",
      skills: ["react", "javascript", "html_css", "system_design"],
      difficulty: "intermediate",
      why: "Tests component architecture, state management, and complex UI interactions.",
      scoreImpact: 25,
    },
    {
      title: "Kanban Board",
      description: "A Trello-clone drag-and-drop task management tool with local storage persistence.",
      skills: ["react", "dsa_basic", "system_design"],
      difficulty: "intermediate",
      why: "Great practice for state management algorithms and interactive UIs.",
      scoreImpact: 20,
    },
    {
      title: "Admin Dashboard with Analytics",
      description: "A performance-optimized dashboard with complex charts, data tables, and dark mode.",
      skills: ["react", "testing", "system_design", "communication"],
      difficulty: "advanced",
      why: "Simulates a real-world enterprise product, highly valued by product and FAANG companies.",
      scoreImpact: 35,
    },
  ],
  backend: [
    {
      title: "URL Shortener API",
      description: "A simple REST API to shorten URLs and track basic click statistics.",
      skills: ["node_express", "api_rest", "git"],
      difficulty: "beginner",
      why: "A classic starter project that teaches routing, simple storage, and REST principles.",
      scoreImpact: 10,
    },
    {
      title: "Task Manager API",
      description: "A CRUD API with user authentication and task filtering capabilities.",
      skills: ["node_express", "databases", "api_rest"],
      difficulty: "beginner",
      why: "Covers the standard backend requirements: CRUD operations and persistent storage.",
      scoreImpact: 15,
    },
    {
      title: "Blog Backend with Auth",
      description: "A complete backend with JWT authentication, role-based access, and relational database schema.",
      skills: ["auth_security", "databases", "node_express", "api_rest"],
      difficulty: "intermediate",
      why: "Teaches crucial security concepts and complex database relationships.",
      scoreImpact: 25,
    },
    {
      title: "Real-time Chat Server",
      description: "A WebSocket-based server supporting real-time messaging and chat rooms.",
      skills: ["node_express", "system_design", "dsa_basic"],
      difficulty: "intermediate",
      why: "Moves beyond simple REST APIs into persistent connections and event-driven architecture.",
      scoreImpact: 25,
    },
    {
      title: "Microservices E-Commerce",
      description: "A distributed system separating user auth, product inventory, and order processing.",
      skills: ["system_design", "cloud_basics", "testing", "auth_security"],
      difficulty: "advanced",
      why: "Demonstrates understanding of scalable architecture required by top-tier product companies.",
      scoreImpact: 40,
    },
  ],
  fullstack: [
    {
      title: "Job Portal",
      description: "A simple job board where users can post jobs and applicants can browse them.",
      skills: ["html_css", "node_express", "databases"],
      difficulty: "beginner",
      why: "A full end-to-end slice covering frontend, backend API, and database.",
      scoreImpact: 15,
    },
    {
      title: "Learning Platform",
      description: "A course platform with video uploads, progress tracking, and user profiles.",
      skills: ["react", "node_express", "api_rest", "databases"],
      difficulty: "intermediate",
      why: "Combines complex frontend state with secure backend asset management.",
      scoreImpact: 30,
    },
    {
      title: "SaaS Dashboard",
      description: "A multi-tenant SaaS application with subscription billing mock, auth, and analytics.",
      skills: ["system_design", "react", "node_express", "databases"],
      difficulty: "advanced",
      why: "Shows the ability to build and architect a complete commercial product.",
      scoreImpact: 45,
    },
  ],
  ml_engineer: [
    {
      title: "House Price Predictor",
      description: "A regression model predicting housing prices using standard datasets.",
      skills: ["python_ml", "pandas_numpy", "ml_fundamentals"],
      difficulty: "beginner",
      why: "The foundational project for understanding data preprocessing and basic modeling.",
      scoreImpact: 15,
    },
    {
      title: "Resume Screening Model",
      description: "An NLP pipeline that classifies and scores resumes against job descriptions.",
      skills: ["sklearn", "ml_fundamentals", "math_stats"],
      difficulty: "intermediate",
      why: "Introduces text processing and practical classification challenges.",
      scoreImpact: 25,
    },
    {
      title: "Recommendation System",
      description: "A collaborative filtering engine for movie or product recommendations deployed as an API.",
      skills: ["deep_learning", "mlops_basics", "sql"],
      difficulty: "advanced",
      why: "Combines advanced ML algorithms with practical engineering deployment.",
      scoreImpact: 40,
    },
  ],
  data_analyst: [
    {
      title: "Sales Data EDA",
      description: "An exploratory data analysis notebook cleaning and visualizing a sales dataset.",
      skills: ["python_basics", "pandas_numpy", "data_viz"],
      difficulty: "beginner",
      why: "Proves you can clean messy data and extract basic insights.",
      scoreImpact: 15,
    },
    {
      title: "Customer Churn Analysis",
      description: "A statistical analysis of customer retention, identifying key churn factors.",
      skills: ["sql", "statistics", "communication"],
      difficulty: "intermediate",
      why: "Shows business acumen and ability to answer real-world product questions.",
      scoreImpact: 25,
    },
    {
      title: "Financial Analytics Dashboard",
      description: "An automated BI dashboard aggregating multiple data sources for live reporting.",
      skills: ["bi_tools", "sql", "data_viz", "communication"],
      difficulty: "advanced",
      why: "Demonstrates ability to build production-grade reporting tools for stakeholders.",
      scoreImpact: 35,
    },
  ],
  devops: [
    {
      title: "Dockerized Web App",
      description: "Containerize a simple multi-tier application using Docker Compose.",
      skills: ["docker", "linux_bash", "git"],
      difficulty: "beginner",
      why: "The fundamental first step into infrastructure as code.",
      scoreImpact: 15,
    },
    {
      title: "CI/CD Pipeline Project",
      description: "Automate testing and deployment of a web application using GitHub Actions.",
      skills: ["cicd", "scripting", "linux_bash"],
      difficulty: "intermediate",
      why: "Proves you can automate engineering workflows and assure quality.",
      scoreImpact: 25,
    },
    {
      title: "Kubernetes Cluster Deployment",
      description: "Deploy a microservices architecture on a managed Kubernetes cluster with monitoring.",
      skills: ["kubernetes", "cloud_aws", "monitoring", "networking"],
      difficulty: "advanced",
      why: "Shows mastery of enterprise-grade cloud native infrastructure.",
      scoreImpact: 40,
    },
  ],
};

export function generateProjects(profile: UserProfile, skillGaps: SkillGap[], score: CareerScore): ProjectCard[] {
  // 1. Filter projects by the user's role
  // If role isn't explicitly found, fallback to 'fullstack' as a generic baseline
  let availableProjects = PROJECT_CATALOG[profile.role] || PROJECT_CATALOG.fullstack;

  // 2. Determine target difficulty based on readiness score
  // Beginner < 50, Intermediate 50-75, Advanced > 75
  let targetDifficulty: "beginner" | "intermediate" | "advanced";
  if (score.overall < 50) {
    targetDifficulty = "beginner";
  } else if (score.overall <= 75) {
    targetDifficulty = "intermediate";
  } else {
    targetDifficulty = "advanced";
  }

  // 3. Filter projects matching the target difficulty
  // If the user's target tier is FAANG or Product, we might want to push them slightly harder, 
  // but we stick to the score rule directly for now.
  let difficultyFiltered = availableProjects.filter(p => p.difficulty === targetDifficulty);
  
  // Fallback if no exact match (e.g., small catalog)
  if (difficultyFiltered.length === 0) {
    difficultyFiltered = availableProjects;
  }

  // 4. Score and sort projects based on how many skill gaps they address
  // A project is better if it uses skills where the user has high priority gaps
  const gapWeights: Record<string, number> = {};
  skillGaps.forEach(gap => {
    // Give weight based on priority
    let priorityWeight = 1;
    if (gap.priority === "critical") priorityWeight = 10;
    if (gap.priority === "high") priorityWeight = 5;
    if (gap.priority === "medium") priorityWeight = 2;
    gapWeights[gap.id] = gap.gap * gap.weight * priorityWeight; 
  });

  const scoredProjects = difficultyFiltered.map(project => {
    let relevanceScore = 0;
    project.skills.forEach(skillId => {
      if (gapWeights[skillId]) {
        relevanceScore += gapWeights[skillId];
      }
    });
    
    return { ...project, _relevance: relevanceScore };
  });

  // Sort by relevance (descending)
  scoredProjects.sort((a, b) => b._relevance - a._relevance);

  // Remove the temporary _relevance property and return top 3
  const topProjects = scoredProjects.slice(0, 3).map(p => {
    const { _relevance, ...cleanProject } = p;
    
    // Personalize the 'why' slightly if it strongly matches a critical gap
    const cleanProjectCopy = { ...cleanProject };
    if (_relevance > 0 && cleanProjectCopy.difficulty === targetDifficulty) {
       cleanProjectCopy.why = `Directly targets your skill gaps. ${cleanProjectCopy.why}`;
    }
    
    return cleanProjectCopy;
  });

  // If we don't have 3 projects of the exact difficulty, backfill from other difficulties
  if (topProjects.length < 3) {
    const existingTitles = new Set(topProjects.map(p => p.title));
    const allScored = availableProjects
      .filter(p => !existingTitles.has(p.title))
      .map(project => {
        let relevanceScore = 0;
        project.skills.forEach(skillId => {
          if (gapWeights[skillId]) relevanceScore += gapWeights[skillId];
        });
        return { ...project, _relevance: relevanceScore };
      })
      .sort((a, b) => b._relevance - a._relevance);

    for (const p of allScored) {
      if (topProjects.length >= 3) break;
      const { _relevance, ...cleanProject } = p;
      topProjects.push(cleanProject);
    }
  }

  return topProjects;
}
