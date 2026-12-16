import Link from "next/link";
import { siteProfile } from "@/data/portfolio";
import { ScrollRule } from "@/components/MotionPrimitives";

export function Footer() {
  return (
    <footer className="border-t border-[#c48f36]/20 bg-[#181514] py-8 text-[#f8f5ef]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollRule tone="dark" className="mb-5" />
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-2xl font-bold tracking-tight text-[#f8f5ef]">
              Vinay{" "}
              <span className="font-editorial text-[#c48f36]">Makvana</span>
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#cfc6ba]">
              Full-Stack Developer • Global Remote &amp; International Relocation
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#cfc6ba]"
          >
            <a href="#home" className="hover:text-[#d9ad5b]">
              Home
            </a>
            <a href="#projects" className="hover:text-[#d9ad5b]">
              Work
            </a>
            <a href="#systems" className="hover:text-[#d9ad5b]">
              Systems
            </a>
            <a href="#certificates" className="hover:text-[#d9ad5b]">
              Certs
            </a>
            <a href="#experience" className="hover:text-[#d9ad5b]">
              Experience
            </a>
            <a href="#github" className="hover:text-[#d9ad5b]">
              GitHub
            </a>
            <Link href={siteProfile.resumeUrl} className="hover:text-[#d9ad5b]">
              Resume
            </Link>
          </nav>

          <div className="flex items-center gap-4 font-mono text-xs text-[#d9ad5b]">
            <a
              href={siteProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f8f5ef]"
            >
              GitHub ↗
            </a>
            <a
              href={siteProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f8f5ef]"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${siteProfile.email}`}
              className="hover:text-[#f8f5ef]"
            >
              Email ↗
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-[#f8f5ef]/10 pt-5 font-mono text-[11px] text-[#cfc6ba]/75 sm:flex-row">
          <p>© 2027 {siteProfile.name}. All rights reserved.</p>
          <p>Warm Linen, Espresso &amp; Brushed Gold Design System</p>
        </div>
      </div>
    </footer>
  );
}
