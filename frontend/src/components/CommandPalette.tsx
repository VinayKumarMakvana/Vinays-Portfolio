"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Copy,
  FileText,
  FolderKanban,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { projectsData, siteProfile, type ProjectItem } from "@/data/portfolio";
import { useRecruiterMode } from "./RecruiterModeContext";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInspectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onInspectProject,
}: CommandPaletteProps) {
  const router = useRouter();
  const { toggleRecruiterMode } = useRecruiterMode();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const q = query.trim().toLowerCase();

  const quickActions = [
    {
      id: "recruiter",
      label: "Open 45-Second Recruiter Brief",
      hint: "Executive TL;DR",
      icon: <Briefcase className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />,
      run: () => {
        onOpenChange(false);
        toggleRecruiterMode();
      },
    },
    {
      id: "resume",
      label: "View Printable ATS Resume",
      hint: "/resume",
      icon: <FileText className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />,
      run: () => {
        onOpenChange(false);
        router.push(siteProfile.resumeUrl);
      },
    },
    {
      id: "certificates",
      label: "View Verified Certifications (SkillEcted)",
      hint: "#certificates",
      icon: <Award className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />,
      run: () => {
        onOpenChange(false);
        document.getElementById("certificates")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "simulator",
      label: "Jump to Interactive Architecture Simulator",
      hint: "#systems",
      icon: <Terminal className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />,
      run: () => {
        onOpenChange(false);
        document.getElementById("systems")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "copy-email",
      label: copied ? `Copied ${siteProfile.email}` : `Copy Email (${siteProfile.email})`,
      hint: "Clipboard",
      icon: copied ? (
        <Check className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
      ),
      run: async () => {
        try {
          await navigator.clipboard.writeText(siteProfile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          // ignore
        }
      },
    },
  ].filter((a) => !q || a.label.toLowerCase().includes(q));

  const matchingProjects = projectsData.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q))
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onOpenChange(false)}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-[#181514]/65 p-4 pt-20 backdrop-blur-sm sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#231f1d]/18 bg-[#efe9df] text-[#1f1b18] shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#231f1d]/12 px-5 py-4">
              <Search className="h-4 w-4 text-[#9c6d22]" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search case studies, stack (Spring, FastAPI, RAG), or actions..."
                className="flex-1 bg-transparent text-sm text-[#1f1b18] placeholder-[#655a50]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close command palette"
                className="rounded-lg border border-[#231f1d]/15 bg-[#f8f5ef] p-1 text-[#1f1b18] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {quickActions.length > 0 && (
                <div>
                  <p className="px-3 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9c6d22]">
                    Quick Actions
                  </p>
                  <div className="space-y-1">
                    {quickActions.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        onClick={act.run}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-[#f8f5ef] cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5 font-medium text-[#1f1b18]">
                          {act.icon}
                          {act.label}
                        </span>
                        <span className="font-mono text-[11px] text-[#655a50]">
                          {act.hint}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchingProjects.length > 0 && (
                <div>
                  <p className="px-3 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9c6d22]">
                    Case Studies &amp; Architectures
                  </p>
                  <div className="space-y-1">
                    {matchingProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => {
                          onOpenChange(false);
                          onInspectProject(proj);
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#f8f5ef] cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FolderKanban
                            className="h-4 w-4 shrink-0 text-[#9c6d22]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1f1b18]">
                              {proj.title}{" "}
                              <span className="font-normal text-[#655a50]">
                                — {proj.subtitle}
                              </span>
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9c6d22]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#231f1d]/12 bg-[#f8f5ef] px-5 py-2.5 font-mono text-[11px] text-[#655a50]">
              <span>Navigate faster with keyboard</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
