import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second server (e.g. automated checks) use its own folder without touching `.next`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "kuulclub.com" },
      { protocol: "https", hostname: "lh5.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
