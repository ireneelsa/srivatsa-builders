import type { NextConfig } from "next";

/**
 * GitHub Pages serves the site at ireneelsa.github.io/srivatsa-builders, so
 * only that build gets the sub-path. GITHUB_PAGES is set on the build step in
 * .github/workflows/deploy.yml and nowhere else: dev, a plain local build, or
 * a deploy that serves from the root (Vercel, a real domain) stay at "/".
 * NODE_ENV would be wrong here, since every production build has it.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/srivatsa-builders" : "";

const nextConfig: NextConfig = {
  /**
   * Static export: there is no image optimisation server on Pages, hence
   * unoptimized. cacheComponents and partialPrefetching were removed: neither
   * is supported with output: "export".
   */
  output: "export",
  images: { unoptimized: true },
  basePath,
  // next/image does not prepend basePath to src; asset() in src/lib/asset.ts does.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },

  /**
   * Next 16 blocks cross-origin requests to dev resources (/_next/hmr and
   * friends) unless the origin is listed here. Open the site on anything
   * other than plain `localhost` — 127.0.0.1, a LAN IP for testing on your
   * phone — and the client bundle is blocked. The page still renders from
   * the server, but React never hydrates, so every Motion element stays at
   * the server-rendered opacity: 0.001 and the page looks blank.
   * Dev only; has no effect on a production build.
   */
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "*.local",
    "192.168.0.0/16",
    "10.0.0.0/8",
  ],

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
