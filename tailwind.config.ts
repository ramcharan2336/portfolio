/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ["var(--font-geist-sans)",  "system-ui", "sans-serif"],
        serif:   ["var(--font-instrument)",  "Georgia",   "serif"],
        mono:    ["var(--font-geist-mono)",  "monospace"],
      },
      colors: {
        // Graphite scale — true dark, not blue-tinted
        g: {
          950: "#080808",
          900: "#0f0f0f",
          850: "#141414",
          800: "#1a1a1a",
          750: "#202020",
          700: "#272727",
          600: "#363636",
          500: "#4a4a4a",
          400: "#6b6b6b",
          300: "#909090",
          200: "#b4b4b4",
          100: "#d4d4d4",
          50:  "#f0f0f0",
        },
        // Accent blues
        blue: {
          dim:    "#1d3a5e",
          mid:    "#2563eb",
          bright: "#3b82f6",
          pale:   "#93c5fd",
        },
        // Emerald for "live / active"
        emerald: {
          dim:    "#0f2e1e",
          mid:    "#059669",
          bright: "#10b981",
          pale:   "#6ee7b7",
        },
        // Amber for highlights
        amber: {
          dim:    "#2d1f00",
          mid:    "#d97706",
          bright: "#f59e0b",
        },
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem,8vw,7rem)",   { lineHeight: "1.0",  letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(2.5rem,5vw,4.5rem)",  { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.8rem,3vw,2.8rem)",  { lineHeight: "1.10", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.3rem,2vw,1.8rem)",  { lineHeight: "1.20", letterSpacing: "-0.02em"  }],
      },
      animation: {
        "fade-up":   "fadeUp 0.7s ease both",
        "fade-in":   "fadeIn 0.5s ease both",
        "pulse-soft":"pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        pulseSoft: {
          "0%,100%": { opacity: "1"   },
          "50%":     { opacity: "0.4" },
        },
      },
    },
  },
  plugins: [],
};
