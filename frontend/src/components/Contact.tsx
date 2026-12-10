"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Globe2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteProfile } from "@/data/portfolio";
import {
  RevealInView,
  ScrollRule,
  SpotlightCard,
} from "@/components/MotionPrimitives";

const roleTypes = [
  "Full-Stack Developer",
  "AI / LLM Systems Developer",
  "Python / FastAPI Developer",
  "Java Spring Boot Developer",
  "Full-Stack Internship",
  "Freelance / Contract",
  "Other",
];

function getWhatsAppLink(): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(
    "Hi Vinay! I checked your Full-Stack Developer portfolio and would like to connect."
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [roleType, setRoleType] = useState(roleTypes[0]);
  const [customRoleType, setCustomRoleType] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [copied, setCopied] = useState(false);

  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "fallback" | "error";
    text: string;
    mailtoUrl?: string;
  }>({ type: "idle", text: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteProfile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "submitting", text: "" });

    const resolvedRoleType =
      roleType === "Other"
        ? customRoleType.trim() || "Other Inquiry"
        : roleType;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          roleType: resolvedRoleType,
          message,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        fallbackMailto?: boolean;
        mailtoUrl?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || data.error) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Please check your inputs and try again, or email directly.",
        });
        return;
      }

      if (data.fallbackMailto && data.mailtoUrl) {
        setStatus({
          type: "fallback",
          text:
            data.message ||
            "Click below to open your email client with this message pre-filled.",
          mailtoUrl: data.mailtoUrl,
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message || "Message received! I will respond within 24 hours.",
      });
      setName("");
      setEmail("");
      setCompany("");
      setCustomRoleType("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please email vkmakvana.dev@gmail.com directly.",
      });
    }
  };

  const whatsappHref = getWhatsAppLink();

  return (
    <section
      id="contact"
      className="overflow-x-clip border-t border-[#c48f36]/20 bg-[#231f1d] py-10 text-[#f8f5ef] md:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#d9ad5b]">
              06 / START A CONVERSATION
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold leading-none tracking-tight text-[#f8f5ef] sm:text-5xl lg:text-6xl">
              <RevealInView>
                Let&apos;s build{" "}
                <span className="font-editorial bg-gradient-to-r from-[#f8f5ef] via-[#e6c278] to-[#c48f36] bg-clip-text pr-1 text-[1.06em] text-transparent">
                  something
                </span>{" "}
                that endures.
              </RevealInView>
            </h2>
            <ScrollRule tone="dark" className="mt-4" />
            <p className="mt-3 text-sm leading-relaxed text-[#cfc6ba] sm:text-base">
              Open to full-time roles, internships, global remote work in any
              country, and international relocation opportunities.
            </p>

            {/* Direct WhatsApp Communication Card */}
            <SpotlightCard
              spotlightColor="rgba(217, 173, 91, 0.14)"
              className="mt-5 rounded-3xl border border-[#c48f36]/30 bg-[#181514] p-5 transition-colors hover:border-[#c48f36]"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#d9ad5b]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Direct WhatsApp &amp; Async Communication
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#cfc6ba]">
                Prefer direct messaging? Reach out on WhatsApp or via email —
                typical response time is under 24 hours across global
                timezones.
              </p>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#c48f36] px-4 py-2 text-xs font-bold text-[#181514] transition-colors hover:bg-[#f8f5ef]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Chat on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </SpotlightCard>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#f8f5ef]/12 bg-[#181514] p-3.5">
                <a
                  href={`mailto:${siteProfile.email}`}
                  className="flex items-center gap-3 min-w-0 text-sm font-medium text-[#f8f5ef] hover:text-[#d9ad5b]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c48f36]/18">
                    <Mail className="h-4 w-4 text-[#d9ad5b]" aria-hidden="true" />
                  </span>
                  <span className="truncate">{siteProfile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#f8f5ef]/18 bg-[#231f1d] px-3 py-1.5 font-mono text-xs text-[#f8f5ef] hover:border-[#c48f36] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#d9ad5b]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#d9ad5b]" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#f8f5ef]/12 bg-[#181514] p-3.5 text-sm text-[#f8f5ef]/85">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c48f36]/18">
                  <Globe2 className="h-4 w-4 text-[#d9ad5b]" aria-hidden="true" />
                </span>
                <span>{siteProfile.location}</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#c48f36]/25 bg-[#181514] p-4 sm:rounded-3xl sm:p-6"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="mb-6">
                <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#d9ad5b]">
                  Inquiry Context
                </span>
                <div className="flex flex-wrap gap-2">
                  {roleTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setRoleType(type)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:px-3.5 ${
                        roleType === type
                          ? "border-[#f8f5ef] bg-[#f8f5ef] font-bold text-[#181514]"
                          : "border-[#f8f5ef]/18 bg-[#231f1d] text-[#cfc6ba] hover:border-[#c48f36] hover:text-[#f8f5ef]"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                {roleType === "Other" && (
                  <div className="mt-3">
                    <label htmlFor="custom-role-type" className="sr-only">
                      Specify custom role or inquiry
                    </label>
                    <input
                      id="custom-role-type"
                      name="customRoleType"
                      type="text"
                      required
                      value={customRoleType}
                      onChange={(e) => setCustomRoleType(e.target.value)}
                      placeholder="Specify role or inquiry (e.g., Founding Engineer, Technical Advisor...)"
                      className="w-full rounded-xl border border-[#c48f36]/55 bg-[#231f1d] px-4 py-2.5 text-sm text-[#f8f5ef] placeholder-[#cfc6ba]/60 focus:border-[#f8f5ef] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#cfc6ba]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-[#f8f5ef]/16 bg-[#231f1d] px-4 py-3 text-sm text-[#f8f5ef] placeholder-[#cfc6ba]/45 focus:border-[#c48f36] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#cfc6ba]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[#f8f5ef]/16 bg-[#231f1d] px-4 py-3 text-sm text-[#f8f5ef] placeholder-[#cfc6ba]/45 focus:border-[#c48f36] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-company"
                  className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#cfc6ba]"
                >
                  Company / Team (Optional)
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Global Product / Tech Team"
                  className="w-full rounded-xl border border-[#f8f5ef]/16 bg-[#231f1d] px-4 py-3 text-sm text-[#f8f5ef] placeholder-[#cfc6ba]/45 focus:border-[#c48f36] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#cfc6ba]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project scope, or your WhatsApp / email for a quick reply..."
                  className="w-full resize-none rounded-xl border border-[#f8f5ef]/16 bg-[#231f1d] px-4 py-3 text-sm text-[#f8f5ef] placeholder-[#cfc6ba]/45 focus:border-[#c48f36] focus:outline-none"
                />
              </div>

              {status.type === "success" && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#c48f36] bg-[#c48f36]/18 px-4 py-3 text-xs font-medium text-[#f8f5ef]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d9ad5b]" aria-hidden="true" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === "fallback" && status.mailtoUrl && (
                <div className="mt-4 space-y-2.5 rounded-xl border border-[#c48f36] bg-[#231f1d] px-4 py-3 text-xs text-[#f8f5ef]">
                  <p>{status.text}</p>
                  <a
                    href={status.mailtoUrl}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#c48f36] px-4 py-2 font-bold text-[#181514]"
                  >
                    Open Pre-Filled Email
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              {status.type === "error" && (
                <div className="mt-4 rounded-xl border border-red-400/50 bg-red-950/40 px-4 py-3 text-xs text-red-100">
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#c48f36] px-6 py-3 text-sm font-bold text-[#181514] transition-colors hover:bg-[#f8f5ef] disabled:opacity-60 cursor-pointer"
              >
                {status.type === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
