"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Settings,
  Trophy,
  User,
} from "lucide-react";
import { resumeData } from "@/data/resume";

function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export default function ResumePage() {
  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#efe9df] px-3 py-6 text-[#1f1b18] print:min-h-0 print:bg-white print:p-0 print:text-black sm:px-6 sm:py-8">
      {/* Non-Printable Top Action Toolbar */}
      <div className="mx-auto mb-5 flex max-w-[850px] flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] px-4 py-2 text-xs font-semibold text-[#1f1b18] transition-colors hover:border-[#c48f36]"
        >
          <ArrowLeft className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <span className="hidden font-mono text-[11px] text-[#655a50] sm:inline">
            Prints &amp; downloads cleanly in crisp B&amp;W 1-page ATS format
          </span>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 rounded-full bg-[#231f1d] px-5 py-2.5 text-xs font-semibold text-[#f8f5ef] shadow-md transition-colors hover:bg-[#9c6d22] cursor-pointer"
          >
            <Download className="h-4 w-4 text-[#d9ad5b]" aria-hidden="true" />
            Download Resume (B&amp;W PDF)
          </button>
        </div>
      </div>

      {/* A4 Sheet Container — Portfolio Palette on Screen, Pure Monochrome B&W on Print/PDF */}
      <article className="mx-auto max-w-[850px] rounded-2xl border border-[#231f1d]/15 bg-[#ffffff] p-5 shadow-xl print:max-w-none print:rounded-none print:border-0 print:bg-white print:px-[8.5mm] print:py-[9.5mm] print:shadow-none sm:p-8">
        {/* 1. HEADER */}
        <header className="flex flex-col justify-between gap-4 border-b border-[#231f1d]/20 pb-3.5 print:flex-row print:items-start print:gap-4 print:border-black/40 print:pb-3 sm:flex-row sm:items-start">
          {/* Left Identity */}
          <div className="border-l-4 border-[#9c6d22] pl-3.5 print:border-black">
            <h1 className="font-serif text-3xl font-extrabold tracking-tight text-[#1f1b18] print:text-[26px] print:leading-tight print:text-black sm:text-4xl">
              {resumeData.header.name}
            </h1>
            <p className="mt-0.5 text-sm font-bold text-[#9c6d22] print:text-[13px] print:text-black sm:text-base">
              {resumeData.header.title}
            </p>
            <p className="mt-1.5 text-xs italic text-[#655a50] print:mt-1 print:text-[11px] print:text-neutral-700">
              {resumeData.header.tagline}
            </p>
          </div>

          {/* Right Contact Rows */}
          <div className="grid shrink-0 gap-1 text-xs text-[#1f1b18] print:gap-0.5 print:text-[10.5px] print:text-black">
            <a
              href={`mailto:${resumeData.header.email}`}
              className="flex items-center gap-2 hover:text-[#9c6d22] print:no-underline"
            >
              <Mail
                className="h-3.5 w-3.5 shrink-0 text-[#9c6d22] print:text-black"
                aria-hidden="true"
              />
              <span>{resumeData.header.email}</span>
            </a>
            <a
              href={`tel:${resumeData.header.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 hover:text-[#9c6d22] print:no-underline"
            >
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-[#9c6d22] print:text-black"
                aria-hidden="true"
              />
              <span>{resumeData.header.phone}</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#9c6d22] print:text-black"
                aria-hidden="true"
              />
              <span>{resumeData.header.location}</span>
            </div>
            <a
              href={resumeData.header.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 underline decoration-[#c48f36]/60 underline-offset-2 hover:text-[#9c6d22] print:decoration-black/50"
            >
              <LinkedInMark
                className="h-3.5 w-3.5 shrink-0 text-[#9c6d22] print:text-black"
              />
              <span>{resumeData.header.linkedinLabel}</span>
            </a>
            <a
              href={resumeData.header.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 underline decoration-[#c48f36]/60 underline-offset-2 hover:text-[#9c6d22] print:decoration-black/50"
            >
              <GitHubMark
                className="h-3.5 w-3.5 shrink-0 text-[#9c6d22] print:text-black"
              />
              <span>{resumeData.header.githubLabel}</span>
            </a>
            <a
              href={resumeData.header.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 underline decoration-[#c48f36]/60 underline-offset-2 hover:text-[#9c6d22] print:decoration-black/50"
            >
              <Globe
                className="h-3.5 w-3.5 shrink-0 text-[#9c6d22] print:text-black"
                aria-hidden="true"
              />
              <span>{resumeData.header.portfolioUrl}</span>
            </a>
          </div>
        </header>

        {/* 2. PROFESSIONAL SUMMARY */}
        <section className="mt-3.5 print:mt-3">
          <div className="flex items-center gap-2 border-b border-[#231f1d]/25 pb-1 print:border-black">
            <User
              className="h-3.5 w-3.5 text-[#9c6d22] print:text-black"
              aria-hidden="true"
            />
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231f1d] print:text-[11px] print:text-black">
              Professional Summary
            </h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#423932] print:mt-1.5 print:text-[9.6px] print:leading-[1.44] print:text-black sm:text-[13px]">
            {resumeData.summary}
          </p>
        </section>

        {/* 3. TECHNICAL SKILLS */}
        <section className="mt-3.5 print:mt-3">
          <div className="flex items-center gap-2 border-b border-[#231f1d]/25 pb-1 print:border-black">
            <Settings
              className="h-3.5 w-3.5 text-[#9c6d22] print:text-black"
              aria-hidden="true"
            />
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231f1d] print:text-[11px] print:text-black">
              Technical Skills
            </h2>
          </div>

          <div className="mt-2 space-y-1 print:mt-1.5 print:space-y-1">
            {resumeData.skills.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-1 gap-1 text-xs print:grid-cols-[125px_1fr] print:items-center print:gap-2 print:text-[10.5px] sm:grid-cols-[140px_1fr] sm:items-center sm:gap-2.5"
              >
                <span className="inline-block w-fit rounded bg-[#efe9df] px-2.5 py-0.5 text-[11px] font-bold text-[#231f1d] print:w-full print:border print:border-neutral-300 print:bg-neutral-100 print:px-2 print:py-[1px] print:text-[10px] print:text-black sm:w-full">
                  {row.category}
                </span>
                <div className="flex items-start gap-2 text-[#2d2724] print:text-black">
                  <span
                    aria-hidden="true"
                    className="hidden text-[#9c6d22]/50 print:inline print:text-black/40 sm:inline"
                  >
                    |
                  </span>
                  <span>{row.items}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. PROJECTS */}
        <section className="mt-3.5 print:mt-3">
          <div className="flex items-center gap-2 border-b border-[#231f1d]/25 pb-1 print:border-black">
            <Layers
              className="h-3.5 w-3.5 text-[#9c6d22] print:text-black"
              aria-hidden="true"
            />
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231f1d] print:text-[11px] print:text-black">
              Projects
            </h2>
          </div>

          <div className="mt-2 space-y-2.5 print:mt-1.5 print:space-y-2.5">
            {resumeData.projects.map((proj) => (
              <div key={proj.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 print:flex-nowrap">
                  <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1 print:flex-nowrap">
                    <h3 className="text-[13px] font-bold text-[#1f1b18] print:shrink-0 print:text-[10px] print:text-black">
                      <span className="text-[#9c6d22] print:text-black">
                        {proj.title}
                      </span>{" "}
                      <span className="font-semibold text-[#1f1b18] print:text-black">
                        – {proj.subtitle}
                      </span>
                    </h3>
                    <div className="flex flex-wrap items-center gap-1 print:shrink-0 print:flex-nowrap print:gap-0.5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-[#efe9df] px-1.5 py-0.5 text-[10px] font-medium text-[#231f1d] print:border print:border-neutral-300 print:bg-neutral-100 print:px-1 print:py-0 print:text-[7.75px] print:text-black"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-semibold text-[#9c6d22] print:text-[9.5px] print:text-black">
                    <a
                      href={proj.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 underline underline-offset-2 hover:text-[#231f1d] print:text-black"
                    >
                      <GitHubMark className="h-2.5 w-2.5" />
                      Code
                    </a>
                    <span className="text-[#231f1d]/30 print:text-black/40">
                      |
                    </span>
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 underline underline-offset-2 hover:text-[#231f1d] print:text-black"
                    >
                      <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                      Live
                    </a>
                  </div>
                </div>

                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-snug text-[#423932] print:mt-1 print:space-y-0.5 print:pl-3.5 print:text-[9.5px] print:leading-[1.38] print:text-black">
                  {proj.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5. TWO-COLUMN SPLIT: EDUCATION (LEFT) | CERTIFICATIONS (RIGHT) */}
        <section className="mt-3.5 grid gap-5 print:mt-3 print:grid-cols-2 print:gap-5 md:grid-cols-2 md:gap-6">
          {/* Left: Education */}
          <div>
            <div className="flex items-center gap-2 border-b border-[#231f1d]/25 pb-1 print:border-black">
              <GraduationCap
                className="h-3.5 w-3.5 text-[#9c6d22] print:text-black"
                aria-hidden="true"
              />
              <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231f1d] print:text-[11px] print:text-black">
                Education
              </h2>
            </div>

            <div className="mt-2 space-y-2 print:mt-1.5 print:space-y-2">
              {resumeData.education.map((edu) => (
                <div key={edu.degree} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9c6d22] print:bg-black"
                  />
                  <div className="text-xs leading-snug print:text-[10.5px] print:leading-snug">
                    <p className="font-bold text-[#1f1b18] print:text-black">
                      {edu.degree}
                    </p>
                    <p className="text-[#423932] print:text-black">
                      {edu.institution}
                    </p>
                    <p className="font-medium text-[#655a50] print:text-neutral-700">
                      {edu.meta}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Certifications */}
          <div className="print:border-l print:border-black/20 print:pl-4 md:border-l md:border-[#231f1d]/12 md:pl-5">
            <div className="flex items-center gap-2 border-b border-[#231f1d]/25 pb-1 print:border-black">
              <Award
                className="h-3.5 w-3.5 text-[#9c6d22] print:text-black"
                aria-hidden="true"
              />
              <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231f1d] print:text-[11px] print:text-black">
                Certifications
              </h2>
            </div>

            <ul className="mt-2 space-y-1.5 text-xs leading-snug print:mt-1.5 print:space-y-1.5 print:text-[10.5px] print:leading-snug">
              {resumeData.certifications.map((cert) => (
                <li
                  key={cert.name}
                  className="flex items-start justify-between gap-2"
                >
                  <div className="flex min-w-0 items-start gap-1.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9c6d22] print:bg-black"
                    />
                    <span className="leading-snug">
                      <strong className="font-bold text-[#1f1b18] print:text-black">
                        {cert.name}
                      </strong>{" "}
                      <span className="text-[#655a50] print:text-neutral-700">
                        – {cert.issuer}
                        {cert.meta ? ` (${cert.meta})` : ""}
                      </span>
                    </span>
                  </div>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold text-[#9c6d22] underline underline-offset-2 hover:text-[#231f1d] print:text-[9.5px] print:text-black"
                  >
                    Link
                    <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. TECHNICAL EXPERTISE & ADDITIONAL HIGHLIGHTS */}
        {resumeData.expertiseHighlights.length > 0 && (
          <section className="mt-3.5 print:mt-3">
            <div className="flex items-center gap-2 border-b border-[#231f1d]/25 pb-1 print:border-black">
              <CheckCircle2
                className="h-3.5 w-3.5 text-[#9c6d22] print:text-black"
                aria-hidden="true"
              />
              <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231f1d] print:text-[11px] print:text-black">
                Technical Expertise &amp; Highlights
              </h2>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-snug text-[#423932] print:mt-1.5 print:space-y-1 print:pl-3.5 print:text-[9.5px] print:leading-[1.38] print:text-black">
              {resumeData.expertiseHighlights.map((item) => {
                const colonIdx = item.indexOf(":");
                const lead = colonIdx !== -1 ? item.slice(0, colonIdx + 1) : "";
                const rest = colonIdx !== -1 ? item.slice(colonIdx + 1) : item;
                return (
                  <li key={item}>
                    {lead && (
                      <strong className="font-semibold text-[#1f1b18] print:text-black">
                        {lead}
                      </strong>
                    )}
                    {rest}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* 7. OPTIONAL ACHIEVEMENTS & ACTIVITIES (renders automatically when entries are added in src/data/resume.ts) */}
        {resumeData.achievements.length > 0 && (
          <section className="mt-4 print:mt-2.5">
            <div className="flex items-center gap-2 border-b border-[#231f1d]/25 pb-1 print:border-black">
              <Trophy
                className="h-3.5 w-3.5 text-[#9c6d22] print:text-black"
                aria-hidden="true"
              />
              <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#231f1d] print:text-[11px] print:text-black">
                Achievements &amp; Activities
              </h2>
            </div>
            <ul className="mt-2 list-disc space-y-0.5 pl-5 text-xs leading-snug text-[#423932] print:mt-1.5 print:text-[10.5px] print:text-black">
              {resumeData.achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
