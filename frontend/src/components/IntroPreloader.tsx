"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Sleek 0.8s architectural launch curtain in Espresso Umber (#231f1d) & Brushed Gold (#c48f36).
 */
export function IntroPreloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const start = performance.now();
    const duration = 680;
    let rafId = 0;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        hideTimeout = setTimeout(() => setVisible(false), 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (hideTimeout) clearTimeout(hideTimeout);
    };
  }, [shouldReduceMotion]);

  const showPreloader = visible && !shouldReduceMotion;

  return (
    <AnimatePresence>
      {showPreloader && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] },
          }}
          onClick={() => setVisible(false)}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#231f1d] px-6 py-8 text-[#f8f5ef] sm:px-10 sm:py-10 cursor-pointer"
        >
          <div className="flex items-center justify-between font-mono text-xs text-[#d9ad5b]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#c48f36]" />
              VINAY MAKVANA // FULL-STACK DEVELOPER
            </span>
            <span>{String(progress).padStart(3, "0")}%</span>
          </div>

          <div className="my-auto max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#d9ad5b]/80">
              PYTHON • JAVA • NEXT.JS • APPLIED AI
            </p>
            <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#f8f5ef] sm:text-6xl">
              Architectural{" "}
              <span className="font-editorial bg-gradient-to-r from-[#f8f5ef] via-[#e6c278] to-[#c48f36] bg-clip-text pr-1 text-transparent">
                Full-Stack
              </span>{" "}
              Craft.
            </h2>
            <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-[#38302c]">
              <div
                className="h-full bg-gradient-to-r from-[#9c6d22] via-[#c48f36] to-[#f8f5ef] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-[#cfc6ba]">
            <span>CLICK ANYWHERE TO SKIP</span>
            <span>WORLDWIDE REMOTE &amp; INTERNSHIPS</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
