/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#F4F6F8',
          100: '#E3E8ED',
          300: '#9AA8B5',
          500: '#4C5C6B',
          700: '#22313F',
          900: '#101B26',
        },
        sand: {
          50: '#FBF8F2',
          100: '#F5F0E6',
          200: '#EAE1D1',
          300: '#D8C9B2',
        },
        clay: {
          50: '#FDF2ED',
          100: '#F9DDD2',
          400: '#E2835F',
          500: '#D2683F',
          600: '#B4502C',
        },
        teal: {
          500: '#1F7A6C',
          600: '#166457',
          700: '#114F45',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'Malgun Gothic',
          'Segoe UI',
          'sans-serif',
        ],
        display: ['Georgia', 'Times New Roman', 'Apple SD Gothic Neo', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,27,38,0.06), 0 12px 32px -12px rgba(16,27,38,0.18)',
        phone: '0 32px 80px -24px rgba(16,27,38,0.45)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        rise: 'rise 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
