/**
 * Portfolio data — edit every section below with your own details.
 * All content on the site is driven from this single file.
 */

export const personal = {
  name: {
    display: "HARIPRAKASH A",
    short: "HPA",
  },
  primaryRole: "Full Stack & AI Engineer",
  roleVariants: [
    "Full Stack Developer",
    "Backend Developer",
    "AI Application Developer",
    "Frontend Developer",
  ],
  tagline:
    "Building production-minded full-stack products with practical AI capabilities.",
  bio: {
    short:
      "Full Stack Developer focused on building reliable web applications, scalable backend services, and AI-powered product experiences.",
    long:
      "I build end-to-end applications across frontend, backend, databases, and AI integrations. My recent work includes SkillForge AI, an AI-assisted technical assessment platform, and PetShop 2.0, a multi-vendor pet commerce platform. I care about clean architecture, secure authentication, backend-authoritative business logic, testing, and turning complex requirements into usable products.",
  },
  objective:
    "To contribute as a Full Stack or AI Engineer by designing, building, testing, and improving reliable software products.",
  location: "Tamil Nadu, India",
  address: "Salem, Tamil Nadu",
  availability: "Open to work",
  email: "hariprakashanbarasan@gmail.com",
  phone: "+91 9361326233",
  links: {
    resume: "https://drive.google.com/file/d/1F8vBAL5zuDsYxPB-ls7q31eFirNjepnd/view?usp=sharing",
    github: "https://github.com/hariprakash0804",
    linkedin: "https://www.linkedin.com/in/hariprakashanbarasan",
    linkedin: "https://www.linkedin.com/in/hariprakashanbarasan",
  },
  avatar: "./HARIPRAKASH.png",
};

/* ------------------------------------------------------------------ */
/*  Statistics                                                         */
/* ------------------------------------------------------------------ */

export type Stat = { label: string; value: string; numericValue: number; suffix: string };

export const statistics: Stat[] = [
  { label: "Projects Built", value: "6", numericValue: 6, suffix: "" },
  { label: "Certifications", value: "7", numericValue: 7, suffix: "" },
  { label: "Internships", value: "2", numericValue: 2, suffix: "" },
  { label: "Technologies", value: "25+", numericValue: 25, suffix: "+" },
  { label: "Papers Presented", value: "3", numericValue: 3, suffix: "" },
  { label: "Awards & Recognition", value: "3", numericValue: 3, suffix: "" },
];

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */

export type Skill = { name: string; level: number };

