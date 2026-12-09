/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--bg-primary)',
        panel: 'var(--bg-card)',
        elevated: 'var(--bg-elevated)',
        cyan: 'var(--accent-cyan)',
        violet: 'var(--accent-purple)',
        blue: 'var(--accent-blue)'
      },
      fontFamily: {
        heading: ['Michroma', 'sans-serif'],
        body: ['Space Grotesk', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
        display: ['Michroma', 'sans-serif'],
        tech: ['Space Mono', 'monospace'],
        sans: ['Space Grotesk', 'sans-serif']
      }
    }
  },
  plugins: []
};
