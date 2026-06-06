"use client";

const NODES = [
  { x:  95, y:  55, r: 3.5, label: "BKT Model",        bright: true,  color: "#60a5fa" },
  { x: 215, y: 125, r: 2.5, label: "RAG Pipeline",     bright: true,  color: "#818cf8" },
  { x: 345, y:  72, r: 4.0, label: "LLM Reasoning",    bright: true,  color: "#60a5fa" },
  { x: 445, y: 155, r: 2.5, label: "Proof Systems",    bright: false, color: "#94a3b8" },
  { x: 565, y:  85, r: 3.0, label: "Knowledge Graphs", bright: true,  color: "#34d399" },
  { x: 655, y: 175, r: 2.5, label: "Feature Eng.",     bright: false, color: "#94a3b8" },
  { x: 735, y:  50, r: 4.0, label: "PyTorch",          bright: true,  color: "#f472b6" },
  { x: 815, y: 145, r: 2.5, label: "Ensemble Models",  bright: false, color: "#94a3b8" },
  { x: 925, y:  75, r: 3.0, label: "Transformers",     bright: true,  color: "#a78bfa" },
  { x: 145, y: 225, r: 2.5, label: "Bloom's Taxonomy", bright: false, color: "#94a3b8" },
  { x: 305, y: 265, r: 3.5, label: "Socratic Method",  bright: true,  color: "#34d399" },
  { x: 485, y: 235, r: 2.5, label: "ITS Research",     bright: false, color: "#94a3b8" },
  { x: 625, y: 285, r: 2.5, label: "Mastery Models",   bright: false, color: "#94a3b8" },
  { x: 765, y: 245, r: 2.5, label: "DataFest",         bright: false, color: "#94a3b8" },
  { x: 885, y: 215, r: 3.5, label: "XGBoost",          bright: true,  color: "#fbbf24" },
  { x:  50, y: 340, r: 2.5, label: "Pedagogy",         bright: false, color: "#94a3b8" },
  { x: 180, y: 390, r: 3.0, label: "Attention",        bright: true,  color: "#60a5fa" },
  { x: 320, y: 360, r: 2.5, label: "Embeddings",       bright: false, color: "#94a3b8" },
  { x: 460, y: 420, r: 3.5, label: "Fine-tuning",      bright: true,  color: "#a78bfa" },
  { x: 590, y: 355, r: 2.5, label: "Evaluation",       bright: false, color: "#94a3b8" },
  { x: 720, y: 400, r: 3.0, label: "Inference",        bright: true,  color: "#34d399" },
  { x: 850, y: 370, r: 2.5, label: "Datasets",         bright: false, color: "#94a3b8" },
  { x: 960, y: 430, r: 2.5, label: "Benchmarks",       bright: false, color: "#94a3b8" },
];

const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14],
  [2, 6], [1, 9], [3, 10], [4, 11], [5, 12], [6, 13], [7, 14],
  [0, 2], [2, 8], [10, 12], [11, 13],
  [9, 15], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22],
  [10, 16], [11, 17], [12, 18], [13, 19], [14, 20],
  [16, 18], [18, 20], [17, 19],
];

const TILE_H   = 460;
const TILE_COUNT = 14;

export default function GraphBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} aria-hidden="true">

      {/* Base */}
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(160deg, #0d1117 0%, #0b0f18 40%, #090b0e 100%)" }} />

      {/* Dot grid — pulled back further */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(148,163,184,0.055) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }} />

      {/* Ambient orbs — reduced intensity */}
      <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 65%)", filter: "blur(90px)" }} />
      <div className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 65%)", filter: "blur(100px)" }} />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(52,211,153,0.05) 0%, transparent 65%)", filter: "blur(110px)" }} />

      {/* Graph */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: `${TILE_COUNT * TILE_H}px` }}
          viewBox={`0 0 1000 ${TILE_COUNT * TILE_H}`}
          fill="none"
          preserveAspectRatio="xMidYMin slice"
        >
          <defs>
            {/* Softer glow — reduced stdDeviation */}
            <filter id="gBright" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="gEdge" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="0.8" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {Array.from({ length: TILE_COUNT }).map((_, tileIdx) => {
            const yOff   = tileIdx * TILE_H;
            const mirror = tileIdx % 2 === 1;
            return (
              <g key={tileIdx} transform={mirror ? `translate(1000,${yOff}) scale(-1,1)` : `translate(0,${yOff})`}>

                {/* Edges — dimmer */}
                {EDGES.map(([a, b], i) => {
                  const na = NODES[a], nb = NODES[b];
                  const bright = na.bright && nb.bright;
                  return (
                    <line key={i}
                      x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                      stroke={bright ? "rgba(148,163,184,0.22)" : "rgba(148,163,184,0.09)"}
                      strokeWidth={bright ? 0.9 : 0.6}
                      filter={bright ? "url(#gEdge)" : undefined}
                    />
                  );
                })}

                {/* Nodes */}
                {NODES.map((n, i) => (
                  <g key={i} filter={n.bright ? "url(#gBright)" : undefined}>
                    {n.bright && (
                      <>
                        <circle cx={n.x} cy={n.y} r={n.r + 12} fill={`${n.color}0a`} />
                        <circle cx={n.x} cy={n.y} r={n.r + 6}  fill={`${n.color}16`} />
                      </>
                    )}
                    <circle cx={n.x} cy={n.y} r={n.r}
                      fill={n.bright ? n.color : "rgba(148,163,184,0.22)"}
                      stroke={n.bright ? `${n.color}55` : "rgba(148,163,184,0.14)"}
                      strokeWidth="0.8"
                    />
                    {n.bright && (
                      <circle cx={n.x - n.r*0.3} cy={n.y - n.r*0.3} r={n.r*0.3}
                        fill="rgba(255,255,255,0.38)" />
                    )}
                  </g>
                ))}

                {/* Labels — brighter for readability, smaller for restraint */}
                {NODES.filter(n => n.bright).map((n, i) => (
                  <text key={i} x={n.x + n.r + 6} y={n.y + 3.5}
                    fontSize="8" fontFamily="'DM Sans',system-ui,sans-serif"
                    fontWeight="500" letterSpacing="0.2"
                    fill={n.color} opacity="0.65">{n.label}</text>
                ))}
                {NODES.filter(n => !n.bright).map((n, i) => (
                  <text key={i} x={n.x + n.r + 5} y={n.y + 3}
                    fontSize="6.5" fontFamily="'DM Sans',system-ui,sans-serif"
                    fill="rgba(148,163,184,0.30)" letterSpacing="0.2">{n.label}</text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Overlay — slightly lighter so content cards pop more */}
      <div className="absolute inset-0" style={{ background: "rgba(9,11,14,0.52)" }} />
    </div>
  );
}
