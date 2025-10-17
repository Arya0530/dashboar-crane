/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sc: { primary: "#5B7CFF" },
      },
      boxShadow: { soft: "0 10px 30px rgba(24,39,75,0.06)" },
    },
  },
  plugins: [],
};
