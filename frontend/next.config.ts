import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/api/gear", destination: "http://localhost:8000/api/gear" },
    ];
  },
};

export default nextConfig;
