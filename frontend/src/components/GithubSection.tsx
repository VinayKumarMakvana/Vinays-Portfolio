"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  GitBranch,
  Layers,
  Star,
} from "lucide-react";
import { siteProfile } from "@/data/portfolio";
import {
  RevealInView,
  ScrollRule,
  ScrollScaleFrame,
} from "@/components/MotionPrimitives";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false }
);

interface RepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
}

interface GithubApiResponse {
  ok: boolean;
  user: {
    public_repos: number | null;
    followers: number | null;
  };
  repos: RepoSummary[];
}

export function GithubSection() {
  const [data, setData] = useState<GithubApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => res.json())
      .then((json: GithubApiResponse) => {
        if (active) setData(json);
      })
      .catch(() => {
        if (active) setData(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="overflow-x-clip border-t border-[#231f1d]/10 bg-[#f8f5ef] py-10 text-[#1f1b18] transition-colors md:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Summary + Coding Profiles Card */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4 }}
            className="min-w-0 space-y-5 lg:col-span-4"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#9c6d22]">
                06 / OPEN SOURCE &amp; PROBLEM SOLVING
              </p>
              <h2 className="mt-2 font-serif text-4xl font-bold leading-none tracking-tight text-[#1f1b18] sm:text-5xl">
                <RevealInView>
                  GitHub &amp;{" "}
                  <span className="font-editorial bg-gradient-to-r from-[#231f1d] via-[#9c6d22] to-[#c48f36] bg-clip-text pr-1 text-[1.06em] text-transparent">
                    Coding
                  </span>
                </RevealInView>
              </h2>
              <ScrollRule className="mt-4" />
              <p className="mt-3 text-sm leading-relaxed text-[#655a50]">
                Server-cached repository activity alongside Python &amp; Java
                algorithmic problem solving.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#231f1d]/12 bg-[#efe9df] p-4 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-xs text-[#9c6d22]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Repos
                </div>
                <p className="mt-1 font-serif text-3xl font-bold text-[#1f1b18]">
                  {isLoading
                    ? "..."
                    : data?.user.public_repos !== null &&
                        data?.user.public_repos !== undefined
                      ? data.user.public_repos
                      : "Public"}
                </p>
              </div>
              <div className="rounded-2xl border border-[#231f1d]/12 bg-[#efe9df] p-4 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-xs text-[#9c6d22]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  Active Languages
                </div>
                <p className="mt-1.5 truncate font-serif text-xl font-bold text-[#1f1b18] sm:text-2xl">
                  {isLoading
                    ? "..."
                    : (() => {
                        const langs = Array.from(
                          new Set(
                            (data?.repos ?? [])
                              .map((r) => r.language)
                              .filter((l): l is string => Boolean(l))
                          )
                        ).slice(0, 2);
                        return langs.length > 0
                          ? langs.join(" / ")
                          : "Py / TS";
                      })()}
                </p>
              </div>
            </div>

            {/* Verified Coding Profiles & Problem Solving Card */}
            <div className="rounded-3xl border border-[#231f1d]/12 bg-[#efe9df] p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                  <Code2 className="h-4 w-4 text-[#c48f36]" aria-hidden="true" />
                  Coding &amp; DSA Focus
                </span>
                <span className="rounded-full bg-[#c48f36]/18 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#7a5317]">
                  Python • Java
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#655a50]">
                Practicing Graphs, Trees, Dynamic Programming, Sliding Window,
                and Object-Oriented Design primarily in Python and Java.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={siteProfile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#231f1d] px-3.5 py-1.5 text-xs font-semibold text-[#f8f5ef] hover:bg-[#9c6d22]"
                >
                  GitHub Profile
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={siteProfile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#231f1d]/18 bg-[#efe9df] px-3.5 py-1.5 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Calendar + Top Repos */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            <ScrollScaleFrame className="min-w-0 rounded-3xl border border-[#231f1d]/12 bg-[#efe9df] p-4 shadow-xs sm:p-6">
              <div className="mb-4 flex items-center justify-between font-mono text-xs text-[#655a50]">
                <span className="font-semibold uppercase tracking-wider text-[#9c6d22]">
                  Contribution Calendar
                </span>
                <span>@{siteProfile.githubUsername}</span>
              </div>
              <div className="w-full overflow-x-auto pb-2">
                <GitHubCalendar
                  username={siteProfile.githubUsername}
                  colorScheme="light"
                  theme={{
                    light: [
                      "#e5ddd0",
                      "#e2c896",
                      "#c48f36",
                      "#8c5c19",
                      "#231f1d",
                    ],
                  }}
                  labels={{
                    totalCount: "{{count}} contributions in the last year",
                  }}
                  blockMargin={4}
                  blockRadius={3}
                  blockSize={12}
                  fontSize={12}
                />
              </div>
            </ScrollScaleFrame>

            <div>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#9c6d22]">
                Recent Public Repositories
              </h3>

              {isLoading ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {[0, 1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="h-24 animate-pulse rounded-2xl border border-[#231f1d]/10 bg-[#efe9df]"
                    />
                  ))}
                </div>
              ) : data?.repos && data.repos.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {data.repos.map((repo, idx) => (
                    <motion.a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 1, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ y: -3 }}
                      className="group flex flex-col justify-between rounded-2xl border border-[#231f1d]/12 bg-[#efe9df] p-4 shadow-xs transition-colors hover:border-[#c48f36]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <GitBranch
                            className="h-4 w-4 shrink-0 text-[#c48f36]"
                            aria-hidden="true"
                          />
                          <span className="truncate text-sm font-bold text-[#1f1b18] group-hover:text-[#9c6d22]">
                            {repo.name}
                          </span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#c48f36]/18 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#7a5317]">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs text-[#655a50]">
                        {repo.description || "Public repository on GitHub."}
                      </p>
                      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#9c6d22]">
                        <span>{repo.language || "Repository"}</span>
                        <span className="inline-flex items-center gap-1 group-hover:text-[#1f1b18]">
                          Inspect
                          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#231f1d]/12 bg-[#f8f5ef] p-5 text-sm text-[#655a50]">
                  Live repository preview is temporarily unavailable.{" "}
                  <a
                    href={`${siteProfile.github}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#9c6d22] underline"
                  >
                    Browse repositories on GitHub &rarr;
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
