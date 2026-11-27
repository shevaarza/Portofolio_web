/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Thumbnails are normally served from /public. Add hosts here only if you
    // reference external image URLs from Django Admin.
    remotePatterns: [],
  },
};

export default nextConfig;
