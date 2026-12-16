"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Globe2, X } from "lucide-react";
import { useRecruiterMode } from "./RecruiterModeContext";
import { projectsData, siteProfile } from "@/data/portfolio";

export function RecruiterBriefModal() {
  const { isRecruiterMode, toggleRecruiterMode } = useRecruiterMode();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isRecruiterMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggleRecruiterMode();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isRecruiterMode, toggleRecruiterMode]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteProfile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isRecruiterMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleRecruiterMode}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#181514]/65 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="recruiter-brief-title"
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#231f1d]/15 bg-[#efe9df] p-6 text-[#1f1b18] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={toggleRecruiterMode}
              aria-label="Close Recruiter Brief"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] text-[#1f1b18] transition-colors hover:bg-[#231f1d] hover:text-[#f8f5ef] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#c48f36] px-3 py-1 font-mono text-xs font-bold text-[#181514]">
                45-SECOND EXECUTIVE BRIEF
              </span>
              <h2
                id="recruiter-brief-title"
                className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1f1b18] sm:text-4xl"
              >
                {siteProfile.name}{" "}
                <span className="text-[#9c6d22]">— Full-Stack Developer</span>
              </h2>
              <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#655a50]">
                <Globe2 className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
                {siteProfile.availability}
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                  Primary Stack
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#1f1b18]">
                  Python (FastAPI), Java (Spring Boot), React / Next.js, TypeScript
                </p>
              </div>
              <div className="rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                  Data &amp; AI
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#1f1b18]">
                  MongoDB, PostgreSQL, MySQL, OpenAI &amp; Google Gemini APIs
                </p>
              </div>
              <div className="rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                  Study &amp; Certification
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#1f1b18]">
                  BCA (7.9 CGPA, MCU Bhopal) • SkillEcted AI Program
                </p>
                <a
                  href={siteProfile.certifications[0].verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#9c6d22] underline underline-offset-2 hover:text-[#1f1b18]"
                >
                  Verify Cert ({siteProfile.certifications[0].serialNo})
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                Flagship Builds
              </p>
              {projectsData.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] p-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#9c6d22]">
                        #{proj.number}
                      </span>
                      <span className="font-serif text-xl font-bold text-[#1f1b18]">
                        {proj.title}
                      </span>
                      <span className="rounded-full bg-[#c48f36]/18 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#7a5317]">
                        {proj.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#655a50]">{proj.subtitle}</p>
                  </div>
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#231f1d] px-3.5 py-1.5 text-xs font-semibold text-[#f8f5ef] hover:bg-[#9c6d22]"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-[#231f1d]/12 pt-5 sm:flex-row">
              <Link
                href={siteProfile.resumeUrl}
                onClick={toggleRecruiterMode}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#231f1d] px-5 py-3 text-xs font-semibold text-[#f8f5ef] hover:bg-[#9c6d22]"
              >
                <FileText className="h-4 w-4 text-[#d9ad5b]" aria-hidden="true" />
                Open Printable ATS Resume
              </Link>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] px-5 py-3 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
                    Copied {siteProfile.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
