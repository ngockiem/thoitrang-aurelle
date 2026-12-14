import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : "standalone",
  ...(isGithubPages ? { trailingSlash: true } : {}),
  allowedDevOrigins: ["*.asia-northeast1.run.app", "*.run.app", "localhost", "127.0.0.1"],
  images: {
    ...(isGithubPages
      ? {
          loader: "custom",
          loaderFile: "./lib/ghPagesImageLoader.ts",
        }
      : {}),
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.google.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