export type SkillCategory = {
  category: string;
  skills: Skill[];
};

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript", level: 92 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 88 },
      { name: "NestJS", level: 82 },
      { name: "Python", level: 82 },
      { name: "FastAPI", level: 78 },
      { name: "REST APIs", level: 88 },
      { name: "GraphQL", level: 82 },
    ],
  },
  {
    category: "Databases & Infrastructure",
    skills: [
      { name: "PostgreSQL", level: 86 },
      { name: "MongoDB", level: 84 },
      { name: "Prisma ORM", level: 86 },
      { name: "Redis", level: 78 },
      { name: "Docker", level: 75 },
      { name: "CI/CD", level: 72 },
    ],
  },
  {
    category: "AI & Integration",
    skills: [
      { name: "LLM Integration", level: 84 },
      { name: "RAG", level: 82 },
      { name: "OpenRouter", level: 82 },
      { name: "Gemini API", level: 80 },
      { name: "FAISS", level: 76 },
      { name: "Zod Validation", level: 82 },
    ],
  },
  {
    category: "Mobile Development",
    skills: [
      { name: "React Native", level: 84 },
      { name: "Expo", level: 88 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "VS Code", level: 96 },
      { name: "Antigravity", level: 85 },
      { name: "Postman", level: 85 },
      { name: "Vercel", level: 82 },
      { name: "Render", level: 78 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Tech Stack (visual icon grid — separate from Skills bars)          */
/* ------------------------------------------------------------------ */

export type TechItem = { name: string; category: string };

export const techStack: TechItem[] = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "NestJS", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "GraphQL", category: "API" },
  { name: "REST APIs", category: "API" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Prisma", category: "Database" },
  { name: "Sequelize", category: "Database" },
  { name: "Zustand", category: "Frontend" },
  { name: "Redis", category: "Database" },
  { name: "Gemini", category: "AI/ML" },
  { name: "OpenRouter", category: "AI/ML" },
  { name: "FAISS", category: "AI/ML" },
  { name: "Docker", category: "DevOps" },
  { name: "GitHub", category: "Tools" },
  { name: "Postman", category: "Tools" },
  { name: "Vercel", category: "Tools" },
  { name: "Render", category: "Tools" },
  { name: "Antigravity", category: "Tools" },
];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  color: string;
  category: string;
  featured: boolean;
  imageUrl?: string;
};

export const projects: Project[] = [
  {
    title: "SkillForge AI",
    tagline: "AI-powered technical assessment and evaluation platform",
    description:
      "Built an end-to-end platform for organizations to create and manage technical assessments, invite candidates, deliver assessment attempts, and review performance. Implemented authentication and role-based access control, assessment and question-bank workflows, candidate assessment delivery, AI-assisted question and assessment generation, performance analysis, analytics, and platform administration. Added validated LLM provider integration with quota checks, retries, structured JSON output validation, and a deterministic mock provider for development and testing. Hardened the platform with security controls and automated tests.",
    tech: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "LLM Integration",
      "Zod",
      "Recharts",
    ],
    liveUrl: "https://skillforge-ai-omega-eight.vercel.app",
    githubUrl: "https://github.com/hariprakash0804/skillforge-ai",
    color: "#243B64",
    category: "Full Stack & AI",
    featured: true,
  },
  {
    title: "PetShop 2.0",
    tagline: "A multi-vendor pet commerce platform with dedicated live-pet workflows",
    description:
      "Rebuilt a pet commerce platform as a TypeScript monorepo with a React storefront and an Express/Apollo GraphQL API. Implemented a normalized PostgreSQL data model, Prisma, authentication and token rotation, product catalogue and inventory management, search and filtering, persistent cart and wishlist, checkout, backend-authoritative pricing, coupons, shipping calculations, COD payment transitions, seller onboarding, and permission-gated administration. Separated live-animal listings from ordinary shippable products and added configurable welfare and compliance validation.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "GraphQL",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
    ],
    liveUrl: "https://petshop-puce-three.vercel.app",
    githubUrl: "https://github.com/hariprakash0804/petshop",
    color: "#23624D",
    category: "Full Stack & Marketplace",
    featured: true,
  },
  {
    title: "LegalBuddy AI",
    tagline: "Context-aware AI assistance for public legal literacy",
    description:
      "Developed a conversational AI platform designed to make Indian legal information more accessible. Built a retrieval-augmented generation workflow using dense vector search to retrieve relevant legislative content, with full-stack implementation, database caching, secure authorization, and a responsive user interface.",
    tech: ["React", "Node.js", "Express.js", "MySQL", "OpenRouter", "FAISS"],
    liveUrl: "https://legalbuddy-frontend-eta.vercel.app/chat",
    githubUrl: "https://github.com/Hariprakash-A/legalbuddy-backend",
    color: "#0D1F3C",
    category: "AI & Web App",
    featured: true,
    imageUrl: "/legalbuddy_preview.png",
  },
  {
    title: "Heaven Match",
    tagline: "A matchmaking platform focused on meaningful connections",
    description:
      "Built a full-stack matchmaking application with a responsive React interface, user authentication, and profile management workflows. The project demonstrates end-to-end application development across frontend, backend, and database layers.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MySQL"],
    liveUrl: "https://heaven-match.vercel.app/",
    githubUrl: "https://github.com/hariprakash0804/Heaven-Match",
    color: "#6B2148",
    category: "Full Stack",
    featured: true,
    imageUrl: "/heaven_match_preview.png",
  },
  {
    title: "Digital Canteen",
    tagline: "Campus food ordering and takeaway management",
    description:
      "Developed a campus-focused food ordering application with dedicated workflows for students, shop owners, and administrators. The platform supports user access, order management, and a streamlined takeaway experience.",
    tech: ["React", "Tailwind CSS", "MongoDB"],
    liveUrl: "https://canten.netlify.app",
    githubUrl: "https://github.com/hariprakash0804/Digital-Canteen",
    color: "#0D1F3C",
    category: "Web Application",
    featured: false,
    imageUrl: "/canteen_preview.png",
  },
  {
    title: "Tic-Tac-Toe Game",
    tagline: "A classic strategy game built with browser technologies",
    description:
      "Created an interactive browser-based game using JavaScript, demonstrating game logic, DOM manipulation, user interaction, and responsive interface design.",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://tictactoeprojecthari.netlify.app",
    githubUrl: "https://github.com/hariprakash0804/tictactoe",
    color: "#1A0A2E",
    category: "Frontend",
    featured: false,
    imageUrl: "/tictactoe_preview.png",
  },
];

