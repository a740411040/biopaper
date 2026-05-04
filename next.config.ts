import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Disable the webpack build worker to avoid local Windows builds hanging
    // silently after startup. Vercel can still build this project normally.
    webpackBuildWorker: false
  }
};

export default nextConfig;
