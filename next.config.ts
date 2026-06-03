import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dvago-assets.s3.ap-southeast-1.amazonaws.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "apidb.dvago.pk",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.dvago.pk",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;