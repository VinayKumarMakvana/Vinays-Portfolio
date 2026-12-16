export type ProjectCategory =
  | "Production Systems"
  | "AI & LLM"
  | "Client & Creative";

export interface ArchitectureNode {
  layer: string;
  tech: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  roleLabel: string;
  category: ProjectCategory;
  badge: string;
  description: string;
  problem: string;
  architectureSummary: string;
  architectureFlow: ArchitectureNode[];
  tradeOffs: string[];
  highlights: string[];
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  isRepoPublic?: boolean;
  images: string[];
  featured?: boolean;
}

export const siteProfile = {
  name: "Vinay Kumar Makvana",
  shortName: "Vinay Makvana",
  monogram: "VM",
  title: "Full-Stack Developer",
  eyebrow: "FULL-STACK DEVELOPER • PYTHON, JAVA & TYPESCRIPT",
  headlineLead: "Full-Stack Developer",
  headlineAccent: "Building at Scale.",
  subheadline:
    "I'm Vinay Kumar Makvana — a Full-Stack Developer building production web platforms, async Python FastAPI & RAG AI backends, and Java Spring Boot REST & WebSocket APIs.",
  availability: "Open to Worldwide Remote, Internships & Global Relocation",
  location: "India (IST) • Worldwide Remote & Relocation Ready",
  email: "vkmakvana.dev@gmail.com",
  github: "https://github.com/VinayKumarMakvana",
  githubUsername: "VinayKumarMakvana",
  linkedin: "https://www.linkedin.com/in/vinay-kumar-makvana-2371ba391/",
  xUrl: "https://x.com/Vinayta30557451",
  resumeUrl: "/resume",
  techMarquee: [
    "Python & FastAPI",
    "Java & Spring Boot",
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Node.js & Express 5",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "OpenAI & Gemini",
    "Docker",
    "GitHub Actions CI/CD",
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2025 – 2028",
    status: "Pursuing",
    cgpa: "7.9 / 10",
    college: "Rajrani College, Kota",
    university:
      "Rajrani College, Kota (Affiliated to Makhanlal Chaturvedi National University of Journalism & Communication, Bhopal)",
    coursework:
      "Data Structures & Algorithms (Python & Java), DBMS, Operating Systems, and Computer Networks",
  },
  certifications: [
    {
      name: "Full-Stack Development with AI Career Program",
      issuer: "SkillEcted",
      period: "2026 – 2027",
      status: "Verified Flagship Program",
      serialNo: "UJCEEBRC",
      verifyUrl:
        "https://www.skillected.com/share-certificate?serialno=UJCEEBRC",
      focusAreas: [
        "End-to-End Full-Stack Engineering (React, Next.js, Node.js, Python & Java)",
        "Applied Generative AI, RAG Architectures & Schema-Validated LLMs",
        "Database Design, Dockerized Services & Production Cloud Delivery",
      ],
    },
  ],
} as const;

