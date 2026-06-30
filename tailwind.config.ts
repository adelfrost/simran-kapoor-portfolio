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
        // Dark cinematic base
        ink: "#0b0a08",
        ink2: "#14110d",
        ink3: "#1c1813",
        bone: "#ece7dd",
        boneDim: "#9a9182",
        // Light "paper" section (Mainframe-style contact)
        paper: "#f4efe6",
        paperInk: "#14110d",
        // Accent
        gold: "#c9a25e",
        goldDim: "#a8854a",
        // Legacy aliases (kept so existing components/admin keep compiling)
        bg: "#f5f0e6",
        "bg-dark": "#111008",
        text: "#1c1a16",
        "text-muted": "#8c8070",
        accent: "#b8935a",
        surface: "rgba(28,26,22,0.04)",
      },
      fontFamily: {
        sans: ["Figtree", "system-ui", "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        display: ['"Cormorant Garamond"', "serif"],
      },
      letterSpacing: {
        tightest: "-0.06em",
        ultratight: "-0.04em",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      maxWidth: {
        shell: "1340px",
        "1280": "1280px",
      },
      screens: {
        mobile: { max: "809.98px" },
        "md-tablet": { min: "810px", max: "1199.98px" },
      },
    },
  },
  plugins: [],
};
export default config;
