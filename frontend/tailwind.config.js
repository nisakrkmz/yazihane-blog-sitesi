/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // "class" ile dark mode kontrolü
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem'
      }
    },
    extend: {
      borderRadius: {
        lg: '0.5rem', // 8px
        md: '0.375rem', // 6px
        sm: '0.25rem' // 4px
      },
      colors: {
        primary: '#f97316',       // turuncu (brand)
        secondary: '#3b82f6',     // mavi (ikincil)
        background: '#ffffff',    // açık tema arkaplan
        foreground: '#111827',    // açık tema yazı
        card: '#f3f4f6',
        muted: '#6b7280',
        accent: '#22c55e',
        destructive: '#ef4444'
      }
    }
  },
  plugins: [
    require('tailwindcss-animate')
  ]
}
