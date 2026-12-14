import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "jf-portfolio-2025.s3.us-east-1.amazonaws.com" },
      { protocol: "https", hostname: "dbf43z1u0dmox.cloudfront.net" },
    ],
  },
};

export default nextConfig;