/* ------------------------------------------------------------------ */
/*  Experience                                                         */
/* ------------------------------------------------------------------ */

export type Experience = {
  role: string;
  company: string;
  duration: string;
  location: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Engineer",
    company: "Global Knowledge Technologies",
    duration: "Jan 2026 – Sep 2026",
    location: "India",
    bullets: [
      "Contributed to AetherLMS, working across a large application spanning 42 domains and approximately 1,100 features.",
      "Worked on frontend development and UI regression across a 27-file change set using React.js, Next.js, and TypeScript.",
      "Worked with backend APIs and data workflows using Node.js, Express.js, PostgreSQL, and Sequelize with TypeScript.",
      "Contributed to a traceability toolchain involving Zustand and React Native, and worked with Python/FastAPI, Redis, and Docker in the broader stack.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Strackit",
    duration: "Mar 2024 – May 2024",
    location: "Remote",
    bullets: [
      "Designed and developed responsive web applications using HTML, CSS, JavaScript, and MySQL.",
      "Implemented frontend components and integrated backend functionality for dynamic user experiences.",
      "Optimized application performance and maintained clean, reusable code following industry best practices.",
      "Collaborated with mentors during development, testing, and deployment of web-based solutions.",
    ],
  },
  {
    role: "Cloud Computing & Big Data Intern",
    company: "YBI Foundation",
    duration: "Jun 2024 – Jul 2024",
    location: "Remote",
    bullets: [
      "Built cloud environments and explored scalable computing architectures for data-driven applications.",
      "Performed data processing and analysis using cloud-based tools and Big Data concepts.",
      "Gained practical experience with distributed systems, cloud services, and data management workflows.",
      "Completed hands-on projects involving cloud infrastructure and analytical operations.",
    ],
  },
  {
    role: "AI Engineer",
    company: "Global Knowledge Technologies",
    duration: "Jan 2026 – Sep 2026",
    location: "Bangalore",
    bullets: [
      "Architected and built AetherLMS, a full-stack enterprise Learning Management System, from scratch — designing 42 domains and ~1,100 features across a 17-phase build specification.",
      "Made key architecture decisions, including migrating from Prisma/PostgreSQL to Sequelize/MySQL and replacing paid third-party services with self-hosted alternatives such as a custom mock payment engine.",
      "Debugged a modal-clipping regression across 27 files and a Core Web Vitals (FID) performance regression, tracing both issues to root cause.",
      "Built HPECMobileApp's DB-to-screen field traceability audit toolchain, tracing field usage from database to UI across PostgreSQL, Sequelize-TypeScript, Express, Zustand, and React Native.",
    ],
},
];

/* ------------------------------------------------------------------ */
/*  Education                                                          */
/* ------------------------------------------------------------------ */

export type Education = {
  degree: string;
  school: string;
  year: string;
  note: string;
};

export const education: Education[] = [
  {
    degree: "Bachelor of Technology (B.Tech) in Information Technology",
    school: "K.S.R Institute for Engineering and Technology, Tiruchengode",
    year: "2022 – 2026",
    note: "CGPA: 8.43",
  },
  {
    degree: "Minor Degree in Sensor Technologies and IoT",
    school: "K.S.R Institute for Engineering and Technology, Tiruchengode",
    year: "2022 – 2026",
    note: "CGPA: 8.33",
  },
  {
    degree: "Higher Secondary Education (HSC)",
    school: "The Gugai Higher Secondary School, Salem",
    year: "2021 – 2022",
    note: "Percentage: 82.66%",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    school: "The Gugai Higher Secondary School, Salem",
    year: "2019 – 2020",
    note: "Percentage: 81.20%",
  },
];

