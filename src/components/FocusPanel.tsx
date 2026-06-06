"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { currentFocus } from "@/lib/data";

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

// Enriched reading list — why each book matters to this specific work
const enrichedBooks = [
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    accent: "#60a5fa",
    why: "Two cognitive systems. Educational AI fails when it ignores which one a student is in.",
    takeaway: "Design hints that slow down System 1, not speed up System 2.",
  },
  {
    title: "The Art of Learning",
    author: "Josh Waitzkin",
    accent: "#34d399",
    why: "Deep deliberate practice applied to chess and martial arts. The same principles govern mastery in any domain.",
    takeaway: "Struggle is the signal. A tutor that removes struggle removes learning.",
  },
  {
    title: "Attention Is All You Need",
    author: "Vaswani et al.",
    accent: "#a78bfa",
    why: "The architecture paper I return to most. Still the clearest exposition of what attention actually does.",
    takeaway: "Mechanism design matters. Understanding the primitives changes how you use the tool.",
  },
];

export default function FocusPanel() {
  return (
    <section className="max-w-5xl mx-auto px-6 sm:px-8 pb-24">
      <Reveal>
        {/* Card with top highlight + deeper shadow for elevation */}
        <div
          className="rounded-2xl overflow-hidden border border-white/[0.08]"
          style={{
            background: "rgba(13,17,23,0.85)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 24px 60px rgba(0,0,0,0.5)",
          }}
        >
          {/* Header */}
          <div className="border-b border-white/[0.07] px-6 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
              <span className="text-[0.65rem] font-mono text-[#64748b] tracking-[0.18em] uppercase">
                Lab Notebook — Live
              </span>
            </div>
            <span className="text-[0.65rem] font-mono text-[#475569]">June 2026</span>
          </div>

          {/* Top three panels */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">

            {/* Current Research */}
            <div className="p-6">
              <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-3">
                {currentFocus.research.title}
              </p>
              <p className="text-[0.88rem] text-[#cbd5e1] leading-[1.78]">
                {currentFocus.research.description}
              </p>
            </div>

            {/* Building */}
            <div className="p-6">
              <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-3">
                {currentFocus.building.title}
              </p>
              <ul className="space-y-2.5">
                {currentFocus.building.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-[0.5em] w-1 h-1 rounded-full bg-[#34d399] shrink-0" />
                    <span className="text-[0.88rem] text-[#cbd5e1] leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interests */}
            <div className="p-6">
              <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-3">
                {currentFocus.interests.title}
              </p>
              <ul className="space-y-2.5">
                {currentFocus.interests.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-[0.5em] w-1 h-1 rounded-full bg-[#60a5fa] shrink-0" />
                    <span className="text-[0.88rem] text-[#cbd5e1] leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Reading section — full width, richer */}
          <div className="border-t border-white/[0.07] p-6">
            <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-5">
              What I&apos;m Reading — and Why
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {enrichedBooks.map((book, i) => (
                <div key={i} className="group flex flex-col gap-3 p-4 rounded-xl border border-white/[0.06] hover:border-white/[0.12] transition-colors"
                  style={{ background: "rgba(255,255,255,0.02)" }}>
                  {/* Book identity */}
                  <div className="flex gap-3 items-start">
                    <div className="w-0.5 rounded-full shrink-0 mt-0.5 self-stretch min-h-[2rem]"
                      style={{ background: book.accent }} />
                    <div>
                      <p className="text-[0.88rem] text-[#f1f5f9] font-semibold leading-snug">{book.title}</p>
                      <p className="text-[0.72rem] text-[#475569] mt-0.5">{book.author}</p>
                    </div>
                  </div>
                  {/* Why it matters */}
                  <p className="text-[0.78rem] text-[#94a3b8] leading-relaxed">
                    {book.why}
                  </p>
                  {/* Key takeaway */}
                  <div className="flex items-start gap-2 pt-1 border-t border-white/[0.05]">
                    <span className="text-[0.6rem] font-mono font-bold tracking-wide mt-0.5 shrink-0"
                      style={{ color: book.accent }}>→</span>
                    <p className="text-[0.75rem] leading-relaxed" style={{ color: `${book.accent}cc` }}>
                      {book.takeaway}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
