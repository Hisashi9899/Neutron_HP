/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Neutronコーポレート: 深宇宙（ミッドナイト）× 中性子シアン
        deep: "#070B14",
        deep2: "#0A101C",
        ink: "#05080F",
        card: "#0D1420",
        paper: "#E8EFF8",
        gold: "#35D0E0",
        goldd: "#1FA8B8",
        // cryptoEngineプロダクト配色（実ダッシュボードと同一）
        navy: {
          950: "#070C18",
          900: "#0B1220",
          850: "#0E1728",
          800: "#131E33",
          700: "#1A2945",
        },
        accent: {
          DEFAULT: "#10B981",
          soft: "#34D399",
          pale: "#A7F3D0",
          deep: "#059669",
        },
        up: "#26A69A",
        down: "#EF5350",
      },
      letterSpacing: { phi: "0.22em" },
      maxWidth: { phi: "1080px" },
      fontFamily: { script: ["var(--font-script)", "cursive"] },
    },
  },
  plugins: [],
};
