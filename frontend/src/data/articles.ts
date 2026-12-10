export interface EngineeringArticle {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
    code?: string;
  }[];
}

export const articlesData: EngineeringArticle[] = [
  {
    slug: "fastapi-chromadb-rag-code-triage",
    number: "01",
    title: "Designing Context-Aware Code Triage with Python FastAPI & ChromaDB",
    subtitle:
      "How chunking, cosine similarity thresholds, and async Python pipelines eliminate hallucinated LLM bug fixes.",
    category: "Python • Applied AI",
    readTime: "6 min read",
    date: "2026",
    summary:
      "Why raw LLM prompts fail on multi-file repositories and how BugMind AI pairs Python FastAPI with ChromaDB vector retrieval to ground code reviews in real dependency context.",
    sections: [
      {
        heading: "1. Why Single-File Prompts Fail in Real Repositories",
        body: "When developers paste a failing function into a generic LLM chat, the model lacks type definitions, imported utilities, and schema contracts from neighboring files. Rather than guessing, a retrieval pipeline must index symbol boundaries first.",
      },
      {
        heading: "2. FastAPI Async Chunking & Vector Retrieval",
        body: "Using Python FastAPI keeps embedding generation, ChromaDB vector queries, and LLM orchestration inside one async runtime. Querying top-k relevant chunks with a minimum similarity threshold ensures irrelevant files never pollute the prompt window.",
        code: `# Grounded context retrieval in Python FastAPI
results = collection.query(
    query_embeddings=[embed_query(stack_trace)],
    n_results=4,
    include=["documents", "metadatas", "distances"],
)
relevant = [
    doc for doc, dist in zip(results["documents"][0], results["distances"][0])
    if dist < 0.35
]`,
      },
      {
        heading: "3. Key Takeaway for Production AI Systems",
        body: "Always treat LLM context like a database query budget: retrieve small, high-precision chunks, validate structured output with Pydantic, and stream diagnostics back to the editor.",
      },
    ],
  },
  {
    slug: "spring-boot-websockets-order-sync",
    number: "02",
    title: "Replacing HTTP Polling with Spring Boot WebSockets in Hyperlocal Commerce",
    subtitle:
      "Lessons from architecting live buyer-to-merchant order synchronization in Zipflo.",
    category: "Java • Spring Boot",
    readTime: "5 min read",
    date: "2026",
    summary:
      "How bidirectional STOMP/WebSocket channels in Java Spring Boot cut unnecessary client polling and keep merchant inventory and buyer fulfillment screens synchronized in real time.",
    sections: [
      {
        heading: "1. The Hidden Cost of Interval Polling",
        body: "Polling an order endpoint every 3 seconds across hundreds of active shoppers floods the database with redundant read queries—even when order state hasn't changed.",
      },
      {
        heading: "2. Event-Driven Order State Broadcasts",
        body: "In Zipflo, state transitions emit typed domain events straight from Spring Boot controllers to subscribed order topics, keeping React storefronts instantly synchronized.",
        code: `@MessageMapping("/orders.update")
@SendTo("/topic/orders")
public OrderEvent syncOrder(OrderUpdatePayload payload) {
    return new OrderEvent(payload.orderId(), payload.status(), System.currentTimeMillis());
}`,
      },
      {
        heading: "3. Containerizing for Predictable Deployment",
        body: "Packaging the Java Spring Boot API and MongoDB connectivity inside Docker removes environment drift between local testing and live production traffic.",
      },
    ],
  },
  {
    slug: "nextjs-app-router-recruiter-performance",
    number: "03",
    title: "Engineering High-Craft Full-Stack Interfaces in Next.js App Router",
    subtitle:
      "Balancing tactile Framer Motion choreography, server-cached APIs, and strict Core Web Vitals.",
    category: "Next.js • TypeScript",
    readTime: "4 min read",
    date: "2026",
    summary:
      "Practical patterns for server-side GitHub caching, zero-layout-shift image delivery, and accessible motion primitives without sacrificing bundle size.",
    sections: [
      {
        heading: "1. Never Hit Rate-Limited Third-Party APIs From the Browser",
        body: "Unauthenticated client calls to GitHub APIs hit 60 req/hr IP caps on corporate VPNs. Wrapping upstream fetches inside Next.js Route Handlers with `revalidate: 3600` protects visitors from broken widgets.",
      },
      {
        heading: "2. Respecting Motion Preferences & GPU Budgets",
        body: "High-craft animations should enhance clarity without draining laptop batteries. Wrapping motion trees in `<MotionConfig reducedMotion=\"user\">` and capping canvas DPR ensures smooth 60fps rendering.",
      },
    ],
  },
];
