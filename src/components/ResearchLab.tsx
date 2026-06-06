"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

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

const findings = [
  { stat: "65 → 90%",   label: "Response accuracy",      desc: "Improvement after RAG grounding in course-specific materials.",            color: "#60a5fa" },
  { stat: "1,500+",     label: "Interactions labeled",    desc: "Student forum posts annotated to train the academic assistant.",           color: "#34d399" },
  { stat: "2+ hrs/week",label: "Instructor time saved",   desc: "Via automated dashboard tracking attempts and completion rates.",          color: "#a78bfa" },
];

const methods = [
  { name: "RAG Pipeline",               desc: "Grounds LLM responses in course content to prevent hallucination in high-stakes educational contexts.", accent: "#60a5fa" },
  { name: "Rule-based hint logic",      desc: "Deterministic first pass catching common errors before invoking the LLM — reduces latency and cost.",  accent: "#34d399" },
  { name: "Bayesian Knowledge Tracing", desc: "In development. Models per-concept mastery as a hidden state, updated by each student interaction.",    accent: "#a78bfa" },
  { name: "Socratic prompting",         desc: "System prompts built around pedagogical theory — AI asks guiding questions rather than giving answers.", accent: "#fbbf24" },
];

export default function ResearchLab() {
  return (
    <section id="research" className="max-w-5xl mx-auto px-6 sm:px-8 py-24">
      <Reveal>
        <p className="text-[0.65rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-4">Research</p>
        <h2 className="font-serif italic text-display-md text-[#f1f5f9] mb-3">The lab</h2>
        <p className="text-[0.88rem] text-[#64748b] leading-relaxed mb-14 max-w-lg">
          Undergraduate researcher at NC State&apos;s Game2Learn Lab. Working on Deep Thought —
          an AI tutoring system for formal logic — since May 2025.
        </p>
      </Reveal>

      {/* Main card */}
      <Reveal delay={0.05}>
        <div className="rounded-2xl overflow-hidden border border-white/[0.07] mb-5"
          style={{ background: "rgba(17,24,39,0.75)", backdropFilter: "blur(12px)" }}>

          {/* Card header */}
          <div className="border-b border-white/[0.07] px-6 py-3.5 flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
            <span className="text-[0.65rem] font-mono text-[#475569] tracking-[0.18em] uppercase">
              Active Research Project
            </span>
          </div>

          <div className="p-6 md:p-8">
            <h3 className="font-serif italic text-display-sm text-[#f1f5f9] mb-4">
              Deep Thought Learning Tutor
            </h3>
            <p className="text-[0.88rem] text-[#94a3b8] leading-[1.85] max-w-2xl mb-8">
              An AI-powered system that teaches undergraduate students formal logic through guided reasoning.
              The core design principle: the system should never simply give the answer.
              It should ask the question that makes the student find it themselves.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              {findings.map((f, i) => (
                <div key={i} className="rounded-xl p-4 border border-white/[0.06]"
                  style={{ background: "rgba(255,255,255,0.02)" }}>
                  <p className="font-serif italic text-[1.65rem] leading-none mb-1.5"
                    style={{ color: f.color }}>{f.stat}</p>
                  <p className="text-[0.62rem] font-mono font-semibold tracking-[0.16em] uppercase mb-1.5"
                    style={{ color: f.color, opacity: 0.7 }}>{f.label}</p>
                  <p className="text-[0.75rem] text-[#475569] leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* Methods */}
            <div>
              <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-4">
                Methods & Architecture
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {methods.map((m, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-0.5 rounded-full shrink-0 mt-1 self-stretch"
                      style={{ background: m.accent, opacity: 0.5 }} />
                    <div>
                      <p className="text-[0.88rem] font-medium text-[#e2e8f0] mb-0.5">{m.name}</p>
                      <p className="text-[0.76rem] text-[#64748b] leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Next investigation */}
      <Reveal delay={0.1}>
        <div className="rounded-xl p-5 flex gap-4 items-start border border-white/[0.07]"
          style={{ background: "rgba(96,165,250,0.04)" }}>
          <div className="w-0.5 self-stretch rounded-full shrink-0 bg-[#60a5fa] opacity-50" />
          <div>
            <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.18em] uppercase mb-1.5">
              Next Investigation
            </p>
            <p className="text-[0.88rem] font-medium text-[#e2e8f0] mb-1.5">
              Bayesian Knowledge Tracing for per-concept mastery estimation
            </p>
            <p className="text-[0.78rem] text-[#64748b] leading-relaxed max-w-xl">
              Standard hint systems treat all students the same. A BKT model estimating mastery at the concept
              level enables truly adaptive hints — more support where understanding is weak, less where it&apos;s clear.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
