/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        gradient: {
          "0%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
          "100%": { "background-position": "0% 50%" }
        }
      },
      animation: {
        gradient: "gradient 6s ease infinite"
      },
      backgroundSize: {
        "200%": "200% 200%"
      }
    },
  },
  plugins: [],
  safelist: [
    'bg-emerald-500','bg-yellow-500','bg-red-500',
    'text-emerald-400','text-yellow-400','text-red-400',
    'border-emerald-500','border-yellow-500','border-red-500',
    'shadow-emerald-500/50','shadow-yellow-500/50','shadow-red-500/50',
  ]
}
