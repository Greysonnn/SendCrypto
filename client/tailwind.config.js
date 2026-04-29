module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    fontFamily: {
      display: ['"DM Sans"', "system-ui", "sans-serif"],
      sans: ['"DM Sans"', "system-ui", "sans-serif"],
      mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
    },
    extend: {
      colors: {
        brand: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
        },
        surface: {
          DEFAULT: "#0c0c10",
          raised: "#12121a",
        },
      },
      boxShadow: {
        glow: "0 0 24px -4px rgba(45, 212, 191, 0.35)",
        "glow-violet": "0 0 32px -6px rgba(139, 92, 246, 0.35)",
        card: "0 2px 8px rgba(0,0,0,0.2), 0 12px 40px rgba(0,0,0,0.35)",
      },
      ringColor: {
        focus: "rgba(45, 212, 191, 0.4)",
      },
      screens: {
        mf: "990px",
      },
      keyframes: {
        "slide-in": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "slide-in": "slide-in 0.35s ease-out",
        "fade-in": "fade-in 0.5s ease-out forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
