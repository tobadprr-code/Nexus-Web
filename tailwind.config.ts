import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fondo y superficies (negro neutro, apenas cálido)
        void: "#070808",
        surface: {
          DEFAULT: "#0d0f0e",
          2: "#131615",
          3: "#1a1e1c",
        },
        line: {
          DEFAULT: "#1f2422",
          strong: "#2c3330",
        },
        // Verde lima tomado directamente del isotipo de NEXUS
        brand: {
          DEFAULT: "#b4ec00",
          light: "#ccf64a",
          dim: "#8ab800",
          ink: "#0a1000",
        },
        ink: {
          DEFAULT: "#f3f5f0",
          muted: "#a9b0aa",
          dim: "#7e857f",
        },
        // Nexus Kine (/kine): los mismos colores que el sistema
        kine: {
          primary: "#0B5FCC",
          dark: "#084A9C",
          navy: "#0A2A4D",
          accent: "#1CA7F2",
          bg: "#F5F8FC",
          line: "#E1E9F2",
          text: "#16222E",
          muted: "#5B6B7C",
        },
        // Paleta real de WhatsApp (modo oscuro) para los mockups de chat
        wa: {
          green: "#25d366",
          bg: "#0b141a",
          header: "#1f2c34",
          in: "#202c33",
          out: "#005c4b",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        kine: ["var(--font-kine)", "ui-sans-serif", "system-ui", "sans-serif"],
        "kine-display": ["var(--font-kine-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(180,236,0,0.35), 0 12px 36px -12px rgba(180,236,0,0.55)",
        "glow-soft": "0 0 60px -20px rgba(180,236,0,0.35)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 24px 60px -30px rgba(0,0,0,0.9)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
