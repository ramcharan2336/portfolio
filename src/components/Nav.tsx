"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, personal } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active,   setActive]   = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = navLinks.map(l => l.href.slice(1));
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0d1117]/90 backdrop-blur-xl border-b border-white/[0.07]" : ""
    }`}>
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="font-serif italic text-[#e2e8f0] text-lg tracking-tight hover:text-white transition-colors">
          rk
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-0.5">
          {navLinks.map(link => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <a key={link.href} href={link.href}
                className={`relative px-3.5 py-1.5 text-[0.82rem] rounded-lg transition-colors duration-200 ${
                  isActive ? "text-white" : "text-[#64748b] hover:text-[#94a3b8]"
                }`}>
                {isActive && (
                  <motion.span layoutId="nav-pill"
                    className="absolute inset-0 bg-white/[0.08] rounded-lg"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* CTA */}
        <a href={`mailto:${personal.email}`}
          className="hidden md:inline-flex items-center gap-1.5 bg-white text-[#0d1117] text-[0.78rem] font-semibold px-4 py-2 rounded-full hover:bg-[#e2e8f0] transition-colors">
          Get in touch
        </a>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-[#64748b] hover:text-[#94a3b8] transition-colors"
          onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? <path d="M3 3l12 12M15 3L3 15" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-b border-white/[0.07] bg-[#0d1117]">
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map(l => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                  className="px-3 py-2.5 text-sm text-[#94a3b8] hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors">
                  {l.label}
                </a>
              ))}
              <a href={`mailto:${personal.email}`}
                className="mt-2 px-3 py-2.5 text-sm font-semibold text-white bg-white/[0.08] rounded-lg text-center">
                Get in touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
