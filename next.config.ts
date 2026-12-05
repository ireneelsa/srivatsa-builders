import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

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
