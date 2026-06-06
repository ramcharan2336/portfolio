"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { journey } from "@/lib/data";

const periodTheme: Record<string, { color: string; dotBg: string }> = {
  "Before 2023": { color: "#64748b", dotBg: "rgba(100,116,139,0.25)" },
  "Fall 2023":   { color: "#60a5fa", dotBg: "rgba(96,165,250,0.20)"  },
  "Summer 2024": { color: "#fbbf24", dotBg: "rgba(251,191,36,0.20)"  },
  "Fall 2024":   { color: "#34d399", dotBg: "rgba(52,211,153,0.20)"  },
  "2025":        { color: "#a78bfa", dotBg: "rgba(167,139,250,0.20)" },
  "Now":         { color: "#60a5fa", dotBg: "rgba(96,165,250,0.20)"  },
};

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

export default function JourneySection() {
  return (
    <section id="journey" className="max-w-5xl mx-auto px-6 sm:px-8 py-24">
      <Reveal>
        <p className="text-[0.65rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-4">Journey</p>
        <h2 className="font-serif italic text-display-md text-[#f1f5f9] mb-3">How I got here</h2>
        <p className="text-[0.88rem] text-[#64748b] leading-relaxed mb-16 max-w-md">
          Not a biography. A record of the questions that changed direction.
        </p>
      </Reveal>

      <div className="relative">
        {/* Spine line */}
        <div className="absolute left-[7px] top-3 bottom-3 w-px"
          style={{ background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent)" }} />

        <div className="space-y-10 pl-1">
          {journey.map((item, i) => {
            const theme = periodTheme[item.period] ?? { color: "#64748b", dotBg: "rgba(100,116,139,0.2)" };
            const isCurrent = item.period === "Now";

            return (
              <Reveal key={i} delay={i * 0.06}>
                <div className="flex gap-6">
                  {/* Dot */}
                  <div className="relative shrink-0 mt-[0.35rem] w-3.5">
                    {isCurrent ? (
                      <>
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-[#0d1117]"
                          style={{ background: theme.color, boxShadow: `0 0 12px ${theme.color}80` }} />
                        <div className="absolute inset-0 rounded-full animate-ping opacity-25"
                          style={{ background: theme.color }} />
                      </>
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border"
                        style={{ background: theme.dotBg, borderColor: `${theme.color}50` }} />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className="text-[0.65rem] font-mono font-semibold tracking-[0.14em] uppercase"
                        style={{ color: theme.color }}>
                        {item.period}
                      </span>
                      <span className="text-[0.65rem] font-mono text-[#334155]">
                        {item.place}
                      </span>
                    </div>

                    <h3 className="text-[0.95rem] font-semibold text-[#e2e8f0] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[0.84rem] text-[#64748b] leading-[1.82] mb-3">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map(t => (
                        <span key={t} className="text-[0.62rem] font-mono text-[#475569] bg-white/[0.04] border border-white/[0.07] rounded px-2 py-0.5">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