export const projectsData: ProjectItem[] = [
  {
    id: "zipflo",
    number: "01",
    title: "Zipflo",
    subtitle: "Hyperlocal E-Commerce Marketplace",
    roleLabel: "Client Delivery • End-to-End Full-Stack",
    category: "Production Systems",
    badge: "WebSockets + Spring Boot",
    description:
      "A production hyperlocal marketplace connecting neighborhood merchants with nearby buyers via location-based discovery, multi-step checkout workflows, and real-time order synchronization.",
    problem:
      "Local merchants needed instant order-status visibility and location-aware storefront discovery without heavy client polling or stale inventory state.",
    architectureSummary:
      "React + Vite storefront paired with a containerized Java Spring Boot API, persistent MongoDB catalog/order stores, and stateful WebSocket event channels for live fulfillment updates.",
    architectureFlow: [
      {
        layer: "Client Storefront",
        tech: "React • Vite",
        detail: "Location-filtered product discovery, cart state, and live order tracker",
      },
      {
        layer: "Core API & Auth",
        tech: "Java • Spring Boot",
        detail: "REST endpoints for merchant inventory, checkout, and role workflows",
      },
      {
        layer: "Real-Time Sync",
        tech: "WebSockets",
        detail: "Bidirectional push events for instant merchant-to-buyer status updates",
      },
      {
        layer: "Data & Runtime",
        tech: "MongoDB • Docker",
        detail: "Document persistence for flexible SKU schemas with containerized deploys",
      },
    ],
    tradeOffs: [
      "Chose WebSockets over short-interval HTTP polling to eliminate redundant API requests during active order tracking.",
      "Used MongoDB document schemas to handle varied merchant inventory attributes without rigid schema migrations.",
      "Packaged backend services with Docker to guarantee parity between local dev and production deployment.",
    ],
    highlights: [
      "Location-based product discovery and merchant storefront management",
      "Real-time live order status synchronization powered by WebSockets",
      "End-to-end seller inventory & buyer checkout workflows",
    ],
    tech: [
      "React",
      "Vite",
      "Java",
      "Spring Boot",
      "WebSockets",
      "MongoDB",
      "Docker",
    ],
    liveUrl: "https://www.zipflo.store/",
    githubUrl: "https://github.com/VinayKumarMakvana?tab=repositories",
    isRepoPublic: false,
    images: [
      "/zipflo-preview1.png",
      "/zipflo-preview2.png",
      "/zipflo-preview3.png",
    ],
    featured: true,
  },
  {
    id: "bugmind-ai",
    number: "02",
    title: "BugMind AI",
    subtitle: "AI Code Analysis Platform & Cloud Web IDE",
    roleLabel: "Applied AI • Python FastAPI + Next.js 16",
    category: "AI & LLM",
    badge: "FastAPI + ChromaDB + Semgrep",
    description:
      "An AI-powered code analysis platform and browser IDE combining Next.js 16 + Monaco Editor with a Python FastAPI backend for static security scanning, AST parsing, RAG codebase chat, sandboxed execution, and automated test generation.",
    problem:
      "Standard LLM chat windows lack static security verification and cross-file repository context, leading to ungrounded fixes on multi-module codebases.",
    architectureSummary:
      "Next.js 16 & Monaco Editor frontend backed by async Python FastAPI (/api/v1/analyze, /chat, /execute, /stream, /webhooks), Async Motor (MongoDB), ChromaDB + LangChain chunking, and Semgrep/Bandit/Pylint scanners.",
    architectureFlow: [
      {
        layer: "Cloud Web IDE",
        tech: "Next.js 16 • Monaco",
        detail: "Browser code editor with Markdown diagnostics & streaming review UI",
      },
      {
        layer: "Async FastAPI Core",
        tech: "Python • FastAPI • Uvicorn",
        detail: "Versioned v1 endpoints for analysis, chat, sandboxed execution & GitHub webhooks",
      },
      {
        layer: "Static + RAG Engine",
        tech: "Semgrep • Bandit • ChromaDB",
        detail: "AST parsing & security scanning paired with LangChain-split vector retrieval",
      },
      {
        layer: "Async Storage & Auth",
        tech: "Motor (MongoDB) • PyJWT",
        detail: "Non-blocking MongoDB persistence with bcrypt & JWT authentication",
      },
    ],
    tradeOffs: [
      "Combined deterministic static scanners (Semgrep, Bandit, Pylint) with LLM triage so real security/lint findings ground AI suggestions.",
      "Used Async Motor + ChromaDB with LangChain text splitters inside FastAPI to keep vector retrieval and LLM orchestration in one async Python runtime.",
    ],
    highlights: [
      "Multi-tool static analysis running Semgrep, Bandit & Pylint alongside AST parsing",
      "ChromaDB + LangChain RAG codebase chat, SSE streaming & sandboxed code execution",
      "GitHub App webhook integration, JWT auth & automated test generation tasks",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Next.js 16",
      "React 19",
      "ChromaDB",
      "MongoDB (Motor)",
      "Semgrep & Bandit",
      "Monaco Editor",
    ],
    liveUrl: "https://bugmind-ai.vercel.app/",
    githubUrl: "https://github.com/VinayKumarMakvana/bugmind-ai",
    isRepoPublic: true,
    images: [
      "/bugmind-preview2.png",
      "/bugmind-preview1.png",
      "/bugmind-preview3.png",
    ],
    featured: true,
  },
  {
    id: "interview-ai",
    number: "03",
    title: "Interview AI",
    subtitle: "AI Career Coach & Structured PDF Resume Generator",
    roleLabel: "Full-Stack & AI Product",
    category: "AI & LLM",
    badge: "Express 5 + Gemini + Zod",
    description:
      "A full-stack interview preparation platform that parses uploaded PDF resumes, scores candidate-to-JD alignment using Zod-enforced Google Gemini schemas, and generates tailored interview reports and PDF resumes via Puppeteer.",
    problem:
      "Free-form LLM outputs break UI reliability and generic resume exports lack structured job-description alignment.",
    architectureSummary:
      "React 19 + Vite frontend paired with an Express 5 & Mongoose API using Multer + pdf-parse for resume extraction, Zod-to-JSON-Schema Gemini generation, JWT token blacklisting, and headless Puppeteer PDF export.",
    architectureFlow: [
      {
        layer: "Client Workspace",
        tech: "React 19 • Vite • Sass",
        detail: "Auth-protected feature modules for resume upload, scoring & report views",
      },
      {
        layer: "Express 5 & Auth",
        tech: "Node.js • Express 5 • JWT",
        detail: "Multer PDF upload, pdf-parse extraction, bcrypt & token blacklist logout",
      },
      {
        layer: "Structured AI Engine",
        tech: "@google/genai • Zod",
        detail: "Enforces JSON schema for matchScore, technical & behavioral Q&A plans",
      },
      {
        layer: "Storage & PDF",
        tech: "MongoDB • Puppeteer",
        detail: "Persists interview reports in Mongoose and renders PDF resumes headlessly",
      },
    ],
    tradeOffs: [
      "Used zod-to-json-schema with @google/genai so every generated match score and question bank strictly conforms to typed fields.",
      "Added a Mongoose JWT blacklist model alongside cookie-parser so user sign-outs invalidate active tokens server-side.",
    ],
    highlights: [
      "PDF resume upload & text extraction via Multer + pdf-parse",
      "Zod-validated Gemini interview plans with match scoring & behavioral/technical Q&A",
      "Headless Puppeteer PDF resume generation & JWT token-blacklist auth",
    ],
    tech: [
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Google Gemini (@google/genai)",
      "Zod",
      "Puppeteer",
      "JWT",
    ],
    liveUrl: "https://interview-plan-blue.vercel.app/",
    githubUrl: "https://github.com/VinayKumarMakvana/Interview-Plan",
    isRepoPublic: true,
    images: [
      "/interview-preview1.png",
      "/interview-preview2.png",
      "/interview-preview3.png",
    ],
    featured: true,
  },
  {
    id: "mcu-bca",
    number: "04",
    title: "MCU BCA",
    subtitle: "EdTech Study Hub & Timed Exam Simulator",
    roleLabel: "Full-Stack Web Platform",
    category: "Client & Creative",
    badge: "Redux + Clerk Auth",
    description:
      "An interactive learning platform offering semester-wise structured resources and a timed 16-mark descriptive exam simulator backed by Clerk auth and Redux Toolkit.",
    problem:
      "Students lacked a unified, fast-loading workspace combining syllabus notes with timed descriptive exam practice.",
    architectureSummary:
      "React + Vite SPA using Redux Toolkit for deterministic exam timer/state management and Clerk for zero-friction authentication.",
    architectureFlow: [
      {
        layer: "UI & Exam Engine",
        tech: "React • Tailwind CSS",
        detail: "Responsive study reader and timed 16-mark answer simulator",
      },
      {
        layer: "State Store",
        tech: "Redux Toolkit",
        detail: "Predictable centralized state across syllabus modules and timers",
      },
      {
        layer: "Identity Layer",
        tech: "Clerk",
        detail: "Managed user sessions and protected study workflows",
      },
    ],
    tradeOffs: [
      "Adopted Redux Toolkit over prop drilling to cleanly isolate timed simulator state and progress persistence.",
    ],
    highlights: [
      "Semester-wise organized study resources, notes, and syllabus",
      "Timed exam simulator with structured model answers",
      "Centralized state management with Redux Toolkit and Clerk authentication",
    ],
    tech: [
      "React",
      "JavaScript",
      "Redux Toolkit",
      "Vite",
      "Clerk",
      "Tailwind CSS",
    ],
    liveUrl: "https://mcu-bca.vercel.app/",
    githubUrl: "https://github.com/VinayKumarMakvana?tab=repositories",
    isRepoPublic: false,
    images: [
      "/mcu-bca-preview.png",
      "/mcu-bca-preview1.png",
      "/mcu-bca-preview2.png",
    ],
  },
  {
    id: "vynora-pvt",
    number: "05",
    title: "Vynora Pvt.",
    subtitle: "3D Web Agency, Services & Careers Platform",
    roleLabel: "Full-Stack • Next.js + Three.js",
    category: "Client & Creative",
    badge: "Next.js 14 + Nodemailer",
    description:
      "A multi-route digital agency platform featuring dynamic service & industry pages, interactive Three.js 3D scenes, a careers application modal, and validated Nodemailer SMTP APIs.",
    problem:
      "Agency websites need dynamic service/industry routing and reliable server-side inquiry & job-application capture.",
    architectureSummary:
      "Next.js 14 App Router platform in TypeScript with dynamic [slug] routes, React Three Fiber scenes, Framer Motion choreography, and /api/contact + /api/apply Nodemailer handlers.",
    architectureFlow: [
      {
        layer: "App Router Pages",
        tech: "Next.js 14 • TypeScript",
        detail: "Dynamic /services/[slug], /industries/[slug], /careers & /about routes",
      },
      {
        layer: "Motion & 3D",
        tech: "Three.js • R3F • Framer",
        detail: "Interactive 3D visuals paired with responsive Tailwind CSS layouts",
      },
      {
        layer: "Inquiry & Careers API",
        tech: "Nodemailer (Node Runtime)",
        detail: "Validated /api/contact & /api/apply routes with HTML-escaped email delivery",
      },
    ],
    tradeOffs: [
      "Enforced Node.js runtime and HTML input escaping on /api/contact & /api/apply to keep SMTP email templates safe.",
    ],
    highlights: [
      "Dynamic /services/[slug] and /industries/[slug] App Router architecture",
      "Interactive 3D visuals with Three.js, React Three Fiber & Framer Motion",
      "Dedicated /careers application modal and validated Nodemailer contact APIs",
    ],
    tech: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "Nodemailer",
    ],
    liveUrl: "https://vynorapvt-one.vercel.app/",
    githubUrl: "https://github.com/VinayKumarMakvana/vynorapvt",
    isRepoPublic: true,
    images: [
      "/vynora-preview.png",
      "/vynora-preview1.png",
      "/vynora-preview2.png",
    ],
  },
  {
    id: "anant-movies",
    number: "06",
    title: "Anant Movies",
    subtitle: "Film Production Studio & Showreel Platform",
    roleLabel: "Client Project • TypeScript + Three.js",
    category: "Client & Creative",
    badge: "Client Delivery + R3F",
    description:
      "A bespoke production studio website engineered with React 19, TypeScript, Vite 8, and React Three Fiber to showcase filmography, showreels, upcoming releases, and studio inquiries.",
    problem:
      "A film production studio needed a fast cinematic showcase organizing completed productions, upcoming slates, galleries, and showreels cleanly.",
    architectureSummary:
      "Modular TypeScript React 19 + Vite 8 application combining Three.js / React Three Fiber 3D scenes, Framer Motion choreography, and Tailwind CSS v4.",
    architectureFlow: [
      {
        layer: "Studio Showcase UI",
        tech: "React 19 • TypeScript • Vite 8",
        detail: "Modular Showreel, FeaturedProductions, CompletedProjects & Gallery views",
      },
      {
        layer: "3D & Motion",
        tech: "Three.js • R3F • Drei",
        detail: "Immersive spatial visuals and Framer Motion section transitions",
      },
    ],
    tradeOffs: [
      "Structured separate CompletedProjects, UpcomingProjects, and FeaturedProductions components in strict TypeScript for easy slate updates.",
    ],
    highlights: [
      "Cinematic Showreel, Featured Productions & Gallery sections with 3D visuals",
      "Modular React 19 + TypeScript components built on Vite 8 & Tailwind CSS v4",
      "Three.js & React Three Fiber interactive scenes with Framer Motion transitions",
    ],
    tech: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "Tailwind CSS v4",
      "Three.js",
      "Framer Motion",
    ],
    liveUrl: "https://anant-movies.vercel.app/",
    githubUrl: "https://github.com/VinayKumarMakvana/anant-movies",
    isRepoPublic: true,
    images: [
      "/anant-movies-preview.png",
      "/anant-movies-preview1.png",
      "/anant-movies-preview2.png",
    ],
  },
];

