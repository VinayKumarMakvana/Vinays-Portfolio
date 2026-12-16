export interface ResumeSkillRow {
  category: string;
  items: string;
}

export interface ResumeProject {
  title: string;
  subtitle: string;
  tech: string[];
  codeUrl: string;
  liveUrl: string;
  bullets: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  meta: string;
}

export interface ResumeCertification {
  name: string;
  issuer: string;
  meta?: string;
  verifyUrl: string;
}

export interface ResumeData {
  header: {
    name: string;
    title: string;
    tagline: string;
    email: string;
    phone: string;
    location: string;
    linkedinLabel: string;
    linkedinUrl: string;
    githubLabel: string;
    githubUrl: string;
    portfolioLabel: string;
    portfolioUrl: string;
  };
  summary: string;
  skills: ResumeSkillRow[];
  projects: ResumeProject[];
  education: ResumeEducation[];
  certifications: ResumeCertification[];
  expertiseHighlights: string[];
  achievements: string[];
}

/**
 * Standalone Resume Configuration (edit this file directly to update /resume & PDF export).
 */
export const resumeData: ResumeData = {
  header: {
    name: "Vinay Kumar Makvana",
    title: "Full-Stack Developer | Applied AI",
    tagline:
      "Building scalable web applications, real-time APIs, and AI-powered software solutions.",
    email: "vkmakvana.dev@gmail.com",
    phone: "+91 84328 38057",
    location: "Kota, Rajasthan, India",
    linkedinLabel: "linkedin.com/in/vinay-kumar-makvana",
    linkedinUrl: "https://www.linkedin.com/in/vinay-kumar-makvana-2371ba391/",
    githubLabel: "github.com/VinayKumarMakvana",
    githubUrl: "https://github.com/VinayKumarMakvana",
    portfolioLabel: "vinays-world.vercel.app",
    portfolioUrl: "https://vinays-world.vercel.app/",
  },

  summary:
    "Full-Stack Developer with AI specializing in end-to-end web applications, real-time WebSocket & REST APIs, and schema-enforced LLM workflows across Python (FastAPI), Java (Spring Boot), Next.js, and TypeScript. Proven record shipping production client platforms (Zipflo, Anant Movies) and AI tooling backed by PostgreSQL, MySQL, MongoDB, and Docker deployments.",

  skills: [
    {
      category: "Languages",
      items: "Python, Java, TypeScript, JavaScript (ES6+), SQL",
    },
    {
      category: "Frontend",
      items: "React 19, Next.js (App Router), HTML5, CSS3, Tailwind CSS, Redux Toolkit, Framer Motion, Three.js",
    },
    {
      category: "Backend",
      items: "FastAPI, Spring Boot, Node.js, Express 5, REST APIs, WebSockets, JWT & Clerk Auth",
    },
    {
      category: "Databases",
      items: "MongoDB (Motor & Mongoose), PostgreSQL, MySQL, ChromaDB",
    },
    {
      category: "AI / Applied LLM",
      items: "OpenAI API, Google Gemini (@google/genai), LangChain, RAG Pipelines, Prompt Engineering",
    },
    {
      category: "Tools & Platforms",
      items: "Git, GitHub, Docker, Linux, GitHub Actions CI/CD, Vercel, Render, Postman, Vite",
    },
    {
      category: "Core Concepts",
      items: "DSA (Python & Java), OOP, DBMS, Operating Systems, Computer Networks, System Design",
    },
  ],

  projects: [
    {
      title: "Zipflo",
      subtitle: "Hyperlocal E-Commerce Marketplace (Client Project)",
      tech: ["React", "Java", "Spring Boot", "WebSockets"],
      codeUrl: "https://github.com/VinayKumarMakvana?tab=repositories",
      liveUrl: "https://www.zipflo.store/",
      bullets: [
        "Built a production client hyperlocal marketplace connecting nearby buyers and sellers with location discovery & checkout.",
        "Engineered a containerized Java Spring Boot + MongoDB backend supporting seller inventory, orders & role workflows.",
        "Implemented stateful WebSocket event channels for real-time order synchronization, eliminating redundant HTTP polling.",
      ],
    },
    {
      title: "Anant Movies",
      subtitle: "Film Production Studio & Showreel Platform (Client Project)",
      tech: ["React 19", "TypeScript", "Vite 8", "Three.js"],
      codeUrl: "https://github.com/VinayKumarMakvana/anant-movies",
      liveUrl: "https://anant-movies.vercel.app/",
      bullets: [
        "Delivered a production film studio website organizing completed productions, upcoming slates, reels & galleries.",
        "Architected strict TypeScript React 19 UI modules bundled with Vite 8 and Tailwind CSS v4 for clean slate updates.",
        "Integrated interactive Three.js / React Three Fiber 3D visuals paired with responsive Framer Motion transitions.",
      ],
    },
    {
      title: "Interview AI",
      subtitle: "AI Career Coach & Structured PDF Resume Builder",
      tech: ["React 19", "Express 5", "Gemini AI", "Puppeteer"],
      codeUrl: "https://github.com/VinayKumarMakvana/Interview-Plan",
      liveUrl: "https://interview-plan-blue.vercel.app/",
      bullets: [
        "Built an end-to-end interview prep platform with Multer + pdf-parse PDF extraction and JWT token-blacklist auth.",
        "Integrated @google/genai enforced via zod-to-json-schema for deterministic match scoring, skill-gap & interview Q&A.",
        "Added headless Puppeteer rendering to export role-tailored ATS PDF resumes alongside persistent MongoDB report histories.",
      ],
    },
    {
      title: "MCU BCA",
      subtitle: "University Academic Hub & Timed Exam Simulator",
      tech: ["React", "Redux Toolkit", "Clerk Auth", "Tailwind"],
      codeUrl: "https://github.com/VinayKumarMakvana?tab=repositories",
      liveUrl: "https://mcu-bca.vercel.app/",
      bullets: [
        "Built a student learning platform providing semester-wise organized notes, syllabus modules, practicals & model answers.",
        "Developed a timed 16-mark descriptive exam simulator backed by Redux Toolkit for timer, progress & state management.",
        "Integrated Clerk authentication for zero-friction student sessions with responsive Tailwind CSS and fast Vite delivery.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Rajrani College, Kota (Affiliated to MCU, Bhopal)",
      meta: "2025 – 2028 (Pursuing)  |  CGPA: 7.9 / 10",
    },
    {
      degree: "Senior Secondary (Class XII)",
      institution: "RBSE, Rajasthan",
      meta: "2025  |  Percentage: 87.4%",
    },
  ],

  /**
   * TODO: Replace verifyUrl & placeholder issuer names below with your real certificate links anytime.
   */
  certifications: [
    {
      name: "Full-Stack Development with AI Career Program",
      issuer: "SkillEcted",
      meta: "2026–27 • ID: UJCEEBRC",
      verifyUrl:
        "https://www.skillected.com/share-certificate?serialno=UJCEEBRC",
    },
    {
      name: "Python Backend & FastAPI Engineering",
      issuer: "Verified Certificate Slot",
      meta: "2026",
      verifyUrl: "https://vinays-world.vercel.app/#systems",
    },
    {
      name: "Full-Stack Web Development (React & Node.js)",
      issuer: "Verified Certificate Slot",
      meta: "2026",
      verifyUrl: "https://vinays-world.vercel.app/#projects",
    },
    {
      name: "Applied Generative AI & LLM Systems",
      issuer: "Verified Certificate Slot",
      meta: "2026",
      verifyUrl: "https://vinays-world.vercel.app/#projects",
    },
  ],

  /**
   * Technical Expertise & Profile Highlights (synced with your 1st screenshot, trimmed only to fit 1 single line each).
   */
  expertiseHighlights: [
    "Full-Stack Delivery: End-to-end architecture across React / Next.js frontends, REST & WebSocket APIs, auth flows & DB design.",
    "Applied AI & Backends: Schema-enforced LLM integrations (Zod/Pydantic), async Python FastAPI, Java Spring Boot & Docker.",
    "Developer Community & Reach: 1,600+ followers and 500+ connections on LinkedIn; 6+ shipped live web & AI builds.",
    "Global Collaboration Readiness: Open to worldwide remote Full-Stack roles, internships, and international relocation.",
  ],

  /**
   * Intentionally left empty per user preference ("DSA / Achievements khali rakho").
   */
  achievements: [],
};
