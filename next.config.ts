import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /approach was folded into the Services page when the site went to three pages.
      { source: "/approach", destination: "/services#approach", permanent: true },
    ];
  },
};

export default nextConfig;
