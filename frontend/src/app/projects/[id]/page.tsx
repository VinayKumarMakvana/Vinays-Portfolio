import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  GitBranch,
} from "lucide-react";
import { projectsData } from "@/data/portfolio";

export function generateStaticParams() {
  return projectsData.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#efe9df] text-[#1f1b18]">
      {/* Top Bar */}
      <header className="border-b border-[#231f1d]/12 bg-[#efe9df]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] px-4 py-2 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
            All Case Studies
          </Link>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] px-4 py-2 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36]"
            >
              <Code2 className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#231f1d] px-5 py-2 text-xs font-semibold text-[#f8f5ef] hover:bg-[#9c6d22]"
            >
              Live Site
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
        {/* Title Block */}
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9c6d22]">
          CASE STUDY #{project.number} • {project.roleLabel}
        </p>
        <h1 className="mt-3 font-serif text-5xl font-bold leading-none tracking-tight text-[#1f1b18] sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-2 font-serif text-2xl text-[#655a50]">
          {project.subtitle}
        </p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#655a50] sm:text-lg">
          {project.description}
        </p>

        {/* Tech Strip */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[#231f1d]/14 bg-[#f8f5ef] px-3.5 py-1 font-mono text-xs font-medium text-[#1f1b18]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Hero Visual */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#231f1d]/18 bg-[#231f1d] shadow-2xl">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={project.images[0]}
              alt={project.title}
              fill
              priority
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Problem & Architecture */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#231f1d]/12 bg-[#f8f5ef] p-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
              01 / Problem Statement
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#655a50]">
              {project.problem}
            </p>
          </div>
          <div className="rounded-3xl bg-[#231f1d] p-7 text-[#f8f5ef]">
            <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#d9ad5b]">
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              02 / System Architecture
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#f8f5ef]/90">
              {project.architectureSummary}
            </p>
          </div>
        </div>

        {/* Pipeline Nodes */}
        <section className="mt-12">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
            03 / Request &amp; Data Pipeline
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.architectureFlow.map((node, i) => (
              <div
                key={node.layer}
                className="rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] p-5"
              >
                <span className="font-mono text-xs font-bold text-[#9c6d22]">
                  0{i + 1}. {node.layer}
                </span>
                <p className="mt-1 font-mono text-sm font-semibold text-[#1f1b18]">
                  {node.tech}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#655a50]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Trade-offs & Capabilities */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#231f1d]/12 bg-[#f8f5ef] p-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
              04 / Engineering Trade-offs
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#655a50]">
              {project.tradeOffs.map((tradeOff) => (
                <li key={tradeOff} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c48f36]" />
                  <span>{tradeOff}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#231f1d]/12 bg-[#f8f5ef] p-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
              05 / Delivered Capabilities
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#1f1b18]">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9c6d22]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Additional Screenshots */}
        {project.images.length > 1 && (
          <section className="mt-12">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
              06 / Interface Gallery
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {project.images.slice(1).map((img, idx) => (
                <div
                  key={img}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#231f1d]/15 bg-[#231f1d]"
                >
                  <Image
                    src={img}
                    alt={`${project.title} gallery ${idx + 2}`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
