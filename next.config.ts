import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGithubPages ? "/theismademosite" : undefined,
  assetPrefix: isGithubPages ? "/theismademosite/" : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? "/theismademosite" : "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
