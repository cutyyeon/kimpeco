import type { NextConfig } from "next";

// BASE_PATH is set only when building for GitHub Pages (project site under /kimpeco).
const basePath = process.env.BASE_PATH || undefined;

const nextConfig: NextConfig = {
  // Static export: the site has no server features, so it is served as plain files.
  output: "export",
  basePath,
};

export default nextConfig;
