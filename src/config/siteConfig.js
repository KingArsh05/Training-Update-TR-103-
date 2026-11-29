/**
 * Centralized site configuration for arsh.dev
 * Single source of truth for branding, metadata, internship dates, and verified social links.
 */
export const siteConfig = {
  name: "Arshdeep Anand",
  role: "Software Developer & Full-Stack Engineer",
  brand: "arsh.dev",
  logo: "/webiste-logo.png",
  college: "Guru Nanak Dev Engineering College, Ludhiana",
  degree: "B.Tech Computer Science and Engineering",
  urn: "2302481",

  internship: {
    company: "StayChat AI",
    role: "Software Developer Intern",
    startDate: "2026-06-25",
    endDate: "2026-07-25",
    duration: "25 June — 25 July 2026",
    period: "Summer 2026",
    daysCount: 31,
  },

  social: {
    github: "https://github.com/KingArsh05",
    githubHandle: "@KingArsh05",
    linkedin: "https://www.linkedin.com/in/arshdeep-anand-600865288/",
    linkedinName: "Arshdeep Anand",
    email: "arshanand0527@gmail.com",
  },

  navigation: [
    { label: "Home", to: "/", end: true },
    { label: "Journal", to: "/diary", matchPrefix: true },
    { label: "Journey", to: "/journey" },
    { label: "Work", to: "/contributions" },
    { label: "About", to: "/about" },
  ],
};
