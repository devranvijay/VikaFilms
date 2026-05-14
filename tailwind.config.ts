import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold:         "var(--gold)",
        "gold-light": "var(--gold-light)",
        "gold-dim":   "var(--gold-dim)",
        black:        "var(--black)",
        "near-black": "var(--near-black)",
        surface:      "var(--surface)",
        "surface-2":  "var(--surface-2)",
        "surface-3":  "var(--surface-3)",
        text:         "var(--text)",
        "text-2":     "var(--text-2)",
        "text-muted": "var(--text-muted)",
        "text-dim":   "var(--text-dim)",
        border:       "var(--border)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans:    ["var(--font-sans)", "system-ui", "sans-serif"],
        accent:  ["var(--font-accent)", "Georgia", "serif"],
      },
      transitionTimingFunction: {
        cinema: "var(--ease-cinema)",
        smooth: "var(--ease-smooth)",
        spring: "var(--ease-spring)",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUpFade: {
          "0%":   { opacity: "0", transform: "translateY(60px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInDown: {
          "0%":   { opacity: "0", transform: "translateY(-16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-6px)" },
        },
        pulseRing: {
          "0%, 100%": { transform: "scale(1)",    opacity: "0.3"  },
          "50%":      { transform: "scale(1.25)", opacity: "0.08" },
        },
        spinSlow: {
          "0%":   { transform: "rotate(0deg)"   },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee:         "marquee 28s linear infinite",
        "marquee-slow":  "marquee 46s linear infinite",
        "fade-in":       "fadeIn 1s ease forwards",
        "slide-up-fade": "slideUpFade 0.9s cubic-bezier(0.16,1,0.3,1) forwards",
        "slide-in-down": "slideInDown 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        float:           "float 5s ease-in-out infinite",
        "pulse-ring":    "pulseRing 3s ease-in-out infinite",
        "spin-slow":     "spinSlow 14s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
