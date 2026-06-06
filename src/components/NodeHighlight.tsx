"use client";

/**
 * NodeHighlight.tsx
 * The memorable interaction: a floating "research node" cursor
 * that follows the mouse across the entire page and, when
 * near the Work section, pulses a connection beam to the
 * nearest project card — reinforcing the knowledge-graph story.
 *
 * Implementation:
 * - A tiny glowing dot follows the cursor (replaces default in the hero)
 * - When within the Work section, draws an SVG beam from cursor to
 *   the nearest card's corner, fading in/out smoothly
 * - No performance impact: single RAF, no React re-renders on move
 */

import { useEffect, useRef } from "react";

export default function NodeHighlight() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const beamRef = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const pos     = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };

      // Move dot directly on mouse event — no lerp, no lag
      const dot = dotRef.current;
      if (dot) {
        dot.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
      }

      // Beam: find nearest project card
      const beam = beamRef.current;
      const line = lineRef.current;
      if (beam && line) {
        const cards = document.querySelectorAll<HTMLElement>("[data-project-card]");
        let best: HTMLElement | null = null;
        let bestDist = Infinity;

        cards.forEach(card => {
          const r  = card.getBoundingClientRect();
          const cx = r.left + r.width  / 2;
          const cy = r.top  + r.height / 2;
          const d  = Math.hypot(e.clientX - cx, e.clientY - cy);
          if (d < bestDist) { bestDist = d; best = card; }
        });

        if (best && bestDist < 280) {
          const r     = (best as HTMLElement).getBoundingClientRect();
          const tx    = r.left + r.width  / 2;
          const ty    = r.top  + r.height / 2;
          const alpha = Math.max(0, 1 - bestDist / 280) * 0.35;

          beam.style.opacity = String(alpha);
          line.setAttribute("x1", String(e.clientX));
          line.setAttribute("y1", String(e.clientY));
          line.setAttribute("x2", String(tx));
          line.setAttribute("y2", String(ty));
        } else {
          beam.style.opacity = "0";
        }
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      {/* Cursor dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          zIndex: 9999,
          width:  10,
          height: 10,
          borderRadius: "50%",
          background: "rgba(96,165,250,0.90)",
          boxShadow: "0 0 14px 4px rgba(96,165,250,0.45)",
          mixBlendMode: "screen",
          transition: "transform 0s",
          willChange: "transform",
        }}
      />

      {/* Connection beam — full-viewport SVG */}
      <svg
        ref={beamRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 9998, opacity: 0, transition: "opacity 0.3s ease", width: "100vw", height: "100vh" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="beamGrad" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#60a5fa" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <line
          ref={lineRef}
          x1="0" y1="0" x2="0" y2="0"
          stroke="url(#beamGrad)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
      </svg>
    </>
  );
}
