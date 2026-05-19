import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: {
      DEFAULT: "0",
      none: "0",
      sm: "0",
      md: "0",
      lg: "0",
      xl: "0",
      "2xl": "0",
      "3xl": "0",
      full: "0",
    },
    extend: {
      colors: {
        background: "#FFFFFF",
        foreground: "#000000",
        muted: "#F5F5F5",
        mutedForeground: "#525252",
        border: "#000000",
        borderLight: "#E5E5E5",
        card: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-source-serif)", "serif"],
        serif: ["var(--font-source-serif)", "serif"],
        display: ["var(--font-playfair)", "serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      fontSize: {
        "landing-h1": ["40px", { lineHeight: "1", fontWeight: "600" }],
        "landing-h1-lg": ["72px", { lineHeight: "1", fontWeight: "600" }],
        "question-prompt": ["22px", { lineHeight: "1.2", fontWeight: "600" }],
        "question-prompt-lg": ["24px", { lineHeight: "1.2", fontWeight: "600" }],
      },
      spacing: {
        section: "24px",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInSuccess: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.1s linear forwards",
        slideUp: "slideUp 0.1s linear forwards",
        fadeInSuccess: "fadeInSuccess 0.1s linear forwards",
      },
      transitionDuration: {
        interactive: "100ms",
      },
    },
  },
  plugins: [],
};

export default config;
