import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // sources live in /public as WebP; browsers that support it get AVIF
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
