import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202A",
        panel: "#F7F8FA",
        steel: "#D9E1E8",
        mint: "#1F9D7A",
        amber: "#D88A2D",
        berry: "#B24B6B"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 32, 42, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;

