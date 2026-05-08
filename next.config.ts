import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ts1.tc.mm.bing.net",
      },
      {
        protocol: "https",
        hostname: "qimg4.youxiake.com",
      },
    ],
  },
};

export default nextConfig;
