"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, Printer } from "lucide-react";
import { projectsData, siteProfile, stackGroups } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#efe9df] px-4 py-10 text-[#1f1b18] print:bg-white print:p-0 print:text-black sm:px-6">
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] px-4 py-2 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36]"
        >
          <ArrowLeft className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <div className="flex items-center gap-2.5">
          <a
            href="https://docs.google.com/document/d/1cW0W3FaR0ImNqtcg4APJV6QT8t3alWRQ/view"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] px-4 py-2 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36]"
          >
            Google Doc View
            <ExternalLink className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#231f1d] px-5 py-2 text-xs font-semibold text-[#f8f5ef] hover:bg-[#9c6d22] cursor-pointer"
          >
            <Printer className="h-4 w-4 text-[#d9ad5b]" aria-hidden="true" />
            Save / Print PDF
          </button>
        </div>
      </div>

      <article className="mx-auto max-w-4xl rounded-3xl border border-[#231f1d]/12 bg-[#f8f5ef] p-6 shadow-xl print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-6 print:shadow-none sm:p-10">
        <header className="border-b border-[#231f1d]/12 pb-5 print:border-gray-300">
          <h1 className="font-serif text-4xl font-bold text-[#1f1b18] print:text-black">
            {siteProfile.name}
          </h1>
          <p className="mt-1 text-base font-semibold text-[#9c6d22] print:text-gray-800">
            Full-Stack Developer — Web Systems, Real-Time Backends &amp; Applied AI
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#655a50] print:text-gray-700">
            <span>{siteProfile.email}</span>
            <span>github.com/{siteProfile.githubUsername}</span>
            <span>Open to Worldwide Remote, Internships &amp; Global Relocation</span>
          </p>
        </header>

        <section className="mt-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#9c6d22] print:text-gray-900">
            Summary
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#655a50] print:text-gray-800">
            Full-Stack Developer experienced in building end-to-end production
            web applications across type-safe React/Next.js, TypeScript, async
            Python FastAPI, Java Spring Boot, and Node.js. Proven record
            shipping RESTful &amp; real-time WebSocket APIs, Retrieval-Augmented
            Generation (RAG) developer tooling with ChromaDB, schema-validated
            LLM workflows (Pydantic/Zod), and containerized Docker deployments.
          </p>
        </section>

        <section className="mt-5">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#9c6d22] print:text-gray-900">
            Technical Stack
          </h2>
          <div className="mt-2 space-y-1.5 text-sm text-[#655a50] print:text-gray-800">
            {stackGroups.map((group) => (
              <p key={group.id}>
                <strong className="text-[#1f1b18] print:text-black">
                  {group.title}:
                </strong>{" "}
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#9c6d22] print:text-gray-900">
            Client Deliveries &amp; Production Systems
          </h2>
          <div className="mt-3 space-y-4">
            {projectsData.slice(0, 4).map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-[#1f1b18] print:text-black">
                    {proj.title} — {proj.subtitle}
                  </h3>
                  <span className="font-mono text-xs text-[#9c6d22] print:text-gray-700">
                    {proj.tech.join(" • ")}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-[#655a50] print:text-gray-700">
                  {proj.roleLabel} | {proj.liveUrl}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#655a50] print:text-gray-800">
                  <li>{proj.architectureSummary}</li>
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 border-t border-[#231f1d]/12 pt-4 print:border-gray-300">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#9c6d22] print:text-gray-900">
            Education &amp; Certifications
          </h2>
          <p className="mt-1.5 text-sm text-[#1f1b18] print:text-black">
            <strong>{siteProfile.education.degree}</strong> ({siteProfile.education.period} •{" "}
            {siteProfile.education.status}) — {siteProfile.education.university}
          </p>
          <p className="mt-1 text-sm text-[#1f1b18] print:text-black">
            <strong>Certification:</strong> {siteProfile.certifications[0].name} (
            {siteProfile.certifications[0].period} • {siteProfile.certifications[0].status})
          </p>
          <p className="mt-1 text-xs text-[#655a50] print:text-gray-700">
            Coursework: {siteProfile.education.coursework}.
          </p>
        </section>
      </article>
    </div>
  );
}
