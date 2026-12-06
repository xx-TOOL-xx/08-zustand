import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /notes has no page of its own, so it opens the unfiltered list.
  async redirects() {
    return [
      {
        source: "/notes",
        destination: "/notes/filter/all",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
