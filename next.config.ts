import type { NextConfig } from "next";

const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
});

module.exports = withPWA({
  reactStrictMode: true,
  turbopack: {}, // مهم برای Next.js 16+
});

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
