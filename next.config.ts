import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "agrumea-site.cdn.prismic.io" },
      { protocol: "https", hostname: "images.prismic.io" },
      { protocol: "https", hostname: "www.agrumeafarm.it" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/en",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