export const stackGroups = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    summary: "Modern responsive interfaces built with React, Next.js & TypeScript.",
    items: [
      "React 19",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES2024)",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    summary: "Primary Python (FastAPI) & secondary Java (Spring Boot) services.",
    items: [
      "Python & FastAPI",
      "Java & Spring Boot",
      "Node.js & Express 5",
      "REST APIs",
      "JWT & Clerk Auth",
    ],
  },
  {
    id: "data-ai",
    title: "Databases & Applied AI",
    summary: "Relational & NoSQL databases paired with LLM API integrations.",
    items: [
      "MongoDB (Motor & Mongoose)",
      "OpenAI & Google Gemini",
      "MySQL",
      "PostgreSQL",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Deployment",
    summary: "Containerized builds, CI/CD workflows, and cloud hosting.",
    items: [
      "Git & GitHub",
      "Vercel",
      "GitHub Actions CI/CD",
      "Docker",
    ],
  },
];

export const experienceHighlights = [
  {
    period: "Client Delivery",
    title: "Full-Stack Developer — Zipflo Marketplace",
    type: "Production E-Commerce • Java / Spring Boot + React",
    summary:
      "Delivered a hyperlocal marketplace from system architecture to containerized runtime, implementing merchant inventory workflows, geo-discovery, and real-time WebSocket order tracking.",
    deliverables: [
      "Spring Boot + MongoDB backend with WebSocket push notifications",
      "Responsive React + Vite storefront & merchant management flows",
      "Dockerized service packaging for consistent production deployments",
    ],
  },
  {
    period: "Client Delivery",
    title: "Full-Stack & 3D Web Developer — Anant Movies",
    type: "Creative Studio • React 19 + TypeScript + Three.js",
    summary:
      "Engineered a bespoke cinematic portfolio for a film production studio featuring Showreel, Featured Productions, Gallery, and interactive React Three Fiber visuals.",
    deliverables: [
      "Modular component architecture in React 19, TypeScript & Vite 8",
      "Choreographed Framer Motion transitions + Three.js spatial visuals",
      "Cross-device responsive media presentation on Tailwind CSS v4",
    ],
  },
  {
    period: "Applied AI Systems",
    title: "Independent Builder — BugMind AI & Interview AI",
    type: "LLM Tooling • FastAPI / Express 5 + ChromaDB / Gemini",
    summary:
      "Built end-to-end AI developer and career products combining static security scanners (Semgrep/Bandit), ChromaDB RAG, Monaco IDE, Zod-validated Gemini schemas, and Puppeteer PDF export.",
    deliverables: [
      "FastAPI + Motor + ChromaDB pipeline grounding reviews in repository context",
      "Express 5 + Multer + pdf-parse + Zod-enforced Gemini interview report engine",
      "Full ownership across frontend UX, API security, and cloud deployment",
    ],
  },
];
