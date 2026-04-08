/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: '#0D1B2A',
        card: '#1A2744',
        input: '#111D35',
        primary: '#D32F2F',
        coral: '#FF6B6B',
        success: '#1B8A5A',
        border: '#2A3F6F',
        textPrimary: '#FFFFFF',
        textSecondary: '#8892A4'
      },
      height: {
        '13': '52px'
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px'
      }
    },
  },
  plugins: [],
}
