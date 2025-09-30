/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // ← Cambiar a 'class'
  theme: {
    extend: {
      colors: {
        deepseek: {
          dark: '#0f172a',
          darker: '#0a0f1c',
          light: '#1e293b',
          accent: '#3b82f6',
          text: '#f1f5f9'
        },
        // Colores para tema claro
        light: {
          primary: '#ffffff',
          secondary: '#f8fafc',
          accent: '#3b82f6',
          text: '#1e293b',
          border: '#e2e8f0'
        }
      }
    },
  },
  plugins: [],
}