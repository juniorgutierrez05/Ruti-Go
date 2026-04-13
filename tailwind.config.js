/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#359EFF",
        "accent-red": "#FF3B30",
        "accent-yellow": "#FAC638",
        "atlantico-blue": "#003893",
        "bg-light": "#F5F7F8",
        "bg-dark": "#0F1923",
        "natural-green": "#2D6A4F",
        "gastro-yellow": "#FFB800",
        "admin-primary": "#3D9CF5",
        "admin-dark": "#101922",
      },
      fontFamily: {
        display: ["SpaceGrotesk_400Regular"],
        "display-light": ["SpaceGrotesk_300Light"],
        "display-medium": ["SpaceGrotesk_500Medium"],
        "display-semibold": ["SpaceGrotesk_600SemiBold"],
        "display-bold": ["SpaceGrotesk_700Bold"],
      },
      borderRadius: {
        DEFAULT: "16px",
        lg: "32px",
        xl: "48px",
      },
    },
  },
  plugins: [],
};
