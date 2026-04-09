/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0f0ff',
          100: '#e0e0ff',
          200: '#c8c8ff',
          300: '#a4a4ff',
          400: '#8080ff',
          500: '#6366f1',  // indigo-500
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        accent: {
          400: '#a78bfa',  // violet-400
          500: '#8b5cf6',  // violet-500
          600: '#7c3aed',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'fade-in':    'fadeIn 0.6s ease forwards',
        'fade-up':    'fadeUp 0.6s ease forwards',
        'slide-in':   'slideIn 0.5s ease forwards',
        'float':      'float 3s ease-in-out infinite',
        'glow':       'glow 2s ease-in-out infinite',
        'gradient':   'gradient 6s ease infinite',
        'typing':     'typing 3.5s steps(40,end), blink .75s step-end infinite',
      },
      keyframes: {
        fadeIn:   { from: { opacity: '0' }, to: { opacity: '1' } },
        fadeUp:   { from: { opacity: '0', transform: 'translateY(30px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn:  { from: { transform: 'translateX(-30px)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        float:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        glow:     { '0%,100%': { boxShadow: '0 0 20px rgba(99,102,241,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(99,102,241,0.6)' } },
        gradient: { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        typing:   { from: { width: '0' }, to: { width: '100%' } },
        blink:    { 'from,to': { borderColor: 'transparent' }, '50%': { borderColor: 'currentColor' } },
      },
      backgroundSize: { '200%': '200%' },
      screens: { xs: '480px' },
    },
  },
  plugins: [],
};
