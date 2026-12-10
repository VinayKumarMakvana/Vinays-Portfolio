import { ImageResponse } from "next/og";

export const alt =
  "Vinay Kumar Makvana — Full-Stack Developer | Web Systems & Applied AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          backgroundColor: "#efe9df",
          color: "#1f1b18",
        }}
      >
        {/* Left Deep Espresso Panel */}
        <div
          style={{
            width: "44%",
            height: "100%",
            backgroundColor: "#231f1d",
            color: "#f8f5ef",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 48px",
          }}
        >
          <div style={{ fontSize: "20px", letterSpacing: "0.18em", color: "#d9ad5b", textTransform: "uppercase" }}>
            PORTFOLIO • 2027
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ fontSize: "68px", lineHeight: 0.96, fontWeight: 700, fontFamily: "sans-serif" }}>
              Vinay
            </span>
            <span style={{ fontSize: "68px", lineHeight: 0.96, fontWeight: 700, color: "#d9ad5b", fontFamily: "sans-serif" }}>
              Makvana
            </span>
          </div>
          <div style={{ fontSize: "19px", color: "#cfc6ba" }}>
            Open Worldwide • Remote, Intern &amp; Relocation
          </div>
        </div>

        {/* Right Warm Linen Panel */}
        <div
          style={{
            width: "56%",
            height: "100%",
            backgroundColor: "#efe9df",
            color: "#1f1b18",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 52px",
          }}
        >
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#9c6d22",
              textTransform: "uppercase",
            }}
          >
            FULL-STACK DEVELOPER
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ fontSize: "48px", fontWeight: 700, lineHeight: 1.08 }}>
              Engineering Systems Built to Scale.
            </div>
            <div style={{ fontSize: "22px", color: "#655a50", lineHeight: 1.4 }}>
              Python FastAPI • Java Spring Boot • Next.js • TypeScript •
              WebSockets • ChromaDB RAG
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "2px solid rgba(35, 31, 29, 0.14)",
              paddingTop: "20px",
              fontSize: "18px",
              color: "#9c6d22",
              fontWeight: 600,
            }}
          >
            <span>6 Live Production Builds</span>
            <span>vkmakvana.dev@gmail.com</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
