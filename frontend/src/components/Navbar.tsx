"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Command,
  FileText,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { useRecruiterMode } from "./RecruiterModeContext";
import { siteProfile } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommand?: () => void;
  copilotOpen?: boolean;
  onToggleCopilot?: () => void;
}

const navLinks = [
  { name: "Work", href: "#projects" },
  { name: "Certs", href: "#certificates" },
  { name: "Systems", href: "#systems" },
  { name: "Notes", href: "#writing" },
  { name: "Delivery", href: "#experience" },
  { name: "GitHub", href: "#github" },
];

export function Navbar({
  onOpenCommand,
  copilotOpen = false,
  onToggleCopilot,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#projects");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isRecruiterMode, toggleRecruiterMode } = useRecruiterMode();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const probeY = window.scrollY + window.innerHeight * 0.35;
      let matched = "";
      for (const link of navLinks) {
        const el = document.querySelector(link.href) as HTMLElement | null;
        if (el && el.offsetTop <= probeY) {
          matched = link.href;
        }
      }
      if (matched) setActiveHref(matched);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#231f1d]/12 bg-[#efe9df]/92 backdrop-blur-xl shadow-[0_8px_28px_rgba(35,31,29,0.06)]"
          : "border-b border-[#231f1d]/6 bg-[#efe9df]/75 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-8">
        {/* Monogram Crest + Wordmark */}
        <a
          href="#home"
          aria-label="Vinay Kumar Makvana — Home"
          className="group flex min-w-0 items-center gap-2 shrink-0 sm:gap-2.5"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#231f1d] font-mono text-[11px] font-bold tracking-tight text-[#d9ad5b] ring-1 ring-[#c48f36]/40 shadow-xs transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9 sm:text-xs">
            {siteProfile.monogram}
          </span>
          <div className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-serif text-base font-bold tracking-tight text-[#1f1b18] sm:text-xl">
              Vinay{" "}
              <span className="font-editorial text-[#9c6d22]">Makvana</span>
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#655a50] sm:block">
              FULL-STACK DEVELOPER
            </span>
          </div>
        </a>

        {/* Architectural Floating Pill Navigation Rail (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center rounded-full border border-[#231f1d]/12 bg-[#f8f5ef]/95 p-1 shadow-[0_4px_18px_-8px_rgba(35,31,29,0.12)]"
        >
          <ul className="flex items-center gap-0.5 text-xs font-semibold text-[#655a50]">
            {navLinks.map((link) => {
              const isActive = isScrolled && activeHref === link.href;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`relative block rounded-full px-3.5 py-1.5 transition-colors ${
                      isActive
                        ? "text-[#f8f5ef]"
                        : "hover:bg-[#efe9df] hover:text-[#1f1b18]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#231f1d]"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 shrink-0">
          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              title="Quick Jump (Ctrl+K)"
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[#231f1d]/14 bg-[#f8f5ef] px-2.5 font-mono text-[11px] font-semibold text-[#655a50] transition-colors hover:border-[#c48f36] hover:text-[#1f1b18] cursor-pointer"
            >
              <Command className="h-3 w-3 text-[#9c6d22]" aria-hidden="true" />
              <span>K</span>
            </button>
          )}

          {onToggleCopilot && (
            <button
              type="button"
              onClick={onToggleCopilot}
              aria-expanded={copilotOpen}
              aria-label="Toggle AI Copilot"
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                copilotOpen
                  ? "border-[#c48f36] bg-[#231f1d] text-[#f8f5ef]"
                  : "border-[#231f1d]/14 bg-[#f8f5ef] text-[#1f1b18] hover:border-[#c48f36]"
              }`}
            >
              <Sparkles
                className={`h-3.5 w-3.5 ${
                  copilotOpen ? "text-[#d9ad5b]" : "text-[#9c6d22]"
                }`}
                aria-hidden="true"
              />
              <span>AI Copilot</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleRecruiterMode}
            aria-pressed={isRecruiterMode}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors cursor-pointer ${
              isRecruiterMode
                ? "border-[#c48f36] bg-[#231f1d] text-[#f8f5ef]"
                : "border-[#231f1d]/14 bg-[#f8f5ef] text-[#1f1b18] hover:border-[#c48f36]"
            }`}
          >
            <Briefcase
              className={`h-3.5 w-3.5 ${
                isRecruiterMode ? "text-[#d9ad5b]" : "text-[#9c6d22]"
              }`}
              aria-hidden="true"
            />
            Brief
          </button>

          <Link
            href={siteProfile.resumeUrl}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#231f1d]/14 bg-[#f8f5ef] px-3 text-xs font-semibold text-[#1f1b18] transition-colors hover:border-[#c48f36]"
          >
            <FileText className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
            Resume
          </Link>

          <a
            href="#contact"
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-[#231f1d] px-3.5 text-xs font-semibold text-[#f8f5ef] shadow-[0_6px_16px_-6px_rgba(35,31,29,0.4)] transition-colors hover:bg-[#9c6d22]"
          >
            Contact
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#d9ad5b] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f8f5ef]"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-1.5 lg:hidden">
          {onToggleCopilot && (
            <button
              type="button"
              onClick={onToggleCopilot}
              aria-expanded={copilotOpen}
              aria-label="Toggle AI Copilot"
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                copilotOpen
                  ? "border-[#c48f36] bg-[#231f1d] text-[#f8f5ef]"
                  : "border-[#231f1d]/15 bg-[#f8f5ef] text-[#1f1b18]"
              }`}
            >
              <Sparkles
                className={`h-3.5 w-3.5 ${
                  copilotOpen ? "text-[#d9ad5b]" : "text-[#9c6d22]"
                }`}
                aria-hidden="true"
              />
              AI
            </button>
          )}

          <button
            type="button"
            onClick={toggleRecruiterMode}
            aria-pressed={isRecruiterMode}
            className="inline-flex items-center gap-1 rounded-full border border-[#231f1d]/15 bg-[#f8f5ef] px-2.5 py-1.5 text-xs font-semibold text-[#1f1b18] cursor-pointer"
          >
            <Briefcase className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
            Brief
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#231f1d]/15 bg-[#f8f5ef] text-[#1f1b18] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#231f1d]/12 bg-[#f8f5ef]/95 px-5 pb-5 pt-2 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1f1b18] hover:bg-[#efe9df]"
                >
                  {link.name}
                </a>
              ))}
              <div className="my-2 h-px bg-[#231f1d]/10" />
              {onOpenCommand && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCommand();
                  }}
                  className="mb-2 flex w-full items-center justify-center gap-1.5 rounded-full border border-[#231f1d]/15 bg-[#efe9df] py-2.5 font-mono text-xs font-semibold text-[#1f1b18] cursor-pointer"
                >
                  <Command className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
                  Quick Jump &amp; Search
                </button>
              )}
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={siteProfile.resumeUrl}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#231f1d]/18 bg-[#efe9df] py-2.5 text-xs font-semibold text-[#1f1b18]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
                  Resume
                </Link>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#231f1d] py-2.5 text-xs font-semibold text-[#f8f5ef]"
                >
                  Contact
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
