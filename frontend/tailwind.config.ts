import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lav: "#EFF3FF",     // palette 1: page background
        powder: "#C6DBEF",  // palette 2: borders, soft fills
        sky: "#9ECAE1",     // palette 3: tags, secondary fills
        steel: "#6BAED6",   // palette 4: accents, illustration
        deep: "#08519C",    // derived (same blue family): buttons, links
        navy: "#0B2A4A",    // derived: main text and dark surfaces
        muted: "#3D5F80",   // derived: secondary text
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
