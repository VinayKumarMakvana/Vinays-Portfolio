"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Eye,
  FileText,
  GitBranch,
  Globe2,
  GraduationCap,
  Layers,
} from "lucide-react";
import { projectsData, siteProfile, type ProjectItem } from "@/data/portfolio";
import {
  CountUpMetric,
  Magnetic,
  RevealLine,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { HeroCanvas } from "@/components/HeroCanvas";

interface HeroProps {
  onInspectProject: (project: ProjectItem) => void;
}

const spotlightSystems = [projectsData[1], projectsData[5], projectsData[0]];

export function Hero({ onInspectProject }: HeroProps) {
  const [selectedId, setSelectedId] = useState(spotlightSystems[0].id);
  const [copied, setCopied] = useState(false);
  const [utcTime, setUtcTime] = useState<string>("");
  const [isDesktop, setIsDesktop] = useState(false);
  const [liveGithub, setLiveGithub] = useState<{
    publicRepos: number | null;
    languages: string[];
    loaded: boolean;
  }>({
    publicRepos: null,
    languages: [],
    loaded: false,
  });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.75]);

  const scrollVelocity = useVelocity(scrollY);
  const rawSkew = useTransform(scrollVelocity, [-1800, 1800], [-4, 4]);
  const smoothSkew = useSpring(rawSkew, { stiffness: 220, damping: 28 });

  const showcaseRef = useRef<HTMLDivElement>(null);
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 24 });

  const handleShowcaseMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || !showcaseRef.current) return;
    const rect = showcaseRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(px * 4.5);
    rawTiltX.set(-py * 3.5);
    showcaseRef.current.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    showcaseRef.current.style.setProperty("--sy", `${e.clientY - rect.top}px`);
    showcaseRef.current.style.setProperty("--sheen", "1");
  };

  const handleShowcaseMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
    showcaseRef.current?.style.setProperty("--sheen", "0");
  };

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const syncDesktop = () => setIsDesktop(mq.matches);
    syncDesktop();
    mq.addEventListener("change", syncDesktop);
    return () => mq.removeEventListener("change", syncDesktop);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const ist = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
      });
      const gmt = now.toLocaleTimeString("en-GB", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
      });
      setUtcTime(`IST ${ist} • UTC ${gmt}`);
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let active = true;
    const loadLiveGithub = async () => {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("GitHub API unavailable");
        const data = (await res.json()) as {
          ok?: boolean;
          user?: {
            public_repos?: number | null;
          };
          repos?: Array<{
            language?: string | null;
          }>;
        };
        if (active && data.ok) {
          const detectedLangs = Array.from(
            new Set(
              (data.repos ?? [])
                .map((r) => r.language)
                .filter((lang): lang is string => Boolean(lang))
            )
          ).slice(0, 3);
          setLiveGithub({
            publicRepos:
              typeof data.user?.public_repos === "number"
                ? data.user.public_repos
                : null,
            languages: detectedLangs,
            loaded: true,
          });
        } else if (active) {
          setLiveGithub((prev) => ({ ...prev, loaded: true }));
        }
      } catch {
        if (active) {
          setLiveGithub((prev) => ({ ...prev, loaded: true }));
        }
      }
    };
    loadLiveGithub();
    return () => {
      active = false;
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteProfile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const activeSystem =
    spotlightSystems.find((p) => p.id === selectedId) ?? spotlightSystems[0];

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden bg-[#efe9df] bg-swiss-grid pt-20 pb-6 text-[#1f1b18] md:pt-24 md:pb-8"
    >
      {/* Centered Three.js Sculptural Sunburst Rings */}
      <HeroCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Centered Editorial Statement */}
        <motion.div
          style={isDesktop ? { y: headlineY, opacity: headlineOpacity } : undefined}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#231f1d]/14 bg-[#f8f5ef]/90 px-4 py-1.5 font-mono text-[11px] text-[#1f1b18] shadow-xs backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c48f36] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c48f36]" />
            </span>
            <span className="font-semibold leading-tight">
              Open Worldwide • Full-Time, Internships &amp; Global Relocation
            </span>
            {utcTime && (
              <span className="hidden sm:inline-flex items-center gap-1 border-l border-[#231f1d]/15 pl-2 text-[#9c6d22]">
                <Globe2 className="h-3 w-3" aria-hidden="true" />
                {utcTime}
              </span>
            )}
          </motion.div>

          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9c6d22] sm:text-xs">
            FULL-STACK DEVELOPER • PYTHON, JAVA &amp; TYPESCRIPT
          </p>

          <h1 className="font-serif text-[2.2rem] font-bold leading-[1.04] tracking-[-0.035em] text-[#1f1b18] sm:text-[3.75rem] lg:text-[4.65rem]">
            <RevealLine delay={0.02}>Full-Stack Developer</RevealLine>
            <RevealLine delay={0.12}>
              <span className="font-editorial bg-gradient-to-r from-[#231f1d] via-[#9c6d22] to-[#c48f36] bg-clip-text pr-1 text-[1.05em] text-transparent">
                Building at Scale.
              </span>
            </RevealLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#655a50] sm:text-lg"
          >
            I&apos;m{" "}
            <strong className="font-semibold text-[#1f1b18]">
              {siteProfile.name}
            </strong>{" "}
            — building end-to-end production web apps across Python FastAPI &amp;
            RAG AI backends, Java Spring Boot APIs, and React &amp; Next.js.
          </motion.p>

          {/* Clean Centered Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#projects"
                data-cursor="WORK"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#231f1d] px-7 py-3 text-sm font-semibold text-[#f8f5ef] shadow-[0_12px_28px_-10px_rgba(35,31,29,0.45)] transition-colors hover:bg-[#9c6d22] sm:w-auto"
              >
                Explore Case Studies
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>

            <Magnetic className="w-full sm:w-auto">
              <Link
                href={siteProfile.resumeUrl}
                data-cursor="PDF"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] px-6 py-3 text-sm font-semibold text-[#1f1b18] shadow-xs transition-colors hover:border-[#c48f36] sm:w-auto"
              >
                <FileText className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
                ATS Resume
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={copyEmail}
              data-cursor="COPY"
              className="inline-flex min-h-[48px] min-w-0 max-w-full items-center justify-center gap-2 rounded-full border border-[#231f1d]/14 bg-[#f8f5ef]/75 px-4 py-3 font-mono text-xs font-semibold text-[#655a50] transition-colors hover:border-[#c48f36] hover:text-[#1f1b18] cursor-pointer sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#9c6d22]" aria-hidden="true" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#9c6d22]" aria-hidden="true" />
                  <span className="truncate">{siteProfile.email}</span>
                </>
              )}
            </button>
          </motion.div>
        </motion.div>

        {/* Bento Architecture Showcase Deck (Compact 6/6 Split + Full-Width Bottom Bar) */}
        <div className="mt-6 grid items-stretch gap-3.5 lg:grid-cols-12">
          {/* Left Compact Project Showcase Card (6 Cols) */}
          <motion.div
            ref={showcaseRef}
            onMouseMove={handleShowcaseMouseMove}
            onMouseLeave={handleShowcaseMouseLeave}
            style={
              isDesktop
                ? {
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformPerspective: 1200,
                  }
                : undefined
            }
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-[#231f1d]/15 bg-[#231f1d] p-4 text-[#f8f5ef] shadow-[0_20px_48px_-18px_rgba(35,31,29,0.4)] lg:col-span-6"
          >
            {/* Subtle Sunburst Specular Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden transition-opacity duration-300 lg:block"
              style={{
                opacity: "var(--sheen, 0)",
                background:
                  "radial-gradient(460px circle at var(--sx, 50%) var(--sy, 50%), rgba(217, 173, 91, 0.16), transparent 65%)",
              }}
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#f8f5ef]/12 pb-2.5">
              <div className="flex flex-wrap gap-1.5">
                {spotlightSystems.map((item) => {
                  const active = item.id === activeSystem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`relative rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "text-[#231f1d]"
                          : "border border-[#f8f5ef]/15 bg-[#181514] text-[#cfc6ba] hover:border-[#c48f36] hover:text-[#f8f5ef]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-bento-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#d9ad5b]"
                        />
                      )}
                      <span className="relative z-10">{item.title}</span>
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-[10px] font-semibold text-[#d9ad5b]">
                #{activeSystem.number} • {activeSystem.badge}
              </span>
            </div>

            <div className="relative z-10 mt-3">
              <button
                type="button"
                onClick={() => onInspectProject(activeSystem)}
                data-cursor="INSPECT"
                aria-label={`Inspect ${activeSystem.title} architecture`}
                className="group relative block aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#c48f36]/30 bg-[#181514] text-left cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSystem.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeSystem.images[0]}
                      alt={`${activeSystem.title} — ${activeSystem.subtitle}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 48vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181514]/85 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute right-3 bottom-2.5 left-3">
                  <p className="truncate font-serif text-lg font-bold leading-none text-[#f8f5ef] sm:text-xl">
                    {activeSystem.title}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-[#d9ad5b]">
                    {activeSystem.subtitle}
                  </p>
                </div>
              </button>
            </div>

            {/* Compact Single-Row Footer Bar inside Dark Card */}
            <div className="relative z-10 mt-3 flex flex-col gap-2.5 border-t border-[#f8f5ef]/12 pt-3 font-mono text-[11px] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                {activeSystem.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#f8f5ef]/15 bg-[#181514] px-2 py-0.5 text-[10px] text-[#cfc6ba]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onInspectProject(activeSystem)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-[#f8f5ef]/20 bg-[#181514] px-3 py-1.5 text-[11px] font-semibold text-[#f8f5ef] hover:border-[#c48f36] cursor-pointer sm:flex-initial"
                >
                  <Eye className="h-3 w-3 text-[#d9ad5b]" aria-hidden="true" />
                  Case Study
                </button>
                <a
                  href={activeSystem.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-[#c48f36] px-3 py-1.5 text-[11px] font-bold text-[#181514] hover:bg-[#f8f5ef] sm:flex-initial"
                >
                  Open Live
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Compact Bento Column: Stack + Study/Certification (6 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-w-0 flex-col justify-between gap-3.5 lg:col-span-6"
          >
            <SpotlightCard className="rounded-3xl border border-[#231f1d]/12 bg-[#f8f5ef] p-4 shadow-xs transition-transform duration-300 hover:-translate-y-0.5 sm:p-5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#9c6d22]">
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Core Developer Stack
                </span>
                <span>Py #1 • Java #2</span>
              </div>
              <h2 className="mt-2 font-serif text-lg font-bold tracking-tight text-[#1f1b18] sm:text-xl">
                Full-Stack Web + Applied AI
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#655a50] sm:text-[13px]">
                Async Python FastAPI &amp; ChromaDB RAG pipelines, Java 21+
                Spring Boot WebSocket services, and Next.js 16 + TypeScript.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  "Python • FastAPI",
                  "Java • Spring Boot",
                  "Next.js 16",
                  "TypeScript",
                  "PostgreSQL",
                  "MongoDB",
                  "Docker",
                ].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#231f1d]/12 bg-[#efe9df] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#1f1b18]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            {/* Study & Certifications Overview inside Hero */}
            <SpotlightCard className="rounded-3xl border border-[#231f1d]/12 bg-[#f8f5ef] p-4 shadow-xs transition-transform duration-300 hover:-translate-y-0.5 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#9c6d22]">
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Study &amp; Certification
                </span>
                <span className="rounded-full bg-[#c48f36]/18 px-2.5 py-0.5 text-[10px] font-bold text-[#7a5317]">
                  {siteProfile.education.period} • {siteProfile.education.cgpa} CGPA
                </span>
              </div>
              <p className="mt-1.5 font-serif text-base font-bold leading-snug text-[#1f1b18] sm:text-lg">
                {siteProfile.education.degree}
              </p>
              <p className="mt-0.5 text-xs font-medium leading-snug text-[#655a50]">
                {siteProfile.education.university}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#231f1d]/10 pt-2.5 text-xs">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 font-semibold text-[#1f1b18]">
                    <Award className="h-3.5 w-3.5 shrink-0 text-[#9c6d22]" aria-hidden="true" />
                    <span className="truncate">
                      {siteProfile.certifications[0].name}
                    </span>
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#655a50]">
                    {siteProfile.certifications[0].issuer} •{" "}
                    {siteProfile.certifications[0].period} • ID:{" "}
                    {siteProfile.certifications[0].serialNo}
                  </p>
                </div>
                <a
                  href={siteProfile.certifications[0].verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#231f1d] px-3 py-1 font-mono text-[10px] font-semibold text-[#f8f5ef] transition-colors hover:bg-[#9c6d22]"
                >
                  Verify
                  <ArrowUpRight className="h-3 w-3 text-[#d9ad5b]" aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Bottom Unified Single-Line Bar: Live GitHub + Role Readiness + Hire CTA (12 Cols) */}
          <SpotlightCard className="rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] px-4 py-3 shadow-xs transition-colors hover:border-[#c48f36]/45 sm:px-5 lg:col-span-12">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#github"
                  className="inline-flex items-center gap-2 rounded-full border border-[#231f1d]/12 bg-[#efe9df] px-3 py-1 font-mono text-[11px] font-semibold text-[#1f1b18] transition-colors hover:border-[#c48f36]"
                >
                  <GitBranch className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
                  <span className="font-bold">
                    {liveGithub.publicRepos !== null ? (
                      <CountUpMetric target={liveGithub.publicRepos} padZero />
                    ) : liveGithub.loaded ? (
                      "Live"
                    ) : (
                      "..."
                    )}
                  </span>
                  <span className="text-[#655a50]">Public Repos</span>
                  {liveGithub.languages.length > 0 && (
                    <span className="hidden border-l border-[#231f1d]/15 pl-2 text-[#9c6d22] sm:inline">
                      {liveGithub.languages.slice(0, 2).join(" • ")}
                    </span>
                  )}
                </a>

                <div className="flex flex-wrap items-center gap-1.5">
                  {["Full-Stack Dev", "Backend (Py / Java)", "Applied AI"].map(
                    (role) => (
                      <span
                        key={role}
                        className="rounded-full border border-[#231f1d]/12 bg-[#efe9df]/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1f1b18]"
                      >
                        {role}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#231f1d]/10 pt-2.5 lg:border-t-0 lg:pt-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#655a50]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c48f36]" />
                  Worldwide Remote &amp; Internships
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 rounded-full bg-[#231f1d] px-4 py-1.5 font-mono text-[11px] font-semibold text-[#f8f5ef] transition-colors hover:bg-[#9c6d22]"
                >
                  Hire / Talk
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#d9ad5b]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Velocity-Reactive Scroll Ticker */}
      <div className="relative z-10 mt-8 overflow-hidden border-y border-[#231f1d]/15 bg-[#231f1d] py-3 text-[#f8f5ef]">
        <motion.div
          style={{ skewX: smoothSkew }}
          className="flex w-max items-center gap-8 whitespace-nowrap animate-[marquee_28s_linear_infinite]"
        >
          {[...siteProfile.techMarquee, ...siteProfile.techMarquee].map(
            (tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#c48f36]" />
                {tech}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
