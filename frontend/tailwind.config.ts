import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A1224",        // page background (deep navy)
        panel: "#101B33",      // raised surfaces
        line: "#1F2E4F",       // borders and rules
        mist: "#E8EEFA",       // primary text
        slate: "#9AA9C6",      // secondary text (AA on ink)
        signal: "#4C8DFF",     // primary blue
        glow: "#33D6EE",       // cyan accent, used sparingly
      },
      fontFamily: {
        display: ['"Sora Variable"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};

export default config;
