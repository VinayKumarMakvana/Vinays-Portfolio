"use client";

import { useState, useEffect, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  GitBranch,
  Layers,
  X,
} from "lucide-react";
import {
  projectsData,
  siteProfile,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { RevealInView, ScrollRule } from "@/components/MotionPrimitives";

type FilterOption = "All" | ProjectCategory;

const filters: FilterOption[] = [
  "All",
  "Production Systems",
  "AI & LLM",
  "Client & Creative",
];

interface ProjectsProps {
  inspectedProject: ProjectItem | null;
  onInspectProject: (project: ProjectItem | null) => void;
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function Projects({
  inspectedProject,
  onInspectProject,
}: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [modalSlide, setModalSlide] = useState<{
    projectId: string;
    index: number;
  }>({ projectId: "", index: 0 });

  // Floating hover-reveal preview coordinates
  const previewX = useMotionValue(0);
  const previewY = useMotionValue(0);
  const smoothX = useSpring(previewX, { stiffness: 280, damping: 28 });
  const smoothY = useSpring(previewY, { stiffness: 280, damping: 28 });

  const handleListMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    previewX.set(e.clientX + 26);
    previewY.set(e.clientY - 115);
  };

  useEffect(() => {
    if (!inspectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onInspectProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectedProject, onInspectProject]);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  const activeSlideIndex =
    inspectedProject && modalSlide.projectId === inspectedProject.id
      ? modalSlide.index
      : 0;
  const modalImages = inspectedProject?.images ?? [];

  const countFor = (filter: FilterOption) =>
    filter === "All"
      ? projectsData.length
      : projectsData.filter((p) => p.category === filter).length;

  return (
    <section
      id="projects"
      className="overflow-x-clip border-t border-[#231f1d]/10 bg-[#f8f5ef] py-10 text-[#1f1b18] md:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#9c6d22]">
              01 / SELECTED FULL-STACK WORK
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold leading-none tracking-tight text-[#1f1b18] sm:text-5xl lg:text-6xl">
              <RevealInView>
                Production{" "}
                <span className="font-editorial bg-gradient-to-r from-[#231f1d] via-[#9c6d22] to-[#c48f36] bg-clip-text pr-1 text-[1.06em] text-transparent">
                  Projects
                </span>
              </RevealInView>
            </h2>
            <p className="mt-2.5 text-sm text-[#655a50]">
              Hover any row to preview the live product — click to inspect full
              architecture &amp; system flow.
            </p>
          </div>

          {/* Animated Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 self-start rounded-2xl border border-[#231f1d]/12 bg-[#efe9df] p-1.5 sm:rounded-full sm:p-1 md:self-auto"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? "text-[#f8f5ef]" : "text-[#655a50] hover:text-[#1f1b18]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="single-line-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#231f1d]"
                    />
                  )}
                  <span className="relative z-10">
                    {filter} ({countFor(filter)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <ScrollRule />

        {/* Single-Line Interactive Hover-Image Index */}
        <div
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredProject(null)}
          className="relative divide-y divide-[#231f1d]/10 border-b border-[#231f1d]/10"
        >
          {filteredProjects.map((project, idx) => {
            const isHovered = hoveredProject?.id === project.id;
            const isDimmed = hoveredProject !== null && !isHovered;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 1, y: 14, scale: 0.99 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.03,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredProject(project)}
                className={`group relative py-4 transition-all duration-300 sm:px-5 sm:py-5 ${
                  isHovered ? "bg-[#efe9df]/80" : ""
                } ${isDimmed ? "lg:opacity-45" : "opacity-100"}`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="project-row-indicator"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-0 hidden w-[3px] rounded-full bg-[#c48f36] lg:block"
                  />
                )}
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  {/* Left: Number + Title + Subtitle */}
                  <div className="flex min-w-0 items-baseline gap-3 sm:gap-5 lg:w-[44%]">
                    <span className="shrink-0 font-mono text-xs font-bold text-[#9c6d22]">
                      /{project.number}
                    </span>
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="text-left font-serif text-2xl font-bold leading-tight tracking-tight text-[#1f1b18] transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl cursor-pointer"
                      >
                        {project.title}
                      </button>
                      <p className="mt-0.5 text-sm text-[#655a50]">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Mobile Inline Preview Thumbnail */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#231f1d]/15 bg-[#231f1d] lg:hidden">
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 92vw, 480px"
                      className="object-cover object-top"
                    />
                  </div>

                  {/* Middle: Role & Key Stack Pills (Single Line on Desktop) */}
                  <div className="flex flex-wrap items-center gap-1.5 lg:w-[32%]">
                    <span className="rounded-full bg-[#c48f36]/18 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#7a5317]">
                      {project.badge}
                    </span>
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                          isHovered
                            ? "border-[#231f1d]/30 bg-[#f8f5ef] text-[#1f1b18]"
                            : "border-[#231f1d]/14 bg-[#efe9df] text-[#655a50]"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Right: Actions */}
                  <div className="flex flex-wrap items-center gap-2 lg:w-[26%] lg:justify-end">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#231f1d] px-4 py-2 text-xs font-semibold text-[#f8f5ef] transition-colors hover:bg-[#9c6d22] cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#d9ad5b]" aria-hidden="true" />
                      Architecture
                    </button>
                    <Link
                      href={`/projects/${project.id}`}
                      className="rounded-full border border-[#231f1d]/18 bg-[#efe9df] px-3.5 py-2 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36]"
                    >
                      Full Page
                    </Link>
                    {project.isRepoPublic && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} GitHub repository`}
                        title="GitHub Repository"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#231f1d]/18 bg-[#efe9df] text-[#1f1b18] hover:border-[#c48f36]"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live site for ${project.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#231f1d]/18 bg-[#efe9df] text-[#1f1b18] hover:border-[#c48f36]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom GitHub Link */}
        <div className="mt-6 flex justify-end">
          <a
            href={siteProfile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#9c6d22] hover:text-[#1f1b18]"
          >
            <Code2 className="h-4 w-4 text-[#c48f36]" aria-hidden="true" />
            Explore all source code on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Floating Hover-Reveal Preview Card (Desktop) */}
        <AnimatePresence>
          {hoveredProject && !inspectedProject && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.86 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ left: smoothX, top: smoothY }}
              className="pointer-events-none fixed z-40 hidden w-[340px] overflow-hidden rounded-2xl border-2 border-[#c48f36] bg-[#231f1d] p-2.5 shadow-2xl lg:block"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#181514]">
                <Image
                  src={hoveredProject.images[0]}
                  alt={hoveredProject.title}
                  fill
                  sizes="340px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-2.5 pb-1 font-mono text-[11px] text-[#f8f5ef]">
                <span className="font-semibold text-[#d9ad5b]">
                  {hoveredProject.badge}
                </span>
                <span className="opacity-85">Click row for architecture &rarr;</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Slide-Over Architectural Case Study Drawer */}
      <AnimatePresence>
        {inspectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onInspectProject(null)}
            className="fixed inset-0 z-[80] flex justify-end bg-[#181514]/65 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="drawer-case-study-title"
              className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-[#231f1d]/15 bg-[#efe9df] p-5 text-[#1f1b18] shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => onInspectProject(null)}
                aria-label="Close case study drawer"
                className="sticky top-0 z-20 float-right flex h-10 w-10 items-center justify-center rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] text-[#1f1b18] transition-colors hover:bg-[#231f1d] hover:text-[#f8f5ef] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-12">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#9c6d22]">
                  CASE STUDY #{inspectedProject.number} •{" "}
                  {inspectedProject.roleLabel}
                </p>
                <h3
                  id="drawer-case-study-title"
                  className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#1f1b18]"
                >
                  {inspectedProject.title}
                </h3>
                <p className="mt-1 font-serif text-xl text-[#655a50]">
                  {inspectedProject.subtitle}
                </p>
              </div>

              {modalImages.length > 0 && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-[#231f1d]/15 bg-[#f8f5ef]">
                  <div className="flex items-center justify-between border-b border-[#231f1d]/12 px-4 py-2">
                    <span className="font-mono text-xs text-[#655a50]">
                      {getHostname(inspectedProject.liveUrl)}
                    </span>
                    {modalImages.length > 1 && (
                      <div className="flex items-center gap-1.5">
                        {modalImages.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setModalSlide({
                                projectId: inspectedProject.id,
                                index: idx,
                              })
                            }
                            aria-label={`View screenshot ${idx + 1}`}
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] cursor-pointer ${
                              activeSlideIndex === idx
                                ? "bg-[#231f1d] font-bold text-[#f8f5ef]"
                                : "bg-[#efe9df] text-[#655a50] hover:text-[#1f1b18]"
                            }`}
                          >
                            0{idx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="relative aspect-[16/9] w-full bg-[#231f1d]">
                    <Image
                      src={modalImages[activeSlideIndex] ?? modalImages[0]}
                      alt={`${inspectedProject.title} view ${activeSlideIndex + 1}`}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] p-4">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#655a50]">
                    {inspectedProject.problem}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#231f1d] p-4 text-[#f8f5ef]">
                  <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#d9ad5b]">
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    System Architecture
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#f8f5ef]/90">
                    {inspectedProject.architectureSummary}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                  Request &amp; Data Pipeline
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {inspectedProject.architectureFlow.map((node, i) => (
                    <div
                      key={node.layer}
                      className="rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] p-3.5"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#9c6d22]">
                        0{i + 1}. {node.layer}
                      </span>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-[#1f1b18]">
                        {node.tech}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-[#655a50]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                    Engineering Trade-offs
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#655a50]">
                    {inspectedProject.tradeOffs.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c48f36]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                    Delivered Capabilities
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#1f1b18]">
                    {inspectedProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#9c6d22]"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-2.5 border-t border-[#231f1d]/15 pt-5 sm:flex-row">
                <a
                  href={inspectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#231f1d] px-6 py-3 text-sm font-semibold text-[#f8f5ef] hover:bg-[#9c6d22]"
                >
                  Open Live Production Site
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={`/projects/${inspectedProject.id}`}
                  onClick={() => onInspectProject(null)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#231f1d]/20 bg-[#f8f5ef] px-5 py-3 text-sm font-semibold text-[#1f1b18] hover:border-[#c48f36]"
                >
                  Full Page
                </Link>
                <a
                  href={inspectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#231f1d]/20 bg-[#f8f5ef] px-5 py-3 text-sm font-semibold text-[#1f1b18] hover:border-[#c48f36]"
                >
                  <Code2 className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
                  {inspectedProject.isRepoPublic ? "Source Repo" : "GitHub Profile"}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
