"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { philosophy } from "@/lib/data";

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

const qAccents = ["#60a5fa", "#34d399", "#a78bfa"];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="max-w-5xl mx-auto px-6 sm:px-8 py-24">
      <Reveal>
        <p className="text-[0.65rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-4">Philosophy</p>
        <h2 className="font-serif italic text-display-md text-[#f1f5f9] mb-16">How I think</h2>
      </Reveal>

      <div className="space-y-0">
        {philosophy.map((item, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-14 py-10 border-b border-white/[0.07] first:border-t first:border-white/[0.07]">
              {/* Question */}
              <div className="flex gap-3 items-start">
                <div className="w-0.5 rounded-full shrink-0 mt-0.5 self-stretch min-h-[1.5rem]"
                  style={{ background: qAccents[i], opacity: 0.6 }} />
                {/* Question text — was #94a3b8, now #cbd5e1 */}
                <p className="text-[0.88rem] font-medium text-[#cbd5e1] leading-snug">{item.q}</p>
              </div>
              {/* Answer — was #cbd5e1, now #e2e8f0 */}
              <p className="text-[0.98rem] text-[#e2e8f0] leading-[1.88]">{item.a}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
