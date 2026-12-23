/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Navy and gold brand palette
        // Primary brand scale: deep navy. (Kept under the `forest` key so
        // every existing class follows the new palette.)
        forest: {
          50: '#f3f6fb',
          100: '#e2e9f3',
          200: '#c4d1e4',
          300: '#94a9c9',
          400: '#607ca6',
          500: '#3d5a86',
          DEFAULT: '#3d5a86',
          600: '#2d4771',
          700: '#23385b',
          800: '#1a2b47',
          900: '#111d33',
        },
        sky: {
          DEFAULT: '#2f8fd6',
          500: '#2f8fd6',
          600: '#1f74b5',
          700: '#1a5f95',
        },
        ember: {
          50: '#fff4ed',
          100: '#ffe5d4',
          200: '#ffc7a8',
          300: '#ffa170',
          400: '#ff7a3c',
          500: '#f25c0a',
          DEFAULT: '#f25c0a',
          600: '#d94a00',
          700: '#b43c05',
        },
        // Brand gold for the Elight Kitten Empire crown and accents
        gold: {
          100: '#f7eed3',
          200: '#efdca6',
          300: '#e3c77d',
          400: '#d6b25f',
          500: '#c9a24a',
          DEFAULT: '#c9a24a',
          600: '#a9822f',
          700: '#8a6a22',
        },
        cream: '#faf7f1',
        sand: '#f3ece0',
        ink: '#2b2a28',
        muted: '#6b6661',
      },
      fontFamily: {
        heading: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(43, 42, 40, 0.18)',
        lift: '0 22px 45px -18px rgba(43, 42, 40, 0.30)',
        glow: '0 0 0 4px rgba(242, 92, 10, 0.18)',
        gold: '0 18px 40px -16px rgba(169, 130, 47, 0.55)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(242, 92, 10, 0.45)' },
          '50%': { transform: 'scale(1.04)', boxShadow: '0 0 0 12px rgba(242, 92, 10, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(220%) skewX(-20deg)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease forwards',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        shine: 'shine 0.9s ease',
        'spin-slow': 'spin-slow 40s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
      backgroundImage: {
        'paw-pattern':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cg fill='%231a2b47' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='34' r='8'/%3E%3Ccircle cx='18' cy='22' r='3.5'/%3E%3Ccircle cx='30' cy='18' r='3.5'/%3E%3Ccircle cx='42' cy='22' r='3.5'/%3E%3C/g%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
