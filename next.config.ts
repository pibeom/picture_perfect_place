import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  images: {
    unoptimized: true,
  },
  compiler: {
    styledComponents: true,
  },
  async rewrites() {
    return [
      {
        source: "/getImage.cfm",
        destination: "http://211.110.44.101:8501/getImage.cfm",
      },
      {
        source: "/images/:path*",
        destination: "http://211.110.44.101:8501/images/:path*",
      },
      {
        source: "/upload.cfm",
        destination: "http://211.110.44.101:8501/upload.cfm",
      },
    ];
  },
};

export default nextConfig;
