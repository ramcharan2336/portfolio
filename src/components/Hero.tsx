"use client";
import { personal } from "@/lib/data";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-14">
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 w-full py-24 md:py-32">

        {/* Status — now readable */}
        <div className="flex items-center gap-2.5 mb-10">
          <span className="dot-live" />
          <span className="text-[0.65rem] text-[#64748b] font-mono tracking-[0.18em] uppercase">
            {personal.status}
          </span>
        </div>

        {/* Headline — full contrast, "people learn." no longer invisible */}
        <h1 className="font-serif italic text-[clamp(2.8rem,6.5vw,5.5rem)] text-[#f1f5f9] leading-[1.02] tracking-[-0.02em] mb-8 max-w-3xl">
          Building intelligent<br />
          systems that help<br />
          <span className="not-italic font-light text-[#64748b]">
            people learn.
          </span>
        </h1>

        {/* Description — bumped from #64748b to #94a3b8 for readability */}
        <p className="text-[0.98rem] text-[#94a3b8] leading-[1.85] max-w-lg mb-12">
          CS student at NC State. Undergraduate researcher at the Game2Learn Lab.
          I work at the intersection of machine learning, education, and human cognition —
          building systems that don&apos;t just answer questions, but help people reason.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3 mb-16">
          <a href="#work"
            className="inline-flex items-center gap-2 bg-white text-[#0d1117] text-[0.84rem] font-semibold px-5 py-2.5 rounded-full hover:bg-[#e2e8f0] transition-colors shadow-[0_0_24px_rgba(255,255,255,0.08)]">
            View work
            <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M2 7h10M8 3l4 4-4 4" />
            </svg>
          </a>
          <a href="#garden"
            className="inline-flex items-center gap-2 border border-white/[0.15] text-[#cbd5e1] hover:text-white hover:border-white/[0.28] text-[0.84rem] font-medium px-5 py-2.5 rounded-full transition-colors">
            Read notes
          </a>
          <a href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 text-[#94a3b8] hover:text-[#cbd5e1] text-[0.84rem] font-medium px-5 py-2.5 rounded-full transition-colors">
            Get in touch
          </a>
        </div>

        {/* Meta strip — bumped from near-invisible */}
        <div className="flex flex-wrap items-center gap-5 text-[0.72rem] text-[#475569] font-mono">
          <span>{personal.location}</span>
          <span className="opacity-40">·</span>
          <span>{personal.university}</span>
          <span className="opacity-40">·</span>
          <a href={personal.github} target="_blank" rel="noopener noreferrer"
            className="hover:text-[#94a3b8] transition-colors">GitHub ↗</a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
            className="hover:text-[#94a3b8] transition-colors">LinkedIn ↗</a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#475569]">
        <span className="text-[0.58rem] font-mono tracking-[0.22em] uppercase">Scroll</span>
        <svg className="w-4 h-4 animate-bounce" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M8 3v10M4 9l4 4 4-4" />
        </svg>
      </div>
    </section>
  );
}
