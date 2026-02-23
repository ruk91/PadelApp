/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "primary": "#007AFF",
        "primary-dark": "#2563eb",
        "primary-bright": "#60a5fa",
        "background-light": "#f5f8f9",
        "background-dark": "#050a0f",
      },
      fontFamily: {
        "display": ["Lexend"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "1rem",
        "2xl": "1.25rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}

