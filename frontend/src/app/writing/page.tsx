import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { articlesData } from "@/data/articles";

export const metadata: Metadata = {
  title: "Engineering Notes & Architecture Writing",
  description:
    "Deep-dive architecture notes on Python FastAPI RAG pipelines, Java Spring Boot WebSockets, and Next.js full-stack engineering.",
};

export default function WritingIndexPage() {
  return (
    <div className="min-h-screen bg-[#efe9df] text-[#1f1b18]">
      <header className="border-b border-[#231f1d]/12 bg-[#efe9df]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#231f1d]/18 bg-[#f8f5ef] px-4 py-2 text-xs font-semibold text-[#1f1b18] hover:border-[#c48f36]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#9c6d22]" aria-hidden="true" />
            Back to Portfolio
          </Link>
          <span className="font-mono text-xs text-[#9c6d22]">
            Engineering Notes
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#9c6d22]">
          ARCHITECTURE &amp; SYSTEMS WRITING
        </p>
        <h1 className="mt-2 font-serif text-5xl font-bold tracking-tight text-[#1f1b18] sm:text-6xl">
          Engineering <span className="text-[#9c6d22]">Notes</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#655a50]">
          Technical write-ups documenting real architecture trade-offs across
          Python FastAPI, Java Spring Boot, and modern TypeScript interfaces.
        </p>

        <div className="mt-10 space-y-5">
          {articlesData.map((article) => (
            <article
              key={article.slug}
              className="rounded-3xl border border-[#231f1d]/12 bg-[#f8f5ef] p-6 transition-colors hover:border-[#c48f36] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#9c6d22]">
                <span>
                  #{article.number} • {article.category}
                </span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold text-[#1f1b18]">
                <Link
                  href={`/writing/${article.slug}`}
                  className="hover:text-[#9c6d22]"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#655a50] sm:text-base">
                {article.summary}
              </p>
              <div className="mt-5">
                <Link
                  href={`/writing/${article.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#231f1d] px-4 py-2 text-xs font-semibold text-[#f8f5ef] hover:bg-[#9c6d22]"
                >
                  Read Full Article
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
