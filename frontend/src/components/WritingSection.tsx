"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpenText } from "lucide-react";
import { articlesData } from "@/data/articles";
import {
  RevealInView,
  ScrollRule,
  SpotlightCard,
} from "@/components/MotionPrimitives";

export function WritingSection() {
  return (
    <section
      id="writing"
      className="overflow-x-clip border-t border-[#231f1d]/10 bg-[#efe9df] py-10 text-[#1f1b18] transition-colors md:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#9c6d22]">
              03 / TECHNICAL WRITING &amp; DEVELOPER NOTES
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold leading-none tracking-tight text-[#1f1b18] sm:text-5xl">
              <RevealInView>
                Developer{" "}
                <span className="font-editorial bg-gradient-to-r from-[#231f1d] via-[#9c6d22] to-[#c48f36] bg-clip-text pr-1 text-[1.06em] text-transparent">
                  Notes
                </span>
              </RevealInView>
            </h2>
          </div>

          <Link
            href="/writing"
            data-cursor="READ ALL"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#231f1d]/15 bg-[#f8f5ef] px-4 py-2 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36] md:self-auto"
          >
            <BookOpenText className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
            All Articles ({articlesData.length})
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ScrollRule />

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {articlesData.map((article, idx) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 1, y: 14, scale: 0.99 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group min-w-0 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl border border-[#231f1d]/12 bg-[#f8f5ef] p-5 shadow-xs transition-colors hover:border-[#c48f36] sm:p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#655a50]">
                    <span className="rounded-full bg-[#c48f36]/18 px-2.5 py-0.5 font-semibold text-[#7a5317]">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-[#1f1b18] group-hover:text-[#9c6d22]">
                    <Link href={`/writing/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#655a50]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#231f1d]/10 pt-4">
                  <Link
                    href={`/writing/${article.slug}`}
                    data-cursor="ARTICLE"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#9c6d22] hover:text-[#1f1b18]"
                  >
                    Read Architecture Note
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
