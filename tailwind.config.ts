import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        void: '#050810',
        base: '#080D1A',
        surface: '#0C1220',
        elevated: '#101827',
        card: '#141F32',
        border: '#1A2B45',
        'border-bright': '#243B5E',
        muted: '#4A637E',
        text: '#C8D8E8',
        'text-bright': '#E8F0F8',
        'text-dim': '#6B849A',
        cyan: {
          DEFAULT: '#06B6D4',
          bright: '#22D3EE',
          dim: '#0891B2',
          glow: 'rgba(6,182,212,0.15)',
        },
        indigo: {
          DEFAULT: '#6366F1',
          bright: '#818CF8',
          dim: '#4F46E5',
        },
        emerald: {
          DEFAULT: '#10B981',
          bright: '#34D399',
          dim: '#059669',
        },
        amber: {
          DEFAULT: '#F59E0B',
          bright: '#FCD34D',
          dim: '#D97706',
        },
        rose: {
          DEFAULT: '#F43F5E',
          bright: '#FB7185',
          dim: '#E11D48',
        },
        violet: {
          DEFAULT: '#8B5CF6',
          bright: '#A78BFA',
          dim: '#7C3AED',
        },
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(6,182,212,0.25), 0 0 60px rgba(6,182,212,0.1)',
        'glow-indigo': '0 0 20px rgba(99,102,241,0.25)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'elevated': '0 8px 40px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(26,43,69,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,69,0.3) 1px, transparent 1px)`,
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      animation: {
        'slide-in-right': 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.2s ease-out',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        slideInRight: {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { transform: 'scale(0.95)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(6,182,212,0.2)' },
          '50%': { boxShadow: '0 0 25px rgba(6,182,212,0.5)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
