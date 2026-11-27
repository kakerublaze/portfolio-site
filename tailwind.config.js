const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{jsx,js}",
    "./components/**/*.{jsx,js}",
    "./app/**/*.{jsx,js}",
    "./src/**/*.{jsx,js}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem" },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        cera: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        "tx-accent": "hsl(var(--accent-text))",
        signal: "hsl(var(--signal) / <alpha-value>)",
        lilac: "hsl(var(--lilac) / <alpha-value>)",
        pink: "hsl(var(--pink) / <alpha-value>)",
        main: "hsl(var(--signal))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        base: "0.75rem",
      },
      boxShadow: {
        dark: "4px 4px 0px 0px rgba(0,0,0,1)",
        light: "4px 4px 0px 0px rgba(255, 255, 255, 1)",
      },
      translate: {
        boxShadowX: "4px",
        boxShadowY: "4px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
