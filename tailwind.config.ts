import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: "#10B981",
          foreground: "#0B4A3F",
        },
      },
      backgroundImage: {
        "leaf-gradient": "radial-gradient(circle at top left, rgba(16,185,129,0.12), transparent 55%), radial-gradient(circle at bottom right, rgba(16,185,129,0.14), transparent 50%)",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(16, 185, 129, 0.25)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
