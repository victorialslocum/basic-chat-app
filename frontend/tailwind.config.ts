import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          hover: "var(--primary-hover)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
          hover: "var(--secondary-hover)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
          hover: "var(--accent-hover)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        border: "var(--border)",
        card: "var(--card)",
        success: {
          DEFAULT: "var(--success)",
          foreground: "var(--success-foreground)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          foreground: "var(--warning-foreground)",
        },
        error: {
          DEFAULT: "var(--error)",
          foreground: "var(--error-foreground)",
        },
        "message-user": "var(--message-user)",
        "message-assistant": "var(--message-assistant)",
        "message-text": "var(--message-text)",
        "chat-bg": "var(--chat-bg)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          "primary": "var(--primary)",
          "secondary": "var(--secondary)",
          "accent": "var(--accent)",
          "neutral": "var(--muted)",
          "base-100": "var(--background)",
          "base-200": "var(--card)",
          "base-300": "var(--border)",
          "base-content": "var(--foreground)",
        },
        dark: {
          "primary": "var(--primary)",
          "secondary": "var(--secondary)",
          "accent": "var(--accent)",
          "neutral": "var(--muted)",
          "base-100": "var(--background)",
          "base-200": "var(--card)",
          "base-300": "var(--border)",
          "base-content": "var(--foreground)",
        },
      },
    ],
  },
};

export default config;
