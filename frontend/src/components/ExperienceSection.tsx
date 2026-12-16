"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  FileText,
  Globe2,
  GraduationCap,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { experienceHighlights, siteProfile } from "@/data/portfolio";
import {
  RevealInView,
  ScrollRule,
  SpotlightCard,
} from "@/components/MotionPrimitives";

const clientEndorsements = [
  {
    project: "Zipflo Hyperlocal Marketplace",
    context: "Client Production Delivery • Java Spring Boot & React",
    quote:
      "Delivered complete buyer checkout, merchant inventory management, and live WebSocket order updates cleanly packaged in Docker.",
    scope: "End-to-End Full-Stack Ownership",
  },
  {
    project: "Anant Movies Studio",
    context: "Client Production Delivery • TypeScript & Three.js",
    quote:
      "Engineered a responsive cinematic portfolio and showreel showcase with reusable TypeScript UI modules and smooth 3D interactions.",
    scope: "Creative Frontend & Motion Delivery",
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="overflow-x-clip border-t border-[#231f1d]/10 bg-[#f8f5ef] py-10 text-[#1f1b18] transition-colors md:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Sticky Editorial Summary (5 Cols) */}
          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#9c6d22]">
              04 / DELIVERY &amp; GLOBAL READINESS
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold leading-none tracking-tight text-[#1f1b18] sm:text-5xl">
              <RevealInView>
                Built for{" "}
                <span className="font-editorial bg-gradient-to-r from-[#231f1d] via-[#9c6d22] to-[#c48f36] bg-clip-text pr-1 text-[1.06em] text-transparent">
                  Production
                </span>{" "}
                Teams.
              </RevealInView>
            </h2>
            <ScrollRule className="mt-5" />
            <p className="mt-4 text-sm leading-relaxed text-[#655a50] sm:text-base">
              Focused on shipping reliable full-stack systems for international
              product companies — prioritizing Python (FastAPI &amp; RAG AI)
              and Java (Spring Boot &amp; WebSockets) alongside crisp Next.js
              interfaces.
            </p>

            {/* Readiness & Education Cards */}
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-[#231f1d]/12 bg-[#efe9df] p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                  <Globe2 className="h-4 w-4 text-[#c48f36]" aria-hidden="true" />
                  Global Collaboration Readiness
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#1f1b18]">
                  Open to worldwide remote full-time roles, Full-Stack
                  internships, and international relocation across any country
                  or timezone.
                </p>
              </div>

              <div className="rounded-2xl border border-[#231f1d]/12 bg-[#efe9df] p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                  <GraduationCap
                    className="h-4 w-4 text-[#c48f36]"
                    aria-hidden="true"
                  />
                  Academic Foundation
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#1f1b18]">
                  {siteProfile.education.degree} ({siteProfile.education.period} •{" "}
                  {siteProfile.education.cgpa} CGPA)
                </p>
                <p className="mt-0.5 text-xs text-[#655a50]">
                  {siteProfile.education.university}
                </p>
                <p className="mt-2 border-t border-[#231f1d]/10 pt-2 text-xs text-[#655a50]">
                  Core: {siteProfile.education.coursework}.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href={siteProfile.resumeUrl}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#231f1d] px-6 py-3 text-xs font-semibold text-[#f8f5ef] transition-colors hover:bg-[#9c6d22] sm:w-auto"
              >
                <FileText className="h-4 w-4 text-[#d9ad5b]" aria-hidden="true" />
                View Printable ATS Resume
              </Link>
            </div>
          </div>

          {/* Right Deliverables Feed + Client Endorsements + Flagship Credential (7 Cols) */}
          <div className="min-w-0 space-y-7 lg:col-span-7">
            {/* Flagship Verified Certification Spotlight */}
            <SpotlightCard
              spotlightColor="rgba(217, 173, 91, 0.16)"
              className="rounded-3xl border border-[#c48f36]/40 bg-[#231f1d] p-5 text-[#f8f5ef] shadow-[0_18px_42px_-16px_rgba(35,31,29,0.45)] sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c48f36]/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#d9ad5b]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Flagship Credential
                </span>
                <span className="rounded-full border border-[#f8f5ef]/15 bg-[#181514] px-3 py-1 font-mono text-[11px] text-[#cfc6ba]">
                  Serial: {siteProfile.certifications[0].serialNo}
                </span>
              </div>

              <div className="mt-3.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-serif text-2xl font-bold tracking-tight text-[#f8f5ef] sm:text-3xl">
                    {siteProfile.certifications[0].name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[#d9ad5b]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Issued by {siteProfile.certifications[0].issuer} •{" "}
                    {siteProfile.certifications[0].period}
                  </p>
                </div>

                <a
                  href={siteProfile.certifications[0].verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#c48f36] px-4 py-2 text-xs font-bold text-[#181514] transition-colors hover:bg-[#f8f5ef]"
                >
                  Verify Certificate
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <ul className="mt-4 grid gap-2 border-t border-[#f8f5ef]/12 pt-4 text-xs text-[#cfc6ba] sm:grid-cols-3 sm:gap-3">
                {siteProfile.certifications[0].focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2 rounded-xl border border-[#f8f5ef]/10 bg-[#181514]/80 p-2.5"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d9ad5b]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <div className="divide-y divide-[#231f1d]/10 border-y border-[#231f1d]/10">
              {experienceHighlights.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 1, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#c48f36]/18 px-3 py-1 font-mono text-xs font-semibold text-[#7a5317]">
                      {item.period}
                    </span>
                    <span className="font-mono text-xs text-[#655a50]">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1f1b18]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#655a50] sm:text-base">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[#1f1b18]">
                    {item.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#9c6d22]"
                          aria-hidden="true"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>

            {/* Client Delivery Endorsements Strip */}
            <div>
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9c6d22]">
                CLIENT DELIVERY ENDORSEMENTS
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {clientEndorsements.map((card) => (
                  <SpotlightCard
                    key={card.project}
                    className="flex flex-col justify-between rounded-3xl border border-[#231f1d]/12 bg-[#efe9df] p-5 transition-colors hover:border-[#c48f36]"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <Quote
                          className="h-5 w-5 text-[#c48f36]"
                          aria-hidden="true"
                        />
                        <p className="mt-3 text-sm leading-relaxed text-[#1f1b18]">
                          &ldquo;{card.quote}&rdquo;
                        </p>
                      </div>
                      <div className="mt-4 border-t border-[#231f1d]/10 pt-3">
                        <p className="font-serif text-lg font-bold text-[#1f1b18]">
                          {card.project}
                        </p>
                        <p className="font-mono text-[11px] text-[#9c6d22]">
                          {card.scope}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
