/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#050816',
        'bg-secondary': '#0B1120',
        card: '#111827',
        primary: '#3B82F6',
        accent: '#06B6D4',
        'purple-accent': '#8B5CF6',
        success: '#10B981',
        text: '#FFFFFF',
        'text-secondary': '#94A3B8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        glow: '0 0 30px -5px rgba(59, 130, 246, 0.5)',
        'glow-accent': '0 0 30px -5px rgba(6, 182, 212, 0.5)',
        'glow-purple': '0 0 30px -5px rgba(139, 92, 246, 0.5)',
        premium: '0 20px 60px -20px rgba(59, 130, 246, 0.25)',
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'mesh-gradient':
          'radial-gradient(at 20% 30%, rgba(59,130,246,0.15) 0px, transparent 50%), radial-gradient(at 80% 20%, rgba(139,92,246,0.12) 0px, transparent 50%), radial-gradient(at 50% 80%, rgba(6,182,212,0.1) 0px, transparent 50%)',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
