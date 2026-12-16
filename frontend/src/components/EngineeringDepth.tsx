"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Check,
  Copy,
  Database,
  Layers,
  Play,
  RotateCcw,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import { stackGroups } from "@/data/portfolio";
import {
  RevealInView,
  ScrollRule,
  ScrollScaleFrame,
} from "@/components/MotionPrimitives";

const groupIcons: Record<string, React.ReactNode> = {
  frontend: <Layers className="h-4 w-4 text-[#f8f5ef]" aria-hidden="true" />,
  backend: <Server className="h-4 w-4 text-[#f8f5ef]" aria-hidden="true" />,
  "data-ai": <Database className="h-4 w-4 text-[#f8f5ef]" aria-hidden="true" />,
  devops: <Wrench className="h-4 w-4 text-[#f8f5ef]" aria-hidden="true" />,
};

const simulations = {
  zipflo: {
    name: "Zipflo • WebSocket Order Sync",
    stack: "React + Java Spring Boot + WebSockets + MongoDB",
    steps: [
      {
        node: "React Storefront",
        tech: "Client Mutation",
        log: "POST /api/v1/orders { skuCount: 3, zone: 'local-4' }",
        ms: "00ms",
      },
      {
        node: "Spring Boot API",
        tech: "Auth & Inventory Lock",
        log: "JWT verified • Merchant inventory reserved atomically",
        ms: "14ms",
      },
      {
        node: "MongoDB Cluster",
        tech: "State Persistence",
        log: "Order document persisted with status: CONFIRMED",
        ms: "29ms",
      },
      {
        node: "WebSocket Broker",
        tech: "Bidirectional Push",
        log: "Broadcasted ORDER_SYNC event -> Buyer & Merchant UI updated",
        ms: "42ms",
      },
    ],
  },
  bugmind: {
    name: "BugMind AI • FastAPI + Semgrep + RAG",
    stack: "Next.js 16 + Monaco + Python FastAPI + Semgrep + ChromaDB",
    steps: [
      {
        node: "Next.js + Monaco IDE",
        tech: "Editor Snapshot",
        log: "POST /api/v1/analyze { repoId, branch: 'main' }",
        ms: "00ms",
      },
      {
        node: "Semgrep & Bandit",
        tech: "Static Analysis",
        log: "AST parsed • Parallel ThreadPool scanners flagged security risks",
        ms: "22ms",
      },
      {
        node: "ChromaDB + LangChain",
        tech: "RAG Retrieval",
        log: "Retrieved top-k split codebase chunks for dependency context",
        ms: "49ms",
      },
      {
        node: "FastAPI Stream + Motor",
        tech: "SSE & MongoDB",
        log: "Streamed grounded triage via /api/v1/stream & saved to Motor",
        ms: "88ms",
      },
    ],
  },
} as const;

type SimKey = keyof typeof simulations;

const codeTabs = {
  python: {
    label: "Python FastAPI",
    filename: "analyze.py",
    code: `# FastAPI + ChromaDB RAG + Static Scanners
@router.post("/v1/analyze")
async def analyze_repo(req: AnalyzeIn) -> TriageOut:
    chunks = chroma.query(query_texts=[req.trace], n_results=4)
    findings = await run_scanners(req.repo_path)  # Semgrep + Bandit
    return await synthesize_triage(chunks, findings)`,
  },
  java: {
    label: "Java 21+ Spring",
    filename: "OrderSync.java",
    code: `// Java 21+ Sealed Commands & Pattern Matching
public sealed interface OrderCmd permits Confirm, Dispatch {}
public record Confirm(String id) implements OrderCmd {}
public record Dispatch(String id) implements OrderCmd {}

public void publish(OrderCmd cmd) {
    var status = switch (cmd) {
        case Confirm(var id) -> "CONFIRMED:" + id;
        case Dispatch(var id) -> "DISPATCHED:" + id;
    };
    messaging.convertAndSend("/topic/orders", status);
}`,
  },
  ts: {
    label: "TypeScript API",
    filename: "timing.ts",
    code: `// Typed Next.js Latency Wrapper
export const withTiming = (fn: Handler): Handler => async (req) => {
  const t0 = performance.now();
  const res = await fn(req);
  res.headers.set("X-Response-Time", \`\${(performance.now() - t0).toFixed(1)}ms\`);
  return res;
};`,
  },
} as const;

type CodeTabKey = keyof typeof codeTabs;

