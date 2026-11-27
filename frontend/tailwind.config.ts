import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Palet baru
        lav: "#EFF3FF",     // latar halaman
        powder: "#C6DBEF",  // border, fill lembut
        sky: "#9ECAE1",     // tag, fill sekunder
        steel: "#6BAED6",   // aksen, ilustrasi
        deep: "#08519C",    // tombol, link
        navy: "#0B2A4A",    // teks utama, footer
        muted: "#3D5F80",   // teks sekunder

        // Alias sementara untuk nama lama, supaya file yang kamu edit
        // sendiri (mis. halaman About dengan profile.jpg) tidak error.
        // Hapus setelah semua file memakai nama baru.
        ink: "#EFF3FF",
        panel: "#FFFFFF",
        line: "#C6DBEF",
        mist: "#0B2A4A",
        slate: "#3D5F80",
        signal: "#08519C",
        glow: "#08519C",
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