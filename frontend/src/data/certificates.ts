export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  enrolled: string;
  issued: string;
  period: string;
  status: string;
  serialNo: string;
  verifyUrl: string;
  image?: string;
  summary: string;
  skills: string[];
}

/**
 * Single source of truth for Certifications across Portfolio (#certificates) & Resume (/resume).
 * Drop a screenshot as `frontend/public/skillected-certificate.png` and set `image: "/skillected-certificate.png"` anytime.
 */
export const certificatesData: CertificateItem[] = [
  {
    id: "skillected-fullstack-ai",
    name: "Full-Stack Development with AI Career Program",
    issuer: "SkillEcted",
    enrolled: "December 2025",
    issued: "15 December 2026",
    period: "Dec 2025 – Dec 2026",
    status: "Issued • Verified",
    serialNo: "UJCEEBRC",
    verifyUrl:
      "https://www.skillected.com/share-certificate?serialno=UJCEEBRC",
    image: "/skillected-certificate.jpg",
    summary:
      "Completed comprehensive career training covering Full-Stack Web Engineering, async backend APIs, database modeling, and applied Generative AI systems.",
    skills: [
      "Full-Stack Web Engineering (React, Next.js, TypeScript)",
      "Backend APIs (Python FastAPI, Java Spring Boot, Node.js)",
      "Databases & Applied AI (MongoDB, PostgreSQL, LLMs & RAG)",
      "Dockerized Builds & Production Cloud Deployment",
    ],
  },
];
