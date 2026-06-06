"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/lib/data";

// Each type gets a full colour system: badge, org text, dot, card border accent
const typeTheme: Record<string, {
  badge: string; badgeBg: string; badgeBorder: string;
  org: string; dot: string; accent: string; headerBorder: string;
}> = {
  Research: {
    badge:       "#93c5fd",           // blue-300 — bright & readable
    badgeBg:     "rgba(59,130,246,0.12)",
    badgeBorder: "rgba(59,130,246,0.30)",
    org:         "#60a5fa",           // blue-400
    dot:         "#3b82f6",
    accent:      "rgba(59,130,246,0.25)",
    headerBorder:"rgba(59,130,246,0.20)",
  },
  Engineering: {
    badge:       "#6ee7b7",           // emerald-300
    badgeBg:     "rgba(16,185,129,0.12)",
    badgeBorder: "rgba(16,185,129,0.30)",
    org:         "#34d399",           // emerald-400
    dot:         "#10b981",
    accent:      "rgba(16,185,129,0.25)",
    headerBorder:"rgba(16,185,129,0.20)",
  },
  Leadership: {
    badge:       "#fcd34d",           // amber-300
    badgeBg:     "rgba(245,158,11,0.12)",
    badgeBorder: "rgba(245,158,11,0.30)",
    org:         "#fbbf24",           // amber-400
    dot:         "#f59e0b",
    accent:      "rgba(245,158,11,0.25)",
    headerBorder:"rgba(245,158,11,0.20)",
  },
};

const fallbackTheme = {
  badge: "#d4d4d4", badgeBg: "rgba(255,255,255,0.08)", badgeBorder: "rgba(255,255,255,0.15)",
  org: "#a3a3a3", dot: "#737373", accent: "rgba(255,255,255,0.10)", headerBorder: "rgba(255,255,255,0.10)",
};

function Reveal({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 sm:px-8 py-24">
      <Reveal>
        <p className="text-xs font-mono text-[#4a5568] tracking-[0.2em] uppercase mb-4">
          Experience
        </p>
        <h2 className="font-serif italic text-display-md text-white mb-16">
          Where I&apos;ve worked
        </h2>
      </Reveal>

      <div className="space-y-4">
        {experience.map((e, i) => {
          const t = typeTheme[e.type] ?? fallbackTheme;
          return (
            <Reveal key={i} delay={i * 0.07}>
              <div
                className="rounded-xl overflow-hidden border transition-all duration-200 hover:border-white/[0.14]"
                style={{
                  background: "rgba(17,24,39,0.75)",
                  backdropFilter: "blur(12px)",
                  borderColor: "rgba(255,255,255,0.07)",
                }}
              >
                {/* Coloured top accent bar */}
                <div className="h-[2px]" style={{ background: `linear-gradient(90deg, ${t.accent.replace("0.25","0.8")}, transparent)` }} />

                <div className="p-6">
                  {/* Header row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div className="flex flex-col gap-1.5">

                      {/* Type badge */}
                      <span
                        className="self-start text-[0.62rem] font-mono font-bold tracking-[0.18em] uppercase rounded-md px-2 py-0.5"
                        style={{ color: t.badge, background: t.badgeBg, border: `1px solid ${t.badgeBorder}` }}
                      >
                        {e.type}
                      </span>

                      {/* Role */}
                      <h3 className="text-[1rem] font-semibold text-white leading-snug">
                        {e.role}
                      </h3>

                      {/* Org */}
                      <p className="text-sm font-medium" style={{ color: t.org }}>
                        {e.org}
                      </p>
                    </div>

                    {/* Date — now clearly readable */}
                    <span
                      className="text-[0.72rem] font-mono whitespace-nowrap mt-0.5 px-2.5 py-1 rounded-md self-start sm:self-auto"
                      style={{
                        color: "#94a3b8",
                        background: "rgba(148,163,184,0.07)",
                        border: "1px solid rgba(148,163,184,0.12)",
                      }}
                    >
                      {e.period}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-px mb-4" style={{ background: "rgba(255,255,255,0.05)" }} />

                  {/* Description */}
                  <p className="text-[0.88rem] text-[#94a3b8] leading-[1.80] mb-5">
                    {e.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {e.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span
                          className="mt-[0.52em] w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: t.dot }}
                        />
                        <span className="text-[0.82rem] text-[#cbd5e1] leading-relaxed">
                          {h}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
