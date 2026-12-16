import { NextResponse } from "next/server";
import { projectsData, siteProfile, stackGroups } from "@/data/portfolio";
import { articlesData } from "@/data/articles";

interface CopilotRequest {
  question?: string;
}

interface CopilotResponseBody {
  answer: string;
  needsDirectContact: boolean;
  mode: "llm" | "grounded" | "fallback";
}

const COPILOT_WINDOW_MS = 60_000;
const COPILOT_MAX_REQUESTS = 20;
const copilotRateLog = new Map<string, number[]>();

function isCopilotRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (copilotRateLog.get(ip) ?? []).filter(
    (t) => now - t < COPILOT_WINDOW_MS
  );
  if (hits.length >= COPILOT_MAX_REQUESTS) {
    copilotRateLog.set(ip, hits);
    return true;
  }
  hits.push(now);
  copilotRateLog.set(ip, hits);
  return false;
}

function resolveGroundedAnswer(question: string): CopilotResponseBody {
  const q = question.toLowerCase();

  if (
    q.includes("salary") ||
    q.includes("ctc") ||
    q.includes("lpa") ||
    q.includes("rate") ||
    q.includes("hourly") ||
    q.includes("budget") ||
    q.includes("phone") ||
    q.includes("number") ||
    q.includes("whatsapp") ||
    q.includes("personal") ||
    q.includes("age") ||
    q.includes("address") ||
    q.includes("notice")
  ) {
    return {
      answer:
        "For compensation expectations, notice period, contract rates, or confidential role details, please reach out directly via Email or WhatsApp below so Vinay can reply personally.",
      needsDirectContact: true,
      mode: "fallback",
    };
  }

  if (q.includes("zipflo")) {
    const zipflo = projectsData.find((p) => p.id === "zipflo");
    return {
      answer: `${zipflo?.title} (${zipflo?.liveUrl}) is a client hyperlocal marketplace built with React + Vite, Java Spring Boot, MongoDB, WebSockets, and Docker. Architecture highlight: ${zipflo?.architectureSummary}`,
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (q.includes("bugmind")) {
    const bugmind = projectsData.find((p) => p.id === "bugmind-ai");
    return {
      answer: `${bugmind?.title} (${bugmind?.liveUrl}) combines Next.js 16 + Monaco Editor with a Python FastAPI backend using Semgrep, Bandit & Pylint static scanners, ChromaDB + LangChain RAG retrieval, Async Motor (MongoDB), sandboxed execution, and GitHub webhooks. Source: ${bugmind?.githubUrl}`,
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (q.includes("interview")) {
    const iv = projectsData.find((p) => p.id === "interview-ai");
    return {
      answer: `${iv?.title} (${iv?.liveUrl}) pairs React 19 + Vite with Express 5, Multer + pdf-parse resume extraction, Zod-enforced @google/genai schemas, JWT token blacklisting, and headless Puppeteer PDF export. Source: ${iv?.githubUrl}`,
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (q.includes("mcu") || q.includes("vynora") || q.includes("anant")) {
    return {
      answer:
        "Other builds include MCU BCA (React, Redux Toolkit, Clerk), Vynora Pvt. (Next.js 14, TypeScript, Three.js, Nodemailer /api/contact & /api/apply), and Anant Movies (React 19, TypeScript, Vite 8, Tailwind v4, React Three Fiber).",
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (
    q.includes("python") ||
    q.includes("fastapi") ||
    q.includes("rag") ||
    q.includes("chromadb") ||
    q.includes("ai") ||
    q.includes("llm")
  ) {
    return {
      answer:
        "Python (FastAPI) is Vinay's #1 backend focus. He uses FastAPI async pipelines, Pydantic validation, ChromaDB vector retrieval (RAG), OpenAI/Gemini APIs, and concurrency-safe rate limiting—featured in BugMind AI and his technical writing at /writing/fastapi-chromadb-rag-code-triage.",
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (
    q.includes("java") ||
    q.includes("spring") ||
    q.includes("websocket") ||
    q.includes("backend")
  ) {
    return {
      answer:
        "Vinay prioritizes Python (FastAPI) first and Java (Spring Boot) second for backend engineering, along with Node.js/Express. For Zipflo, he engineered a containerized Java Spring Boot + WebSockets + MongoDB backend for live order synchronization.",
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (
    q.includes("frontend") ||
    q.includes("react") ||
    q.includes("next") ||
    q.includes("typescript") ||
    q.includes("stack") ||
    q.includes("skill") ||
    q.includes("database") ||
    q.includes("docker")
  ) {
    const stackText = stackGroups
      .map((g) => `${g.title}: ${g.items.join(", ")}`)
      .join(" | ");
    return {
      answer: `Full-Stack capabilities — ${stackText}.`,
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (
    q.includes("remote") ||
    q.includes("world") ||
    q.includes("country") ||
    q.includes("intern") ||
    q.includes("uk") ||
    q.includes("us") ||
    q.includes("relocat") ||
    q.includes("avail") ||
    q.includes("time") ||
    q.includes("location")
  ) {
    return {
      answer:
        "Vinay is based in India (IST) and is open to working with teams in any country worldwide — across full-time Full-Stack roles, internships, global remote collaboration (any timezone overlap), and international relocation.",
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("bca") ||
    q.includes("study") ||
    q.includes("college") ||
    q.includes("university") ||
    q.includes("certif") ||
    q.includes("dsa") ||
    q.includes("algorithm")
  ) {
    return {
      answer: `Vinay is pursuing a ${siteProfile.education.degree} (${siteProfile.education.period}, ${siteProfile.education.cgpa} CGPA) at ${siteProfile.education.university}, and holds a verified ${siteProfile.certifications[0].name} certificate from ${siteProfile.certifications[0].issuer} (Enrolled Dec 2025, Issued Dec 2026 • Serial: ${siteProfile.certifications[0].serialNo}, verify at ${siteProfile.certifications[0].verifyUrl}).`,
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  if (
    q.includes("resume") ||
    q.includes("cv") ||
    q.includes("blog") ||
    q.includes("writing") ||
    q.includes("article") ||
    q.includes("github") ||
    q.includes("contact") ||
    q.includes("hire") ||
    q.includes("call")
  ) {
    return {
      answer: `You can inspect Vinay's printable ATS Resume at /resume, read his ${articlesData.length} architecture articles at /writing, view live repositories at ${siteProfile.github}, or reach out directly via WhatsApp, Email, or the Contact form below.`,
      needsDirectContact: false,
      mode: "grounded",
    };
  }

  return {
    answer:
      "I don't have a specific verified answer for that question in Vinay's portfolio data. For accurate details, please email him directly or message on WhatsApp using the buttons below!",
    needsDirectContact: true,
    mode: "fallback",
  };
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isCopilotRateLimited(clientIp)) {
      return NextResponse.json(
        {
          answer:
            "Too many rapid questions. Please wait a minute or reach out via Email / WhatsApp.",
          needsDirectContact: true,
          mode: "fallback",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as CopilotRequest;
    const question =
      typeof body.question === "string" ? body.question.trim() : "";

    if (!question) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    if (question.length > 500) {
      return NextResponse.json(
        { error: "Question must be under 500 characters." },
        { status: 400 }
      );
    }

    const portfolioContext = JSON.stringify({
      profile: {
        name: siteProfile.name,
        title: siteProfile.title,
        availability: siteProfile.availability,
        email: siteProfile.email,
        primaryBackend: "Python (FastAPI, AsyncIO, ChromaDB RAG, AI Agents)",
        secondaryBackend: "Java 21+ (Spring Boot, WebSockets, REST APIs)",
        frontend: "React 19, Next.js 16, TypeScript, Tailwind CSS",
        databases: "PostgreSQL, MongoDB, MySQL, Redis, ChromaDB",
        education: siteProfile.education,
        certifications: siteProfile.certifications,
      },
      projects: projectsData.map((p) => ({
        title: p.title,
        subtitle: p.subtitle,
        role: p.roleLabel,
        architecture: p.architectureSummary,
        tradeOffs: p.tradeOffs,
        tech: p.tech,
        liveUrl: p.liveUrl,
      })),
      articles: articlesData.map((a) => ({
        title: a.title,
        category: a.category,
        url: `/writing/${a.slug}`,
      })),
    });

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          signal: AbortSignal.timeout(12000),
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: `You are Vinay Kumar Makvana's portfolio assistant for global technical recruiters and hiring teams worldwide.
Rules:
1. Answer strictly using the verified portfolio JSON below (never invent metrics, salary numbers, or private details).
2. If the question asks for something not covered in the JSON (such as salary/rate, notice period, personal contact, visa specifics, or custom project quotes), reply in 1-2 polite sentences AND include the exact token [DIRECT_CONTACT] at the end so the UI shows Email & WhatsApp buttons.

Portfolio JSON: ${portfolioContext}`,
                },
              ],
            },
            contents: [
              {
                role: "user",
                parts: [{ text: question }],
              },
            ],
          }),
        }
      );

      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{
            content?: { parts?: Array<{ text?: string }> };
          }>;
        };
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (rawText) {
          const needsDirectContact = rawText.includes("[DIRECT_CONTACT]");
          const cleanAnswer = rawText.replace("[DIRECT_CONTACT]", "").trim();
          return NextResponse.json({
            answer: cleanAnswer,
            needsDirectContact,
            mode: "llm",
          });
        }
      }
    }

    return NextResponse.json(resolveGroundedAnswer(question));
  } catch {
    return NextResponse.json({
      answer:
        "I couldn't process that automatically. Please email Vinay directly or reach out on WhatsApp below!",
      needsDirectContact: true,
      mode: "fallback",
    });
  }
}
