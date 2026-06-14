import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static export for hosting on static providers like Netlify
  output: "export",
  // Static export does not support the default Next.js image optimization service
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
