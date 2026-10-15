/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0b0d0e",
        surface: "#0b0d0e",
        "surface-card": "#131619",
        "surface-border": "#22262a",
        "surface-hover": "#1c2024",
        hairline: "#22262a",
        primary: "#f0f2f5",
        muted: "#9ca3af",
        safety: "#e05638",
        editorial: "#f0f2f5",
        "editorial-muted": "#9ca3af",

        // Swatch compatibility aliases
        aqua: "#8bd7d2",
        "teal-deep": "#32a0a1",
        cream: "#fff0c6",
        coral: "#e05638",
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-ronzino)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-inter)', 'var(--font-ronzino)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-space-mono)', 'monospace'],
        technical: ['var(--font-space-mono)', 'monospace'],
        bebas: ['var(--font-bebas-neue)', 'Bebas Neue', 'sans-serif'],
        ronzino: ['var(--font-ronzino)', 'Ronzino', 'system-ui', 'sans-serif'],
        blackbird: ['var(--font-blackbird)', 'Projekt Blackbird', 'system-ui', 'sans-serif'],
      },
      animation: {
        'drift-slow': 'drift 8s ease-in-out infinite',
        'marquee': 'marquee 28s linear infinite',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
