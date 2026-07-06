export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  highlights: string[];
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  details?: string;
};

export type ResumeData = {
  name: string;
  title: string;
  location: string;
  email: string;
  phone?: string;
  links: { label: string; href: string }[];
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
};

export const resume: ResumeData = {
  name: "Matt Ortiz",
  title: "Software Engineer",
  location: "United States",
  email: "mrortiz21@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/mrortiz21-bot" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
  summary:
    "Software engineer focused on building reliable, user-centered products. I enjoy turning complex problems into clear, maintainable solutions and collaborating across design, product, and engineering.",
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "REST APIs",
    "Git",
    "CI/CD",
    "Cloud (Vercel, AWS)",
    "System Design",
  ],
  experience: [
    {
      company: "Your Company",
      role: "Software Engineer",
      period: "2022 — Present",
      location: "Remote",
      highlights: [
        "Shipped features used by thousands of users with measurable impact on engagement.",
        "Improved application performance and reliability through targeted refactors and monitoring.",
        "Partnered with cross-functional teams to deliver projects on schedule.",
      ],
    },
    {
      company: "Previous Company",
      role: "Junior Developer",
      period: "2020 — 2022",
      location: "On-site",
      highlights: [
        "Built and maintained customer-facing web applications.",
        "Contributed to code reviews, testing practices, and documentation.",
        "Supported production incidents and root-cause analysis.",
      ],
    },
  ],
  education: [
    {
      school: "Your University",
      degree: "B.S. Computer Science",
      period: "2016 — 2020",
      details: "Relevant coursework: algorithms, databases, software engineering.",
    },
  ],
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
