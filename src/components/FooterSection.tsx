import { personal } from "@/lib/data";

const techStack = ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"];
const researchFocus = ["Educational AI", "Knowledge Tracing", "LLM Systems", "Learning Sciences"];

export default function FooterSection() {
  return (
    <footer
      className="border-t border-white/[0.08]"
      style={{ background: "rgba(11,15,22,0.95)", backdropFilter: "blur(20px)" }}
    >
      {/* Main footer body */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">

          {/* Identity + mission */}
          <div className="sm:col-span-1">
            <p className="font-serif italic text-[#e2e8f0] text-[1.05rem] mb-3">
              Ramcharan Kottam
            </p>
            <p className="text-[0.82rem] text-[#64748b] leading-[1.75] max-w-[220px]">
              Building AI systems that help people reason — not just answer. Currently at NC State&apos;s Game2Learn Lab.
            </p>
          </div>

          {/* Research focus */}
          <div>
            <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.18em] uppercase mb-4">
              Research Focus
            </p>
            <ul className="space-y-2">
              {researchFocus.map(f => (
                <li key={f} className="flex items-center gap-2 text-[0.82rem] text-[#94a3b8]">
                  <span className="w-1 h-1 rounded-full bg-[#60a5fa] shrink-0 opacity-60" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Built with + links */}
          <div>
            <p className="text-[0.62rem] font-mono font-semibold text-[#60a5fa] tracking-[0.18em] uppercase mb-4">
              Built With
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {techStack.map(t => (
                <span key={t} className="text-[0.65rem] font-mono text-[#64748b] bg-white/[0.04] border border-white/[0.07] rounded px-2 py-0.5">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 text-[0.82rem] font-mono text-[#64748b]">
              <a href={personal.github} target="_blank" rel="noopener noreferrer"
                className="hover:text-[#94a3b8] transition-colors">GitHub</a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
                className="hover:text-[#94a3b8] transition-colors">LinkedIn</a>
              <a href={`mailto:${personal.email}`}
                className="hover:text-[#94a3b8] transition-colors">Email</a>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[0.72rem] font-mono text-[#334155]">
            © 2026 Ramcharan Kottam · Raleigh, NC
          </p>
          <p className="text-[0.72rem] font-mono text-[#334155] italic">
            &ldquo;The goal is understanding, not the answer.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
