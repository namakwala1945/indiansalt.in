/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],

  darkMode: false,

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem"
      }
    },

    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
      "6xl": "4rem"
    },

    extend: {
      colors: {
        /** 🌟 BRAND COLORS (Namakwala) */
        primary: "rgb(199 163 101)",        // ⭐ main brand color
        primaryDark: "rgb(170 135 80)",     // hover / active
        primaryLight: "rgb(224 200 150)",   // badges / subtle bg

        secondary: "#1a2e35",               // trust / text
        tertiary: "#99a0a3",

        border: "#e5e7eb",
        background: "#ffffff",

        /** 🎯 Supporting palette */
        accent: "#2563eb",                  // CTA / links
        muted: "#f8f7f4",                   // section background
        dark: "#0f172a"                     // footer / headings
      },

      animation: {
        vote: "vote 1s ease-in-out",
        fade: "fade 0.6s ease-in-out",
        slideUp: "slideUp 0.6s ease-out"
      },

      keyframes: {
        vote: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-30deg)" },
          "75%": { transform: "rotate(30deg)" }
        },
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" }
        }
      }
    }
  },

  plugins: [],

  safelist: [
    "bg-primary",
    "bg-primaryDark",
    "bg-primaryLight",
    "text-primary",
    "text-primaryDark",
    "border-primary"
  ]
};
