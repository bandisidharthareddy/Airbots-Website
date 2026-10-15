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
        // Dark Architectural Charcoal
        void: "#0b0d0e",
        charcoal: "#121518",
        "surface-plate": "#181c20",
        "steel-hairline": "#22262a",
        "steel-border": "#2c3238",

        // Warm Ivory Editorial Paper Surfaces
        "paper-ivory": "#f4f3ef",
        "paper-card": "#ebe8e1",
        "paper-border": "#dfdad0",
        "ink-black": "#111315",
        "ink-slate": "#5a5852",

        // Precision Accents
        safety: "#e05638",
        "kinetic-orange": "#ff6432",
        "signal-green": "#10b981",
        "avionics-blue": "#2563eb",
        "podium-gold": "#f59e0b",

        // Compatibility aliases and surfaces
        surface: "#0b0d0e",
        "surface-card": "#131619",
        "surface-border": "#22262a",
        "surface-hover": "#1c2024",
        hairline: "#22262a",
        primary: "#f0f2f5",
        muted: "#9ca3af",
        editorial: "#f0f2f5",
        "editorial-muted": "#9ca3af",
        aqua: "#8bd7d2",
        "teal-deep": "#32a0a1",
        cream: "#fff0c6",
        coral: "#e05638",
      },
      fontFamily: {
        grotesk: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        bebas: ['var(--font-bebas-neue)', 'Bebas Neue', 'sans-serif'],
        heading: ['var(--font-space-grotesk)', 'var(--font-ronzino)', 'var(--font-bebas-neue)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-space-mono)', 'monospace'],
        technical: ['var(--font-ibm-plex)', 'var(--font-space-mono)', 'monospace'],
        ronzino: ['var(--font-ronzino)', 'Ronzino', 'sans-serif'],
        blackbird: ['var(--font-blackbird)', 'Projekt Blackbird', 'sans-serif'],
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
