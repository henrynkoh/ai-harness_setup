import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Keep root detection stable in a parent folder containing multiple lockfiles.
    root: process.cwd(),
  },
};

export default nextConfig;