/* ------------------------------------------------------------------ */
/*  Certifications                                                     */
/* ------------------------------------------------------------------ */

export type Certification = {
  title: string;
  issuer: string;
  year: string;
};

export const certifications: Certification[] = [
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud (Coursera)",
    year: "2024",
  },
  {
    title: "GenAI Study Jam",
    issuer: "Google Developer Student Clubs (GDSC), KSRIET",
    year: "2024",
  },
  {
    title: "Build with AI Virtual Session",
    issuer: "Google Developer Student Clubs (GDSC) × NEXUS Swarm",
    year: "2024",
  },
  {
    title: "Webathon",
    issuer: "GeeksforGeeks Student Chapter, KSRIET",
    year: "2024",
  },
  {
    title: "HTML & CSS",
    issuer: "Infosys Springboard",
    year: "2024",
  },
  {
    title: "JavaScript & C",
    issuer: "Infosys Springboard",
    year: "2024",
  },
  {
    title: "Python Programming",
    issuer: "GUVI",
    year: "2024",
  },
];

/* ------------------------------------------------------------------ */
/*  Achievements                                                       */
/* ------------------------------------------------------------------ */

export type Achievement = {
  title: string;
  event: string;
  year: string;
  description: string;
  type: "award" | "record" | "participation";
};

export const achievements: Achievement[] = [
  {
    title: "World Record Holder",
    event: "TanMillets — Asian Book of World Records",
    year: "2024",
    description:
      "Recognized by the Asian Book of World Records for spreading awareness on Millets, conducted by TanMillets.",
    type: "record",
  },
  {
    title: "Runner-up — Slogan Writing",
    event: "Cancer Awareness Campaign",
    year: "2023",
    description:
      "Secured runner-up position in Slogan Writing competition for cancer awareness.",
    type: "award",
  },
  {
    title: "Runner-up — Oratorical Competition",
    event: "Swami Vivekananda's Chicago Lectures 125th Year Celebration",
    year: "2023",
    description:
      "Secured runner-up position in Oratorical Competition celebrating Swami Vivekananda's Chicago Lectures.",
    type: "award",
  },
  {
    title: "Oratorical Competition",
    event: "Arima Sangam",
    year: "2023",
    description:
      "Participated in the oratorical competition conducted by Arima Sangam.",
    type: "participation",
  },
];

/* ------------------------------------------------------------------ */
/*  Positions of Responsibility                                        */
/* ------------------------------------------------------------------ */

export type Responsibility = {
  role: string;
  organization: string;
  period: string;
};

export const responsibilities: Responsibility[] = [
  {
    role: "President",
    organization: "Kamban Tamil Mandram",
    period: "2022 – 2023",
  },
  {
    role: "Class Representative",
    organization: "B.Tech Information Technology",
    period: "2022 – 2023",
  },
  {
    role: "Pupil Leader",
    organization: "The Gugai Higher Secondary School",
    period: "6th – 9th Grade",
  },
];

/* ------------------------------------------------------------------ */
/*  Paper Presentations                                                */
/* ------------------------------------------------------------------ */

export type PaperPresentation = {
  title: string;
  venue: string;
  year: string;
};

export const paperPresentations: PaperPresentation[] = [
  {
    title: "Machine Learning on Excessive Mining Detection",
    venue: "Knowledge Institute of Technology",
    year: "2024",
  },
  {
    title: "Human Computer Interface Design",
    venue: "KSR College of Engineering",
    year: "2024",
  },
  {
    title: "Enhancing Legal Literacy Through LegalBuddy AI Problem Driven Design With Superior Outcome Metric",
    venue: "Kalasalingam Academy of Research and Education",
    year: "2026",
  }
];

