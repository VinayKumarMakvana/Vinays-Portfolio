import { certificatesData } from "@/data/certificates";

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
    title: "Full-Stack Developer with AI | AI-Powered Applications",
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
    "Full-Stack Developer (BCA, 2028) who has completed the Full Stack Development with AI Career Program at SkillEcted. Built and deployed multiple live projects, including real client work, using React, Node.js, Java Spring Boot and Python FastAPI. Experienced in real-time systems with WebSockets, AI features using OpenAI and Gemini APIs, and shipping production-ready apps.",

  skills: [
    {
      category: "Languages",
      items: "Python, Java, TypeScript, JavaScript (ES6+), SQL",
    },
    {
      category: "Frontend",
      items: "React.js, Next.js, Redux Toolkit, HTML5, CSS3, Tailwind CSS, Responsive Design",
    },
    {
      category: "Backend",
      items: "Node.js, Express.js, Spring Boot, FastAPI, REST APIs, WebSockets, JWT Authentication",
    },
    {
      category: "Databases",
      items: "MongoDB, MySQL, PostgreSQL, ChromaDB",
    },
    {
      category: "AI / Applied LLM",
      items: "OpenAI API, Gemini API, RAG (ChromaDB, LangChain), Prompt/Schema Validation (Zod)",
    },
    {
      category: "Tools & Platforms",
      items: "Git, GitHub, Docker, Postman, Vercel, Render, Vite, VS Code",
    },
    {
      category: "Core Concepts",
      items: "OOP, Data Structures, DBMS, Operating Systems, Computer Networks, System Design",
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
        "Built a hyperlocal marketplace helping buyers discover nearby shops & place orders end to end for a real client.",
        "Implemented role-based auth, merchant inventory & geolocation distance discovery with Spring Boot + MongoDB.",
        "Replaced client polling with WebSocket push notifications for real-time order updates and concurrency controls.",
      ],
    },
    {
      title: "Interview AI",
      subtitle: "AI Career Coach & Structured Resume Generator",
      tech: ["React 19", "Express 5", "Gemini AI", "Puppeteer"],
      codeUrl: "https://github.com/VinayKumarMakvana/Interview-Plan",
      liveUrl: "https://interview-plan-blue.vercel.app/",
      bullets: [
        "Built an AI career coach that parses uploaded PDF resumes and generates personalized interview prep via Gemini API.",
        "Used Zod schema validation to guarantee structured AI outputs so the app never breaks on unpredictable responses.",
        "Added headless Puppeteer export to generate and download structured ATS PDF resumes with MongoDB history.",
      ],
    },
    {
      title: "BugMind AI",
      subtitle: "AI Code Analysis Platform & Cloud Web IDE",
      tech: ["Next.js", "FastAPI", "ChromaDB", "Semgrep"],
      codeUrl: "https://github.com/VinayKumarMakvana/bugmind-ai",
      liveUrl: "https://bugmind-ai.vercel.app/",
      bullets: [
        "Built a codebase scanner detecting bugs & security issues with full repository context instead of generic AI answers.",
        "Combined static scanners (Semgrep, Bandit) with a ChromaDB + LangChain RAG pipeline grounded in real code.",
        "Engineered an async Python FastAPI backend streaming results live (SSE) paired with a Monaco web editor.",
      ],
    },
    {
      title: "MCU BCA",
      subtitle: "University Academic Study Hub & Timed Exam Simulator",
      tech: ["React", "Redux Toolkit", "Clerk Auth", "PWA"],
      codeUrl: "https://github.com/VinayKumarMakvana?tab=repositories",
      liveUrl: "https://mcu-bca.vercel.app/",
      bullets: [
        "Built an academic hub for MCU BCA students with semester-wise notes, syllabus guides, practicals & exam simulator.",
        "Managed app state via Redux Toolkit, integrated Clerk authentication & shipped as an installable mobile PWA.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Rajrani College, Kota (Affiliated to MCU, Bhopal)",
      meta: "2025 – 2028 (Expected)  |  CGPA: 7.9 / 10",
    },
    {
      degree: "Senior Secondary (Class XII)",
      institution: "RBSE, Rajasthan",
      meta: "2025  |  Percentage: 87.4%",
    },
  ],

  /**
   * Synced automatically from src/data/certificates.ts so Portfolio & Resume stay identical.
   */
  certifications: certificatesData.map((cert) => ({
    name: cert.name,
    issuer: cert.issuer,
    meta: `Completed ${cert.issued} • 1-yr Program • ID: ${cert.serialNo}`,
    verifyUrl: cert.verifyUrl,
  })),

  /**
   * Technical Expertise & Profile Highlights (trimmed cleanly to fit 1 single line each).
   */
  expertiseHighlights: [
    "Coursework Focus: DSA, DBMS, MySQL, OS, Networks, Java, Python, Software Engineering, Cyber Security & Cloud.",
    "Applied AI & Backends: Schema-enforced LLM workflows (Zod/Pydantic), async Python FastAPI, Spring Boot & Docker.",
    "Developer Community & Reach: 1,600+ followers and 500+ connections on LinkedIn; 6+ shipped live web & AI builds.",
    "Global Collaboration Readiness: Open to worldwide remote Full-Stack roles, internships, and international relocation.",
  ],

  /**
   * Intentionally left empty per user preference ("DSA / Achievements khali rakho").
   */
  achievements: [],
};
