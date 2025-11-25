import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "appifylab-backend-nest-production.up.railway.app",
        // port is not needed for HTTPS
        pathname: "/uploads/**", // your image path on the backend
      },
    ],
  },
};

export default nextConfig;