const TOKEN_RE =
  /(#.*$|\/\/.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`|\b(?:async|await|def|return|public|sealed|interface|permits|record|implements|void|var|switch|case|export|const|from|import)\b|@\w+(?:\.\w+)*)/;

function renderHighlightedLine(line: string) {
  if (!line) return "\u00A0";
  const parts = line.split(TOKEN_RE);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("#") || part.startsWith("//")) {
      return (
        <span key={idx} className="italic text-[#cfc6ba]/65">
          {part}
        </span>
      );
    }
    if (
      part.startsWith('"') ||
      part.startsWith("'") ||
      part.startsWith("`")
    ) {
      return (
        <span key={idx} className="text-[#f8f5ef]">
          {part}
        </span>
      );
    }
    if (part.startsWith("@")) {
      return (
        <span key={idx} className="font-semibold text-[#e6c278]">
          {part}
        </span>
      );
    }
    if (
      /^(async|await|def|return|public|sealed|interface|permits|record|implements|void|var|switch|case|export|const|from|import)$/.test(
        part
      )
    ) {
      return (
        <span key={idx} className="font-semibold text-[#d9ad5b]">
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function EngineeringDepth() {
  const [activeGroupId, setActiveGroupId] = useState(stackGroups[1].id);
  const [activeCode, setActiveCode] = useState<CodeTabKey>("python");
  const [copiedCode, setCopiedCode] = useState(false);

  const [simKey, setSimKey] = useState<SimKey>("bugmind");
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  useEffect(() => {
    if (!isSimulating) return;
    if (activeStep >= simulations[simKey].steps.length - 1) {
      const doneTimer = setTimeout(() => setIsSimulating(false), 600);
      return () => clearTimeout(doneTimer);
    }
    const timer = setTimeout(() => {
      setActiveStep((prev) => prev + 1);
    }, 650);
    return () => clearTimeout(timer);
  }, [isSimulating, activeStep, simKey]);

  const startSimulation = (key?: SimKey) => {
    if (key) setSimKey(key);
    setActiveStep(0);
    setIsSimulating(true);
  };

  const activeGroup =
    stackGroups.find((g) => g.id === activeGroupId) ?? stackGroups[0];
  const currentSim = simulations[simKey];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeTabs[activeCode].code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section
      id="systems"
      className="overflow-x-clip border-t border-[#c48f36]/20 bg-[#231f1d] py-10 text-[#f8f5ef] md:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 pb-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#d9ad5b]">
              03 / FULL-STACK TECH STACK &amp; LIVE ARCHITECTURE
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-none tracking-tight text-[#f8f5ef] sm:text-5xl">
              <RevealInView>
                Craft Across the{" "}
                <span className="font-editorial bg-gradient-to-r from-[#f8f5ef] via-[#e6c278] to-[#c48f36] bg-clip-text pr-1 text-[1.06em] text-transparent">
                  Entire Stack.
                </span>
              </RevealInView>
            </h2>
          </div>
          <div className="max-w-md space-y-2">
            <div className="flex flex-wrap gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#d9ad5b]">
              <span className="rounded-full border border-[#c48f36]/30 bg-[#181514] px-2.5 py-0.5">
                Python #1
              </span>
              <span className="rounded-full border border-[#c48f36]/30 bg-[#181514] px-2.5 py-0.5">
                Java #2
              </span>
              <span className="rounded-full border border-[#c48f36]/30 bg-[#181514] px-2.5 py-0.5">
                Next.js 16 + AI
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#cfc6ba]">
              Simulate real production request flows below or inspect the typed
              interfaces and stack layers powering my builds.
            </p>
          </div>
        </div>

        <ScrollRule tone="dark" />

        {/* Interactive Live Architecture Trace Simulator */}
        <ScrollScaleFrame className="mt-6 min-w-0 rounded-2xl border border-[#c48f36]/25 bg-[#181514] p-4 sm:rounded-3xl sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#f8f5ef]/10 pb-5 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#d9ad5b]">
                <Activity className="h-4 w-4" aria-hidden="true" />
                INTERACTIVE SYSTEM PIPELINE SIMULATOR
              </div>
              <p className="mt-1 text-xs text-[#cfc6ba]">
                {currentSim.stack}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(Object.keys(simulations) as SimKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => startSimulation(key)}
                  className={`max-w-full rounded-2xl px-3 py-1.5 text-left font-mono text-[11px] font-semibold leading-snug transition-colors cursor-pointer sm:rounded-full sm:px-3.5 sm:text-xs ${
                    simKey === key
                      ? "bg-[#f8f5ef] text-[#231f1d]"
                      : "border border-[#f8f5ef]/15 bg-[#231f1d] text-[#cfc6ba] hover:border-[#c48f36]"
                  }`}
                >
                  {simulations[key].name}
                </button>
              ))}

              <button
                type="button"
                onClick={() => startSimulation()}
                data-cursor="SIMULATE"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#c48f36] px-4 py-1.5 font-mono text-xs font-bold text-[#181514] transition-colors hover:bg-[#f8f5ef] cursor-pointer"
              >
                {isSimulating ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Tracing...
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    Run Live Trace
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Animated Trace Progress Rail */}
          <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#38302c]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#9c6d22] via-[#c48f36] to-[#f8f5ef]"
              animate={{
                width: `${((activeStep + 1) / currentSim.steps.length) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* 4-Stage Pipeline Nodes */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {currentSim.steps.map((step, idx) => {
              const reached = idx <= activeStep;
              const current = idx === activeStep;
              return (
                <motion.div
                  key={`${simKey}-${step.node}`}
                  animate={{
                    y: current ? -2 : 0,
                    scale: current ? 1.02 : 1,
                    borderColor: current
                      ? "#d9ad5b"
                      : reached
                        ? "rgba(196, 143, 54, 0.4)"
                        : "rgba(246, 244, 250, 0.1)",
                  }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative rounded-2xl border p-4 transition-colors ${
                    reached ? "bg-[#2d2724]" : "bg-[#231f1d]/70 opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span
                      className={`inline-flex items-center gap-1.5 ${
                        reached ? "font-bold text-[#d9ad5b]" : "text-[#cfc6ba]/60"
                      }`}
                    >
                      {current && (
                        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#d9ad5b]" />
                      )}
                      0{idx + 1}. {step.tech}
                    </span>
                    <span className="rounded-full bg-[#181514] px-2 py-0.5 text-[#f8f5ef]/80">
                      +{step.ms}
                    </span>
                  </div>
                  <p className="mt-2 font-serif text-xl font-bold text-[#f8f5ef]">
                    {step.node}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#cfc6ba]">
                    {step.log}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Live Packet Trace Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#f8f5ef]/10 bg-[#231f1d] px-3.5 py-2.5 font-mono text-[11px]">
            <div className="flex min-w-0 items-center gap-2 text-[#f8f5ef]/85">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#c48f36]" />
              <span className="truncate">
                TRACE[{currentSim.steps[activeStep].node}]:{" "}
                {currentSim.steps[activeStep].log}
              </span>
            </div>
            <span className="shrink-0 text-[#d9ad5b]">
              Stage 0{activeStep + 1}/0{currentSim.steps.length} •{" "}
              {currentSim.steps[activeStep].ms}
            </span>
          </div>
        </ScrollScaleFrame>

        {/* Stack Matrix + Verified Code Workbench */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Stack Pillar Selector (5 Cols) */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3">
              {stackGroups.map((group) => {
                const selected = group.id === activeGroup.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveGroupId(group.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? "border-[#c48f36] bg-[#2d2724]"
                        : "border-[#f8f5ef]/10 bg-[#181514]/80 hover:border-[#c48f36]/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                            selected ? "bg-[#c48f36]" : "bg-[#f8f5ef]/10"
                          }`}
                        >
                          {groupIcons[group.id]}
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-[#f8f5ef]">
                            {group.title}
                          </h3>
                          <p className="text-xs text-[#cfc6ba]">
                            {group.summary}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#d9ad5b]">
                        {group.items.length}
                      </span>
                    </div>

                    {selected && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-4 flex flex-wrap gap-1.5 border-t border-[#f8f5ef]/10 pt-3"
                      >
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-[#c48f36]/18 px-3 py-1 font-mono text-[11px] font-medium text-[#f8f5ef]"
                          >
                            {tech}
                          </span>
                        ))}
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Production Code Inspector (7 Cols) */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c48f36]/25 bg-[#181514] sm:rounded-3xl lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f8f5ef]/10 bg-[#2d2724] px-4 py-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(Object.keys(codeTabs) as CodeTabKey[]).map((key) => {
                  const active = activeCode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveCode(key)}
                      className={`relative rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "text-[#181514]"
                          : "text-[#cfc6ba] hover:text-[#f8f5ef]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="code-tab-pill"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-[#c48f36]"
                        />
                      )}
                      <span className="relative z-10">{codeTabs[key].label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-[#d9ad5b]">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  {codeTabs[activeCode].filename}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copy code snippet"
                  className="inline-flex items-center gap-1 rounded-full border border-[#f8f5ef]/15 bg-[#231f1d] px-3 py-1 font-mono text-[11px] text-[#f8f5ef] hover:border-[#c48f36] cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-[#d9ad5b]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-[#d9ad5b]" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="w-full min-w-0 flex-1 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#f8f5ef]/85">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeCode}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="m-0 min-w-0"
                >
                  <code>
                    {codeTabs[activeCode].code.split("\n").map((line, i) => (
                      <span key={i} className="flex">
                        <span className="mr-4 w-5 shrink-0 select-none text-right text-[#d9ad5b]/40">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">
                          {renderHighlightedLine(line)}
                        </span>
                      </span>
                    ))}
                  </code>
                </motion.pre>
              </AnimatePresence>
            </div>

            <div className="border-t border-[#f8f5ef]/10 bg-[#2d2724]/60 px-4 py-3 font-mono text-xs text-[#cfc6ba] sm:px-6">
              Developer Standard: Async Python FastAPI orchestration, Java 21+ type-safe messaging, and observable TypeScript APIs.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
