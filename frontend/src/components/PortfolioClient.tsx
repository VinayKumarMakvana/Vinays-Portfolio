"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { type ProjectItem } from "@/data/portfolio";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { IntroPreloader } from "@/components/IntroPreloader";
import { CommandPalette } from "@/components/CommandPalette";
import { Navbar } from "@/components/Navbar";
import { RecruiterBriefModal } from "@/components/RecruiterBriefModal";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { EngineeringDepth } from "@/components/EngineeringDepth";
import { WritingSection } from "@/components/WritingSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { GithubSection } from "@/components/GithubSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PortfolioCopilot } from "@/components/PortfolioCopilot";

export function PortfolioClient() {
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <IntroPreloader />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] opacity-[0.02] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      <ScrollProgressBar />
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        copilotOpen={copilotOpen}
        onToggleCopilot={() => setCopilotOpen((prev) => !prev)}
      />
      <RecruiterBriefModal />
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onInspectProject={(project) => setInspectedProject(project)}
      />

      <main className="flex-1">
        <Hero onInspectProject={(project) => setInspectedProject(project)} />
        <Projects
          inspectedProject={inspectedProject}
          onInspectProject={setInspectedProject}
        />
        <EngineeringDepth />
        <WritingSection />
        <CertificatesSection />
        <ExperienceSection />
        <GithubSection />
        <Contact />
      </main>

      <Footer />
      <PortfolioCopilot
        open={copilotOpen}
        onClose={() => setCopilotOpen(false)}
      />
    </MotionConfig>
  );
}
