import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the site has no server features, so it is served as plain files.
  output: "export",
};

export default nextConfig;
