import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloud Run uses the minimal standalone server. Vercel injects its own
  // Next.js adapter and must manage the deployment output itself.
  output: process.env.VERCEL ? undefined : "standalone",
  poweredByHeader: false,
};

export default nextConfig;
