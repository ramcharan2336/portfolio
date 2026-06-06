"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";

const labelColor: Record<string, { text: string; bg: string; border: string; glow: string }> = {
  "Research":    { text: "#93c5fd", bg: "rgba(59,130,246,0.10)",  border: "rgba(59,130,246,0.30)",  glow: "rgba(59,130,246,0.08)"  },
  "Data Science":{ text: "#6ee7b7", bg: "rgba(52,211,153,0.10)",  border: "rgba(52,211,153,0.30)",  glow: "rgba(52,211,153,0.08)"  },
  "Full-Stack":  { text: "#c4b5fd", bg: "rgba(139,92,246,0.10)",  border: "rgba(139,92,246,0.30)",  glow: "rgba(139,92,246,0.08)"  },
  "AI Tools":    { text: "#fde68a", bg: "rgba(251,191,36,0.10)",  border: "rgba(251,191,36,0.30)",  glow: "rgba(251,191,36,0.08)"  },
};
const fallbackLabel = { text: "#94a3b8", bg: "rgba(148,163,184,0.08)", border: "rgba(148,163,184,0.20)", glow: "rgba(148,163,184,0.05)" };

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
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

function LabelChip({ label }: { label: string }) {
  const c = labelColor[label] ?? fallbackLabel;
  return (
    <span className="text-[0.62rem] font-mono font-semibold tracking-[0.14em] uppercase rounded-md px-2 py-0.5"
      style={{ color: c.text, background: c.bg, border: `1px solid ${c.border}` }}>
      {label}
    </span>
  );
}

export default function Work() {
  const [open, setOpen]       = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = projects.find(p => p.id === open) ?? null;

  return (
    <section id="work" className="max-w-5xl mx-auto px-6 sm:px-8 py-24">
      <Reveal>
        <p className="text-[0.65rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-4">Selected Work</p>
        <h2 className="font-serif italic text-display-md text-[#f1f5f9] mb-3">Projects built with intent</h2>
        <p className="text-[0.92rem] text-[#94a3b8] leading-relaxed mb-14 max-w-md">
          Click any project to read the full story — the problem, approach, outcome, and what I learned.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((p, i) => {
          const lc      = labelColor[p.label] ?? fallbackLabel;
          const isHover = hovered === p.id;
          return (
            <Reveal key={p.id} delay={i * 0.05}>
              <button onClick={() => setOpen(p.id)}
                onMouseEnter={() => setHovered(p.id)}
                onMouseLeave={() => setHovered(null)}
                data-project-card="true"
                className="group w-full text-left rounded-xl border transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/50 overflow-hidden"
                style={{
                  background: isHover
                    ? `linear-gradient(135deg, rgba(17,24,39,0.92) 0%, ${lc.glow} 100%)`
                    : "rgba(15,20,32,0.82)",
                  backdropFilter: "blur(16px)",
                  borderColor: isHover ? lc.border : "rgba(255,255,255,0.07)",
                  boxShadow: isHover
                    ? `0 1px 0 0 rgba(255,255,255,0.08) inset, 0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px ${lc.border}`
                    : "0 1px 0 0 rgba(255,255,255,0.05) inset, 0 8px 24px rgba(0,0,0,0.3)",
                  transform: isHover ? "translateY(-2px)" : "translateY(0)",
                }}
              >
                {/* Top accent line */}
                <div className="h-[1.5px] w-full transition-all duration-250"
                  style={{ background: isHover ? `linear-gradient(90deg, ${lc.border}, transparent)` : "transparent" }} />

                <div className="p-6">
                  {/* Label + award */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <LabelChip label={p.label} />
                    {p.award && (
                      <span className="text-[0.6rem] font-mono text-[#fbbf24] tracking-wide whitespace-nowrap">
                        ★ {p.award.split("·")[0].trim()}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-[0.98rem] font-semibold text-[#e2e8f0] leading-snug mb-2.5 group-hover:text-white transition-colors">
                    {p.title}
                  </h3>

                  {/* Tagline — improved contrast */}
                  <p className="text-[0.84rem] text-[#94a3b8] leading-relaxed mb-5 line-clamp-2">
                    {p.tagline}
                  </p>

                  {/* Stack + read cue */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 3).map(t => (
                        <span key={t} className="text-[0.62rem] font-mono text-[#64748b] bg-white/[0.05] border border-white/[0.08] rounded px-2 py-0.5">
                          {t}
                        </span>
                      ))}
                      {p.stack.length > 3 && (
                        <span className="text-[0.62rem] text-[#475569]">+{p.stack.length - 3}</span>
                      )}
                    </div>
                    <span className="text-[0.75rem] text-[#64748b] group-hover:text-[#94a3b8] transition-colors flex items-center gap-1">
                      Read
                      <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M2 6h8M6 2l4 4-4 4" />
                      </svg>
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <>
            <motion.div key="bd"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
              onClick={() => setOpen(null)} />

            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div key="panel"
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto w-full max-w-[640px] max-h-[88vh] overflow-y-auto rounded-2xl border border-white/[0.10]"
                style={{
                  background: "rgba(13,17,23,0.97)",
                  backdropFilter: "blur(24px)",
                  boxShadow: "0 1px 0 0 rgba(255,255,255,0.08) inset, 0 32px 80px rgba(0,0,0,0.9)",
                }}
              >
                {/* Header */}
                <div className="sticky top-0 border-b border-white/[0.07] px-6 py-4 flex items-center justify-between"
                  style={{ background: "rgba(13,17,23,0.97)", backdropFilter: "blur(24px)" }}>
                  <div className="flex flex-col gap-1.5">
                    <LabelChip label={active.label} />
                    <p className="text-[1rem] font-semibold text-[#f1f5f9]">{active.title}</p>
                  </div>
                  <button onClick={() => setOpen(null)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.06] text-[#64748b] hover:text-white hover:bg-white/[0.10] transition-all">
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 3l10 10M13 3L3 13" />
                    </svg>
                  </button>
                </div>

                {/* Body */}
                <div className="px-6 py-6 space-y-6">
                  {active.award && (
                    <p className="text-[0.72rem] font-mono text-[#fbbf24] tracking-wide">★ {active.award}</p>
                  )}
                  <p className="text-[0.92rem] text-[#cbd5e1] leading-[1.82] italic border-l-2 border-white/[0.10] pl-4">
                    {active.tagline}
                  </p>
                  {[
                    { label: "The Problem",    text: active.problem  },
                    { label: "The Approach",   text: active.approach },
                    { label: "The Outcome",    text: active.outcome  },
                    { label: "What I Learned", text: active.lessons  },
                  ].map(item => (
                    <div key={item.label}>
                      <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-2">{item.label}</p>
                      <p className="text-[0.92rem] text-[#cbd5e1] leading-[1.82]">{item.text}</p>
                    </div>
                  ))}
                  <div>
                    <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-3">Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {active.stack.map(t => (
                        <span key={t} className="text-[0.75rem] font-mono text-[#94a3b8] bg-white/[0.06] border border-white/[0.10] rounded-md px-2.5 py-1">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
