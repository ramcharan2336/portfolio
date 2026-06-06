import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ramcharan Kottam — AI Researcher & Software Engineer",
  description:
    "CS student at NC State. Building intelligent systems at the intersection of machine learning, education, and human cognition.",
  keywords: ["Ramcharan Kottam", "AI Research", "NC State", "Machine Learning", "Educational AI"],
  openGraph: {
    title: "Ramcharan Kottam",
    description: "Building intelligent systems that help people learn.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#0a0a0a] text-[#d4d4d4] antialiased">
        {children}
      </body>
    </html>
  );
}
