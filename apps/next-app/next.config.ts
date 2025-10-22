import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  distDir: 'out', // Custom output directory
};

export default nextConfig;
