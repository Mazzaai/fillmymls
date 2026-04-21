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
        ink: "#0b1220",
        mist: "#f4f6fb",
        surface: "#ffffff",
        accent: "#1e5bff",
        accentSoft: "#e8efff",
        accentDark: "#1547d9",
      },
      fontSize: {
        /** Slightly larger body for readability (mature agents, long sessions). */
        body: ["1.0625rem", { lineHeight: "1.65" }],
        lead: ["1.25rem", { lineHeight: "1.6" }],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 23, 42, 0.06), 0 8px 24px rgba(15, 23, 42, 0.06)",
        lift: "0 12px 40px rgba(15, 23, 42, 0.08)",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "Noto Sans",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
