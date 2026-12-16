export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "testing",
    title: "Testing",
    skills: [
      "Manual Testing",
      "Functional Testing",
      "API Testing",
      "UI/UX Testing",
      "Cross-Platform Testing",
    ],
  },
  {
    id: "automation",
    title: "Automation",
    skills: [
      "Selenium WebDriver (Advanced)",
      "Playwright",
      "Rest Assured",
      "Java (Basic and Java 8)",
      "Page Object Model",
    ],
  },
  {
    id: "ai-qa",
    title: "AI-Assisted Testing",
    skills: ["GitHub Copilot", "AI Test Case Generation", "Edge-Case Identification"],
  },
  {
    id: "cicd",
    title: "CI/CD & Build",
    skills: ["Jenkins CI/CD", "Maven"],
  },
  {
    id: "tools",
    title: "Tools",
    skills: ["JIRA (Defect Tracking)", "Postman", "Git"],
  },
  {
    id: "database",
    title: "Database",
    skills: ["MySQL (Basic queries for data validation)", "SQL"],
  },
  {
    id: "methodologies",
    title: "Methodologies",
    skills: ["SDLC", "STLC", "Agile", "Scrum", "Defect Life Cycle"],
  },
  {
    id: "platforms",
    title: "Platforms Tested",
    skills: ["Website", "Mobile Application (Android)"],
  },
  {
    id: "domains",
    title: "Domain Expertise",
    skills: [
      "Conference Management",
      "iGaming (Gaming)",
      "E-commerce",
      "Fintech",
    ],
  },
  {
    id: "os",
    title: "Operating Systems",
    skills: ["Windows", "Mac"],
  },
];