/* ------------------------------------------------------------------ */
/*  Coding Profiles                                                    */
/* ------------------------------------------------------------------ */

export type CodingProfile = {
  platform: string;
  username: string;
  url: string;
  stats?: string;
};

export const codingProfiles: CodingProfile[] = [
  {
    platform: "GitHub",
    username: "hariprakash0804",
    url: "https://github.com/hariprakash0804",
    stats: "Open Source Contributor",
  },
  {
    platform: "LinkedIn",
    username: "Hariprakash A",
    url: "https://www.linkedin.com/in/hariprakashanbarasan",
    stats: "Professional Network",
  },
];

/* ------------------------------------------------------------------ */
/*  Strengths & Soft Skills                                            */
/* ------------------------------------------------------------------ */

export const strengths: string[] = [
  "Adaptability",
  "Self-driven",
  "Goal Oriented",
  "Quick Learning",
];

export const softSkills: string[] = [
  "Leadership",
  "Communication",
  "Problem Solving",
  "Team Collaboration",
];

/* ------------------------------------------------------------------ */
/*  Additional Info                                                     */
/* ------------------------------------------------------------------ */

export const additionalInfo = {
  languages: ["Tamil", "English", "Kannada(Native)"],
  hobbies: ["Reading Books", "Listening to Music", "Exploring Tech"],
  interestedDomains: ["Full Stack Engineering", "AI Engineering", "LLM Applications", "Backend Architecture", "Cloud & DevOps"],
};

/* ------------------------------------------------------------------ */
/*  Timeline                                                           */
/* ------------------------------------------------------------------ */

export type TimelineEvent = {
  date: string;
  title: string;
  subtitle: string;
  type: "education" | "work" | "achievement" | "certification" | "paper";
};

export const timeline: TimelineEvent[] = [
  {
    date: "2019 – 2020",
    title: "SSLC Completed",
    subtitle: "The Gugai Higher Secondary School — 81.20%",
    type: "education",
  },
  {
    date: "2021 – 2022",
    title: "HSC Completed",
    subtitle: "The Gugai Higher Secondary School — 82.66%",
    type: "education",
  },
  {
    date: "2022 – 2026",
    title: "B.Tech in Information Technology",
    subtitle: "K.S.R Institute for Engineering and Technology, Tiruchengode — CGPA 8.343",
    type: "education",
  },
  {
    date: "2023",
    title: "World Record Recognition",
    subtitle: "TanMillets — Asian Book of World Records",
    type: "achievement",
  },
  {
    date: "Mar – May 2024",
    title: "Full Stack Developer Intern",
    subtitle: "Strackit (Remote)",
    type: "work",
  },
  {
    date: "Jun – Jul 2024",
    title: "Cloud Computing & Big Data Intern",
    subtitle: "YBI Foundation (Remote)",
    type: "work",
  },
  {
    date: "2024",
    title: "Technical Paper Presentations",
    subtitle: "Machine Learning on Excessive Mining Detection; Human Computer Interface Design",
    type: "paper",
  },
  {
    date: "2024",
    title: "Certifications & Technical Programs",
    subtitle: "Google Cloud, GDSC, Infosys Springboard, GUVI",
    type: "certification",
  },
  {
    date: "Jan – Sep 2026",
    title: "AI Engineer",
    subtitle: "Global Knowledge Technologies — 9 months of professional experience",
    type: "work",
  },
  {
    date: "2026",
    title: "LegalBuddy AI",
    subtitle: "RAG-based AI legal literacy platform and research presentation",
    type: "achievement",
  },
  {
    date: "Dec 2026",
    title: "SkillForge AI",
    subtitle: "AI-assisted technical assessment platform with analytics and administration",
    type: "achievement",
  },
  {
    date: "Dec 2026",
    title: "PetShop 2.0",
    subtitle: "Multi-vendor pet commerce platform with seller and live-pet workflows",
    type: "achievement",
  },
];

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Tech Stack", href: "#techstack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Timeline", href: "#timeline" },
  { label: "Achievements", href: "#achievements" },
  { label: "Profiles", href: "#coding-profiles" },
  { label: "Contact", href: "#contact" },
];
