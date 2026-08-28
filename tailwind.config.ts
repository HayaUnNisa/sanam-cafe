import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: '#F4EEE1',
          light: '#FAF6EC',
          dark: '#E7DCC4',
        },
        red: {
          brand: '#8A1C1C',
          deep: '#5C1010',
          bright: '#B23A2A',
        },
        ink: '#231A15',
        oak: '#B98F5E',
        walnut: '#4A342A',
        brass: '#A9793F',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
        arabic: ['"Aref Ruqaa"', 'serif'],
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        steam: {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)', opacity: '0.5' },
          '50%': { transform: 'translateY(-10px) scaleX(1.15)', opacity: '0.9' },
        },
      },
      animation: {
        rise: 'rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        steam: 'steam 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
