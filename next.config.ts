import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent Next.js from guessing an incorrect monorepo root when multiple lockfiles exist.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
