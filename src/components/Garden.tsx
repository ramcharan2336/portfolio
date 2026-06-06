"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { gardenNotes } from "@/lib/data";

const statusTheme: Record<string, { color: string; bg: string; border: string }> = {
  Seedling: { color: "#64748b", bg: "rgba(100,116,139,0.12)", border: "rgba(100,116,139,0.22)" },
  Growing:  { color: "#34d399", bg: "rgba(52,211,153,0.10)",  border: "rgba(52,211,153,0.25)"  },
  Evergreen:{ color: "#60a5fa", bg: "rgba(96,165,250,0.10)",  border: "rgba(96,165,250,0.25)"  },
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

export default function Garden() {
  return (
    <section id="garden" className="max-w-5xl mx-auto px-6 sm:px-8 py-24">
      <Reveal>
        <p className="text-[0.65rem] font-mono font-semibold text-[#60a5fa] tracking-[0.2em] uppercase mb-4">Digital Garden</p>
        <h2 className="font-serif italic text-display-md text-[#f1f5f9] mb-3">Notes in progress</h2>
        <p className="text-[0.92rem] text-[#94a3b8] leading-relaxed mb-5 max-w-md">
          A collection of evolving ideas — not finished essays, but thoughts still growing.
        </p>
        <div className="flex items-center gap-5 mb-14">
          {Object.entries(statusTheme).map(([k, v]) => (
            <span key={k} className="flex items-center gap-1.5 text-[0.68rem] font-mono" style={{ color: v.color }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: v.color }} />
              {k}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {gardenNotes.map((note, i) => {
          const st = statusTheme[note.status] ?? statusTheme.Seedling;
          return (
            <Reveal key={note.id} delay={i * 0.05}>
              <div className="group rounded-xl border transition-all duration-200 cursor-default overflow-hidden"
                style={{
                  background: "rgba(15,20,32,0.82)",
                  backdropFilter: "blur(16px)",
                  borderColor: "rgba(255,255,255,0.07)",
                  boxShadow: "0 1px 0 0 rgba(255,255,255,0.05) inset, 0 8px 24px rgba(0,0,0,0.3)",
                }}>
                {/* Top accent */}
                <div className="h-[1.5px]" style={{ background: `linear-gradient(90deg, ${st.border}, transparent)` }} />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[0.65rem] font-mono text-[#64748b] bg-white/[0.05] border border-white/[0.08] rounded px-2 py-0.5">
                      {note.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-[0.62rem] font-mono font-semibold rounded-md px-2 py-0.5"
                      style={{ color: st.color, background: st.bg, border: `1px solid ${st.border}` }}>
                      <span className="w-1 h-1 rounded-full" style={{ background: st.color }} />
                      {note.status}
                    </span>
                  </div>

                  {/* Title — improved */}
                  <h3 className="text-[0.92rem] font-semibold text-[#e2e8f0] leading-snug mb-2.5 group-hover:text-white transition-colors">
                    {note.title}
                  </h3>

                  {/* Preview — improved contrast */}
                  <p className="text-[0.82rem] text-[#94a3b8] leading-relaxed mb-4">
                    {note.preview}
                  </p>

                  {/* Date — improved */}
                  <p className="text-[0.65rem] font-mono text-[#475569]">{note.date}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
