import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow dev requests from localhost and your local network IP to avoid cross-origin dev warnings
  allowedDevOrigins: [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://192.168.1.9:3000"
  ]
};

export default nextConfig;
