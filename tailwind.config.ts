import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./config/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        atlas: {
          ink: "#0A2540",
          panel: "#111827",
          rail: "#1A1F36",
          primary: "#635BFF",
          primary2: "#7A73FF",
          pink: "#FF5996",
          orange: "#FFB17A",
          mint: "#00D4B1",
          cyan: "#00D4FF",
          amber: "#F8BC42"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        operational: "0 18px 50px rgba(0,0,0,.28)"
      }
    }
  },
  plugins: []
};

export default config;
