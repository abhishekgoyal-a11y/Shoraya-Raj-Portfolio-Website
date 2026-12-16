export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "gartner-conference",
    name: "Gartner — Conference Management Platform",
    description:
      "End-to-end attendee journey QA for Gartner's Conference Management Platform — conference and session management, speaker and exhibitor details, 1:1 meeting scheduling, and REST API / third-party integrations.",
    approach: [
      "Automation framework from scratch using Selenium WebDriver + Core Java + TestNG + Maven + Rest Assured",
      "Playwright automation suites (JavaScript) with reusable components and E2E scenarios",
      "GitHub Copilot for AI-assisted test case generation and script development",
      "Jenkins CI/CD integration for every regression run",
      "Team lead for sprint-level planning, defect triage and junior mentoring",
    ],
    impact:
      "Built the QA framework and process from scratch, mentored juniors, and owned release-readiness for the Conference program.",
    tech: ["Selenium", "Playwright", "Core Java", "JavaScript", "TestNG", "Rest Assured", "Jenkins", "GitHub Copilot"],
  },
  {
    id: "iris-fintech",
    name: "Iris Software — Fintech QA",
    description:
      "QA across financial services workflows — functional, regression, integration, API and end-to-end testing on critical fintech business flows.",
    approach: [
      "Business requirement and user story analysis with test scenario + test data design",
      "Manual testing of critical financial workflows",
      "Functional, regression, integration, API and E2E coverage",
      "Agile / Scrum participation — stand-ups, sprint planning, reviews, retrospectives",
    ],
    impact:
      "Validated business requirements and supported release quality across sprint deliverables.",
    tech: ["Manual Testing", "API Testing", "Agile", "Scrum"],
  },
  {
    id: "ingenuity-gaming",
    name: "Ingenuity Gaming — iGaming Player Management System",
    description:
      "Manual and automation QA for an iGaming Player Management System — functional, regression, smoke, sanity and E2E of player workflows, plus backend data validation.",
    approach: [
      "Selenium + Core Java + TestNG + Maven UI automation for player functionalities",
      "Postman API testing with SQL backend data validation",
      "Test planning, test case preparation, defect reporting and regression execution",
      "Agile ceremony participation across sprint cycles",
    ],
    impact:
      "Shipped reliable regression coverage for a live iGaming platform with API and DB validation.",
    tech: ["Selenium", "Core Java", "TestNG", "Maven", "Postman", "SQL"],
  },
  {
    id: "accedian-ecommerce",
    name: "Accedian Technologies — Unamattress E-commerce",
    description:
      "End-to-end E-commerce QA — product listing, product details, cart, checkout and order flows — with manual coverage and POM-based Selenium automation.",
    approach: [
      "Requirement analysis, test scenario / case / data preparation across shopping flows",
      "Manual testing — Functional, Regression, Smoke, Sanity, Integration, System",
      "Selenium + Core Java + TestNG automation with Page Object Model framework",
      "Defect reporting, retest and execution reports across Agile sprints",
    ],
    impact:
      "Ensured stability of end-to-end shopping workflows across the Unamattress E-commerce product.",
    tech: ["Selenium", "Core Java", "TestNG", "Page Object Model", "JIRA"],
  },
];
