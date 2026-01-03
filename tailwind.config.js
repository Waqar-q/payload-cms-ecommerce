/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          900: '#050505',
          800: '#0A0A0A',
        },
        surface: {
          100: '#0E0E0E',
          200: '#1A1A1A',
        },
        primary: {
          300: '#5DD5F9',
          500: '#36C9F6',
          600: '#2AB4DD',
          700: '#203762',
          800: '#1A2D51',
        },
        accent: {
          300: '#B857FF',
          400: '#A637FF',
          500: '#8C2DD9',
          600: '#491078',
          700: '#3A0D61',
        },
        muted: {
          300: '#A8B0C8',
          400: '#8A93AB',
          500: '#6C768E',
        },
        text: {
          100: '#FFFFFF',
          200: '#E5E5E5',
          300: '#CCCCCC',
        },
      },
      fontFamily: {
        sans: [
          'Inter Variable',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      fontSize: {
        xs: ['14px', { lineHeight: '1.45' }],
        sm: ['16px', { lineHeight: '1.45' }],
        base: ['16px', { lineHeight: '1.45' }],
        md: ['18px', { lineHeight: '1.45' }],
        lg: ['20px', { lineHeight: '1.45' }],
        xl: ['28px', { lineHeight: '1.2' }],
        '2xl': ['40px', { lineHeight: '1.2' }],
        '3xl': ['64px', { lineHeight: '1.2' }],
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },
      letterSpacing: {
        tight: '-0.02em',
        normal: '0',
        wide: '0.02em',
        headline: '0.075em',
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        7: '32px',
        8: '48px',
        9: '64px',
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '12px',
        lg: '16px',
        full: '9999px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.35)',
        elevated: '0 8px 24px rgba(0, 0, 0, 0.45)',
        focus: '0 0 0 2px rgba(54, 201, 246, 0.4)',
        inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.2)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '220ms',
        slow: '300ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease-out',
      },
      maxWidth: {
        grid: '1400px',
      },
      gridTemplateColumns: {
        12: 'repeat(12, minmax(0, 1fr))',
      },
      gap: {
        gutter: '24px',
      },
      backdropBlur: {
        nav: '6px',
      },
    },
  },
  plugins: [],
};
