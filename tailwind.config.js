/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,html}"],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        raised: "var(--raised)",
        accent: "var(--accent)",
        "accent-hi": "var(--accent-hi)",
        "on-accent": "var(--on-accent)",
        focus: "var(--focus)",
        err: "var(--err)",
        pipe: "var(--pipe)",
        code: "var(--code-bg)",
        "code-fg": "var(--code-fg)",
        "code-header": "var(--code-header)",
        "code-line": "var(--code-line)",
        "code-muted": "var(--code-muted)",
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      borderRadius: {
        pane: "var(--radius)",
      },
      maxWidth: {
        wrap: "1320px",
      },
      transitionTimingFunction: {
        workshop: "var(--ease)",
      },
    },
  },
  plugins: [],
};
