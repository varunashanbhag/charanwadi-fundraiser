import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#FFF8F0',
          100: '#FFEEDD',
          200: '#FFD4AA',
          300: '#FFB877',
          400: '#FF9844',
          500: '#FF6B00',
          600: '#CC5500',
          700: '#994000',
          800: '#662A00',
          900: '#331500',
        },
        gold: {
          50: '#FBF7E8',
          100: '#F7EFCC',
          200: '#EFDF99',
          300: '#E7CF66',
          400: '#D4A337',
          500: '#B8860B',
          600: '#8B6508',
          700: '#5E4406',
          800: '#312303',
          900: '#181101',
        },
        maroon: {
          50: '#FDF2F2',
          100: '#FCE8E8',
          200: '#F8C4C4',
          300: '#F4A0A0',
          400: '#C44545',
          500: '#8B0000',
          600: '#700000',
          700: '#550000',
          800: '#3A0000',
          900: '#1F0000',
        },
      },
      fontFamily: {
        sans: ['Noto Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
