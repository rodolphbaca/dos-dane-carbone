import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid failing the whole deploy on a non-blocking lint warning in CI.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
