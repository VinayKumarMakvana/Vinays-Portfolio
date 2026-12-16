"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { certificatesData, type CertificateItem } from "@/data/certificates";
import { siteProfile } from "@/data/portfolio";
import {
  RevealInView,
  ScrollRule,
  ScrollScaleFrame,
  SpotlightCard,
} from "@/components/MotionPrimitives";

export function CertificatesSection() {
  const [copiedSerial, setCopiedSerial] = useState(false);
  const [inspectedCert, setInspectedCert] = useState<CertificateItem | null>(
    null
  );

  const cert = certificatesData[0];

  useEffect(() => {
    if (!inspectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectedCert]);

  const copySerial = async () => {
    try {
      await navigator.clipboard.writeText(cert.serialNo);
      setCopiedSerial(true);
      setTimeout(() => setCopiedSerial(false), 2000);
    } catch {
      setCopiedSerial(false);
    }
  };

  return (
    <section
      id="certificates"
      className="overflow-x-clip border-t border-[#231f1d]/10 bg-[#efe9df] py-10 text-[#1f1b18] md:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#9c6d22]">
              02 / VERIFIED CREDENTIAL &amp; CERTIFICATION
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold leading-none tracking-tight text-[#1f1b18] sm:text-5xl">
              <RevealInView>
                Verified{" "}
                <span className="font-editorial bg-gradient-to-r from-[#231f1d] via-[#9c6d22] to-[#c48f36] bg-clip-text pr-1 text-[1.06em] text-transparent">
                  Certification
                </span>
              </RevealInView>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#655a50]">
            Official verified program credential with enrollment timeline,
            completion date, serial ID, and direct issuer verification link.
          </p>
        </div>

        <ScrollRule />

        {/* Flagship Certified Credential Showcase */}
        <ScrollScaleFrame className="mt-6">
          <SpotlightCard
            spotlightColor="rgba(217, 173, 91, 0.16)"
            className="rounded-3xl border border-[#c48f36]/45 bg-[#231f1d] p-5 text-[#f8f5ef] shadow-[0_24px_56px_-22px_rgba(35,31,29,0.48)] sm:p-8"
          >
            <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
              {/* Left: Certificate Basic Details + Skills (7 Cols) */}
              <div className="min-w-0 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c48f36] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#181514]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.status}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c48f36]/35 bg-[#181514] px-3 py-1 font-mono text-[11px] font-semibold text-[#d9ad5b]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Issuer: {cert.issuer}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold leading-tight tracking-tight text-[#f8f5ef] sm:text-4xl">
                  {cert.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#cfc6ba]">
                  {cert.summary}
                </p>

                {/* Structured Basic Details Grid */}
                <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[#f8f5ef]/12 bg-[#181514] p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#d9ad5b]">
                      <UserCheck className="h-3 w-3" aria-hidden="true" />
                      Awarded To
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#f8f5ef]">
                      {siteProfile.name}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#f8f5ef]/12 bg-[#181514] p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#d9ad5b]">
                      <CalendarCheck2 className="h-3 w-3" aria-hidden="true" />
                      Enrolled
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#f8f5ef]">
                      {cert.enrolled}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#f8f5ef]/12 bg-[#181514] p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#d9ad5b]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      Issued Date
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#f8f5ef]">
                      {cert.issued}
                    </p>
                  </div>
                </div>

                {/* Covered Capabilities */}
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {cert.skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 rounded-xl border border-[#f8f5ef]/10 bg-[#181514]/70 px-3 py-2 text-xs text-[#f8f5ef]/90"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#d9ad5b]"
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Certificate Display Frame + Official Verification Link (5 Cols) */}
              <div className="min-w-0 lg:col-span-5">
                <div className="rounded-2xl border border-[#c48f36]/40 bg-[#181514] p-4 sm:p-5">
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() => setInspectedCert(cert)}
                      aria-label="Enlarge SkillEcted certificate"
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#c48f36]/45 bg-white shadow-lg cursor-pointer"
                    >
                      <Image
                        src={cert.image}
                        alt={`${cert.name} — ${cert.issuer}`}
                        fill
                        sizes="(max-width: 1024px) 92vw, 42vw"
                        className="object-contain p-0.5 transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-[#c48f36]/50 bg-[#181514]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#f8f5ef] shadow-md backdrop-blur-sm transition-colors group-hover:bg-[#c48f36] group-hover:text-[#181514]">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        Zoom
                      </span>
                    </button>
                  ) : (
                    <div className="rounded-xl border border-[#c48f36]/25 bg-[#231f1d] p-4">
                      <div className="flex items-center justify-between border-b border-[#f8f5ef]/10 pb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c48f36]/20 ring-1 ring-[#c48f36]/40">
                            <Award
                              className="h-4 w-4 text-[#d9ad5b]"
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#d9ad5b]">
                              {cert.issuer} Registry
                            </p>
                            <p className="text-xs font-bold text-[#f8f5ef]">
                              Authentic Digital Credential
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#d9ad5b]">
                          <span className="h-2 w-2 rounded-full bg-[#c48f36]" />
                          Issued
                        </span>
                      </div>

                      <div className="mt-3.5 space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2 text-[#cfc6ba]">
                          <span className="font-mono text-[11px]">Duration</span>
                          <span className="font-semibold text-[#f8f5ef]">
                            {cert.period}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[#cfc6ba]">
                          <span className="font-mono text-[11px]">Verification URL</span>
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 truncate font-mono text-[11px] font-semibold text-[#d9ad5b] underline underline-offset-2 hover:text-[#f8f5ef]"
                          >
                            skillected.com
                            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Serial No Copy Box */}
                  <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[#f8f5ef]/12 bg-[#231f1d] px-3.5 py-2.5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#cfc6ba]">
                        Certificate Serial No.
                      </p>
                      <p className="font-mono text-sm font-bold tracking-wider text-[#d9ad5b]">
                        {cert.serialNo}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={copySerial}
                      aria-label="Copy SkillEcted certificate serial number"
                      className="inline-flex items-center gap-1 rounded-full border border-[#f8f5ef]/18 bg-[#181514] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#f8f5ef] transition-colors hover:border-[#c48f36] cursor-pointer"
                    >
                      {copiedSerial ? (
                        <>
                          <Check className="h-3 w-3 text-[#d9ad5b]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3 text-[#d9ad5b]" aria-hidden="true" />
                          Copy ID
                        </>
                      )}
                    </button>
                  </div>

                  {/* Direct Official Verify CTA */}
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#c48f36] px-5 py-2.5 text-xs font-bold text-[#181514] transition-colors hover:bg-[#f8f5ef]"
                  >
                    View &amp; Verify Real Certificate
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollScaleFrame>
      </div>

      {/* Real Certificate Image Lightbox (active when cert.image is provided) */}
      <AnimatePresence>
        {inspectedCert?.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedCert(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#181514]/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={inspectedCert.name}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#c48f36]/45 bg-[#231f1d] p-4 text-[#f8f5ef] shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setInspectedCert(null)}
                aria-label="Close certificate image"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#181514]/90 text-[#f8f5ef] hover:bg-[#c48f36] hover:text-[#181514] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#181514]">
                <Image
                  src={inspectedCert.image}
                  alt={inspectedCert.name}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-lg font-bold text-[#f8f5ef]">
                    {inspectedCert.name}
                  </p>
                  <p className="font-mono text-xs text-[#d9ad5b]">
                    {inspectedCert.issuer} • {inspectedCert.period} • ID:{" "}
                    {inspectedCert.serialNo}
                  </p>
                </div>
                <a
                  href={inspectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#c48f36] px-4 py-2 text-xs font-bold text-[#181514] hover:bg-[#f8f5ef]"
                >
                  Verify Official Link
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
