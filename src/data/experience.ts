export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Senior Test Engineer",
    company: "Iris Software · Fintech",
    period: "Jun 2026 – Oct 2026",
    summary:
      "QA across financial services workflows — functional, regression, integration, API and end-to-end testing to validate business requirements and release quality.",
    achievements: [
      "Worked on the financial services domain, performing functional, regression, integration, API and end-to-end testing to ensure application quality and business requirement validation.",
      "Analyzed business requirements and user stories, prepared test scenarios, test cases and test data, and executed manual testing for critical financial workflows.",
      "Participated in Agile / Scrum ceremonies including daily stand-ups, sprint planning, backlog refinement, sprint reviews, and retrospectives.",
      "Collaborated with developers, business analysts and cross-functional QA teams to clarify requirements, resolve testing challenges and support sprint deliverables and release quality.",
    ],
    stackGroups: [
      { label: "Testing", items: ["Manual", "Functional", "Regression", "API", "End-to-End"] },
      { label: "Methodology", items: ["Agile", "Scrum"] },
    ],
  },
  {
    role: "Senior Test Engineer — Conference Management Platform",
    company: "Gartner · Conference Domain",
    period: "Jun 2024 – Jun 2026",
    summary:
      "QA ownership and team lead for Gartner's Conference Management Platform — building Selenium + Rest Assured frameworks from scratch, maintaining Playwright suites, and mentoring juniors.",
    achievements: [
      "Worked on a Conference Management Platform performing Manual, Functional, Regression, Integration, API, UI and End-to-End Testing across web applications and REST APIs.",
      "Designed and developed automation frameworks from scratch using Selenium WebDriver, Core Java, TestNG, Maven and Rest Assured for UI and API automation.",
      "Developed and maintained Playwright automation scripts using JavaScript with 2 years of hands-on experience in UI automation, reusable components and end-to-end test scenarios.",
      "Leveraged GitHub Copilot for AI-assisted testing — test case generation, Playwright script development, edge-case identification and positive / negative scenario coverage; reviewed and validated AI-generated code before implementation.",
      "Integrated automated regression suites with Jenkins CI/CD pipelines and performed end-to-end testing of conference creation, session and speaker management, exhibitor management, 1:1 meeting scheduling, and attendee journeys.",
      "Led day-to-day QA activities — assigning user stories, coordinating testing tasks, reviewing automation code developed by junior team members, and mentoring QA engineers to maintain code quality and testing standards.",
      "Took ownership of sprint-level testing — test planning, effort estimation, defect triage, risk identification and release readiness — collaborating with developers, product owners and cross-functional teams to resolve challenges and ensure timely delivery.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Selenium", "Playwright", "TestNG"] },
      { label: "Languages", items: ["Core Java", "JavaScript"] },
      { label: "API", items: ["Rest Assured", "Postman"] },
      { label: "AI Tools", items: ["GitHub Copilot"] },
      { label: "CI/CD", items: ["Jenkins", "Maven"] },
      { label: "Tools", items: ["JIRA", "Git"] },
    ],
  },
  {
    role: "Test Engineer — iGaming Player Management System",
    company: "Ingenuity Gaming · Gaming Domain",
    period: "Oct 2022 – Jan 2024",
    summary:
      "Manual and automation QA for an iGaming Player Management System — functional, regression, smoke, sanity and end-to-end testing across critical business workflows.",
    achievements: [
      "Performed Manual and Automation Testing for an iGaming Player Management System covering functional, regression, smoke, sanity and end-to-end testing of key business workflows.",
      "Developed and maintained UI automation scripts using Selenium WebDriver, Core Java, TestNG and Maven to automate critical player management functionalities.",
      "Conducted API testing and backend data validation using Postman and SQL to ensure data accuracy, system integration and application reliability.",
      "Participated in Agile ceremonies — daily stand-ups, sprint planning, sprint reviews and retrospectives — and collaborated with developers, product owners and QA team members to ensure timely delivery.",
      "Actively contributed to test planning, test case preparation, defect reporting, defect tracking, regression execution and sprint-level quality activities.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Selenium", "TestNG"] },
      { label: "Languages", items: ["Core Java"] },
      { label: "API & DB", items: ["Postman", "SQL"] },
      { label: "CI/CD", items: ["Maven"] },
      { label: "Tools", items: ["JIRA"] },
    ],
  },
  {
    role: "Software Test Engineer — Unamattress E-commerce",
    company: "Accedian Technologies · E-commerce",
    period: "Jun 2019 – Sep 2022",
    summary:
      "End-to-end QA for the Unamattress E-commerce Application — validating shopping workflows with manual testing and Page Object Model Selenium automation.",
    achievements: [
      "Worked on the Unamattress E-commerce Application performing manual and automation testing to validate end-to-end shopping workflows and application functionality.",
      "Analyzed business requirements and prepared test scenarios, test cases and test data covering product listing, product details, cart management, checkout and order-related workflows.",
      "Performed Manual Testing including Functional, Regression, Smoke, Sanity, Integration and System Testing to ensure application quality and stability.",
      "Developed and maintained UI automation scripts using Selenium WebDriver, Core Java and TestNG implementing the Page Object Model (POM) framework.",
      "Identified and reported defects, performed retesting and regression testing, prepared test execution reports, and collaborated with cross-functional teams in an Agile / Scrum environment.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Selenium", "TestNG", "POM"] },
      { label: "Languages", items: ["Core Java"] },
      { label: "Methodology", items: ["Agile", "Scrum"] },
    ],
  },
];
