"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { siteProfile } from "@/data/portfolio";

interface Message {
  role: "assistant" | "user";
  text: string;
  showDirectContact?: boolean;
}

interface PortfolioCopilotProps {
  open: boolean;
  onClose: () => void;
}

const starterPrompts = [
  "Python & FastAPI experience?",
  "How does Zipflo use Java & WebSockets?",
  "Open to worldwide / intern roles?",
  "What are his salary expectations?",
];

function getWhatsAppLink(): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(
    "Hi Vinay! I checked your Full-Stack Developer portfolio and had a question."
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function PortfolioCopilot({ open, onClose }: PortfolioCopilotProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! Ask me about Vinay's BCA study, Full-Stack with AI certification, Python (FastAPI), Java 21+ (Spring Boot), Next.js builds, or worldwide / internship availability.",
    },
  ]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const whatsappHref = getWhatsAppLink();

  const askQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as {
        answer?: string;
        needsDirectContact?: boolean;
      };
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            data.answer ||
            "Please reach out directly via Email or WhatsApp below for a personal response!",
          showDirectContact: Boolean(data.needsDirectContact),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Could not reach the assistant right now. Please contact Vinay directly via Email or WhatsApp below!",
          showDirectContact: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Portfolio AI Copilot"
          className="fixed top-16 right-3 left-3 z-[80] flex max-h-[calc(100dvh-5rem)] flex-col overflow-hidden rounded-3xl border border-[#c48f36]/45 bg-[#231f1d] text-[#f8f5ef] shadow-2xl sm:top-[4.5rem] sm:right-8 sm:left-auto sm:w-[calc(100vw-32px)] sm:max-w-md"
        >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#f8f5ef]/12 bg-[#181514] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#c48f36] text-[#181514]">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#f8f5ef]">
                    Vinay&apos;s Portfolio Copilot
                  </p>
                  <p className="font-mono text-[10px] text-[#d9ad5b]">
                    Python • Java 21+ • Architecture Q&amp;A
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI Copilot"
                className="rounded-full p-1.5 text-[#cfc6ba] hover:bg-[#231f1d] hover:text-[#f8f5ef] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed sm:max-h-72">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                      m.role === "user"
                        ? "bg-[#c48f36] font-semibold text-[#181514]"
                        : "border border-[#f8f5ef]/12 bg-[#181514] text-[#f8f5ef]"
                    }`}
                  >
                    <p>{m.text}</p>

                    {m.showDirectContact && (
                      <div className="mt-3 flex flex-wrap gap-2 border-t border-[#f8f5ef]/12 pt-2.5">
                        <a
                          href={`mailto:${siteProfile.email}?subject=${encodeURIComponent(
                            "Direct Inquiry from Portfolio"
                          )}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#f8f5ef] px-3 py-1.5 text-[11px] font-bold text-[#181514] hover:bg-[#c48f36]"
                        >
                          <Mail className="h-3 w-3" aria-hidden="true" />
                          Direct Email
                        </a>
                        {whatsappHref ? (
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#c48f36] px-3 py-1.5 text-[11px] font-bold text-[#181514] hover:bg-[#f8f5ef]"
                          >
                            <MessageCircle className="h-3 w-3" aria-hidden="true" />
                            WhatsApp
                          </a>
                        ) : (
                          <a
                            href="#contact"
                            onClick={onClose}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#c48f36] px-3 py-1.5 text-[11px] font-bold text-[#181514] hover:bg-[#f8f5ef]"
                          >
                            <MessageCircle className="h-3 w-3" aria-hidden="true" />
                            Contact Form
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-xs text-[#d9ad5b]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  Thinking...
                </div>
              )}
            </div>

            {/* Starter Prompts */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#f8f5ef]/10 px-4 py-2.5">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => askQuestion(prompt)}
                  className="rounded-full border border-[#c48f36]/35 bg-[#181514] px-2.5 py-1 text-[11px] text-[#f8f5ef]/90 hover:border-[#c48f36] cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#f8f5ef]/12 bg-[#181514] p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Python, Java, projects, or rates..."
                className="flex-1 rounded-full border border-[#f8f5ef]/15 bg-[#231f1d] px-4 py-2 text-xs text-[#f8f5ef] placeholder-[#cfc6ba]/55 focus:border-[#c48f36] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send question"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c48f36] text-[#181514] hover:bg-[#f8f5ef] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
  );
}
