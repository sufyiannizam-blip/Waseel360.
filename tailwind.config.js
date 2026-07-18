/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Waseel 360 brand palette — "connection" indigo-to-teal system
        ink: "#0F172A",        // near-black text
        surface: "#F7F9FC",    // soft off-white background
        card: "#FFFFFF",
        primary: {
          DEFAULT: "#4338CA",  // indigo — trust, structure
          light: "#6366F1",
          dark: "#312E81",
        },
        accent: {
          DEFAULT: "#0EA5A4",  // teal — motion, connectivity
          light: "#5EEAD4",
          dark: "#0F766E",
        },
        muted: "#64748B",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-roboto)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(67, 56, 202, 0.25)",
        card: "0 4px 20px rgba(15, 23, 42, 0.06)",
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(circle at 20% 20%, rgba(94,234,212,0.25), transparent 40%), radial-gradient(circle at 80% 0%, rgba(99,102,241,0.25), transparent 45%), linear-gradient(180deg, #F7F9FC 0%, #EEF2FF 100%)",
        "brand-gradient": "linear-gradient(135deg, #4338CA 0%, #0EA5A4 100%)",
      },
    },
  },
  plugins: [],
};
