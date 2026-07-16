import type { Config } from "tailwindcss";

/**
 * Theming is driven by CSS variables (see globals.css) so the whole palette —
 * including the single accent color — can be retuned in one place.
 * Colors are stored as space-separated RGB channels to support `/<alpha>` utilities
 * (e.g. `bg-accent/10`).
 */
const withAlpha = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: withAlpha("--bg"),
        surface: withAlpha("--surface"),
        border: withAlpha("--border"),
        foreground: withAlpha("--text"),
        muted: withAlpha("--muted"),
        accent: {
          DEFAULT: withAlpha("--accent"),
          fg: withAlpha("--accent-fg"),
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgb(0 0 0 / 0.04), 0 8px 24px rgb(0 0 0 / 0.06)",
        "card-dark": "0 1px 2px rgb(0 0 0 / 0.3), 0 12px 32px rgb(0 0 0 / 0.35)",
      },
      keyframes: {
        "gradient-pan": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(0, -3%, 0) scale(1.05)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(4%, -6%, 0) scale(1.12)" },
        },
        "float-medium": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-5%, 5%, 0) scale(0.92)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.8" },
        },
      },
      animation: {
        "gradient-pan": "gradient-pan 14s ease-in-out infinite",
        "float-slow": "float-slow 18s ease-in-out infinite",
        "float-medium": "float-medium 22s ease-in-out infinite",
        "pulse-soft": "pulse-soft 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
