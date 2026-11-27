/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './content/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brend palitrası logodan götürülüb: tünd fon + magenta/çəhrayı aksent.
        // Logo dəyişsə yalnız bu bloku dəyişmək kifayətdir — bütün sayt uyğunlaşır.
        brand: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#e01f87',
          700: '#be126d',
          800: '#9d1159',
          900: '#83144e',
          950: '#50042b',
        },
        ink: {
          50: '#f7f7f8',
          100: '#eeeef1',
          200: '#dadce2',
          300: '#b8bac4',
          400: '#8f93a1',
          500: '#6f7384',
          600: '#595c6c',
          700: '#494b58',
          800: '#3f404a',
          900: '#27282f',
          950: '#121318',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,19,24,0.04), 0 8px 24px -8px rgba(18,19,24,0.12)',
        lift: '0 2px 4px rgba(18,19,24,0.06), 0 24px 48px -16px rgba(157,17,89,0.22)',
        glow: '0 0 0 1px rgba(224,31,135,0.25), 0 18px 40px -12px rgba(224,31,135,0.45)',
      },
      backgroundImage: {
        'grid-light':
          'linear-gradient(to right, rgba(18,19,24,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,19,24,0.05) 1px, transparent 1px)',
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.6' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both',
        'pulse-ring': 'pulseRing 2.8s cubic-bezier(0.22,1,0.36,1) infinite',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
