"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personal } from "@/lib/data";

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

export default function ContactSection() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 sm:px-8 py-24">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-[0.65rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-6">
            Contact
          </p>
          <h2 className="font-serif italic text-display-md text-[#f1f5f9] mb-6">
            Let&apos;s work on<br />hard problems together.
          </h2>
          <p className="text-[0.92rem] text-[#64748b] leading-[1.82] mb-10 max-w-lg">
            I&apos;m looking for research internships and SWE roles where the problem is genuinely
            difficult and the team cares about getting it right.
            If that sounds like your organisation, I&apos;d like to talk.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 bg-white text-[#0d1117] text-[0.84rem] font-semibold px-5 py-2.5 rounded-full hover:bg-[#e2e8f0] transition-colors">
              Send an email
              <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M2 7h10M8 3l4 4-4 4" />
              </svg>
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/[0.12] text-[#94a3b8] hover:text-white hover:border-white/[0.22] text-[0.84rem] font-medium px-5 py-2.5 rounded-full transition-colors">
              LinkedIn ↗
            </a>
            <a href={personal.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/[0.12] text-[#94a3b8] hover:text-white hover:border-white/[0.22] text-[0.84rem] font-medium px-5 py-2.5 rounded-full transition-colors">
              GitHub ↗
            </a>
          </div>

          <p className="text-[0.72rem] font-mono text-[#334155]">{personal.email}</p>
        </div>
      </Reveal>
    </section>
  );
}
