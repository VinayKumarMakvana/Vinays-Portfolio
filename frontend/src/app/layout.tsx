import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Fraunces,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { RecruiterModeProvider } from "@/components/RecruiterModeContext";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vinaymakvana.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vinay Kumar Makvana | Full-Stack Developer — Web Systems & Applied AI",
    template: "%s | Vinay Kumar Makvana",
  },
  description:
    "Full-Stack Developer engineering high-reliability web platforms with Python (FastAPI), Java (Spring Boot), Next.js, TypeScript, and applied AI systems. Open to worldwide remote roles, internships, and international relocation.",
  keywords: [
    "Vinay Kumar Makvana",
    "Full-Stack Developer",
    "Python FastAPI Developer",
    "Java Spring Boot Full-Stack",
    "Next.js TypeScript Developer",
    "Applied AI RAG Engineer",
    "RESTful APIs WebSockets",
    "Global Remote Full-Stack Developer",
    "Full-Stack Software Internship",
  ],
  authors: [{ name: "Vinay Kumar Makvana", url: siteUrl }],
  creator: "Vinay Kumar Makvana",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Vinay Kumar Makvana | Full-Stack Developer",
    description:
      "Production web systems, real-time WebSocket backends, and retrieval-augmented AI tooling engineered for global teams.",
    siteName: "Vinay Kumar Makvana",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinay Kumar Makvana | Full-Stack Developer",
    description:
      "Engineering resilient web systems & applied AI products. Open to global remote & relocation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vinay Kumar Makvana",
  jobTitle: "Full-Stack Developer",
  url: siteUrl,
  email: "mailto:vkmakvana.dev@gmail.com",
  sameAs: [
    "https://github.com/VinayKumarMakvana",
    "https://www.linkedin.com/in/vinay-kumar-makvana-2371ba391/",
    "https://x.com/Vinayta30557451",
  ],
  knowsAbout: [
    "Python",
    "FastAPI",
    "Java",
    "Spring Boot",
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "RESTful APIs",
    "System Design",
    "Applied AI & RAG",
    "PostgreSQL",
    "MongoDB",
    "WebSockets",
    "Docker",
    "GitHub Actions CI/CD",
    "ChromaDB",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${fraunces.variable} ${jakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#efe9df] text-[#1f1b18] selection:bg-[#231f1d] selection:text-[#f8f5ef]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <RecruiterModeProvider>{children}</RecruiterModeProvider>
      </body>
    </html>
  );
}
