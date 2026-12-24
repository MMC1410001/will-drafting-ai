import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // fontFamily: {
      //   sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      //   serif: ["var(--font-newsreader)", "Georgia", "serif"],
      // },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-newsreader)", "Georgia", "serif"],
      },
      fontSize: {
        // Main Typography Scale with Uniform Font Weights
        h1: ["44px", { lineHeight: "1.2", fontWeight: "700" }],      // Main page titles - Bold
        h2: ["32px", { lineHeight: "1.25", fontWeight: "600" }],     // Section headers - Semibold
        h3: ["24px", { lineHeight: "1.3", fontWeight: "600" }],      // Subsection headers - Semibold
        h4: ["20px", { lineHeight: "1.35", fontWeight: "600" }],     // Card titles - Semibold
        "body-lg": ["18px", { lineHeight: "1.55", fontWeight: "500" }], // Important text - Medium
        body: ["16px", { lineHeight: "1.55", fontWeight: "400" }],   // Regular content - Normal
        "body-sm": ["14px", { lineHeight: "1.5", fontWeight: "400" }], // Secondary text - Normal
        caption: ["12px", { lineHeight: "1.4", fontWeight: "400" }], // Small labels - Normal
        // Legacy support
        base: ["16px", { lineHeight: "1.55", fontWeight: "400" }],
      },
      colors: {
        "brand-white": "#23323B", // main dark
        "brand-gradient": "linear-gradient(180deg, #23323B 0%, #2D3E48 100%)",
        "brand-text": "#E0E6EA",
        "brand-blue": "#3C5663",
        "brand-muted": "#A0B2BA",
        border: "#3C4A52",
      },
      borderRadius: {
        lg: "12px",
        md: "8px",
        sm: "4px",
      },
      maxWidth: {
        content: "960px",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "fade-in": {
          from: {
            opacity: "0",
          },
          to: {
            opacity: "1",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
