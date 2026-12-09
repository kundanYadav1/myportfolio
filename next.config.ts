import type { NextConfig } from "next";

const cc = (value: string) => [{ key: "Cache-Control", value }];

const nextConfig: NextConfig = {
  output: 'standalone',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      // HTML pages: edge-cache 5 min, serve stale while refreshing.
      {
        source: "/((?!_next/|sitemap\\.xml|robots\\.txt|.*\\.[a-zA-Z0-9]+$).*)",
        headers: cc("public, max-age=0, s-maxage=300, stale-while-revalidate=86400"),
      },
      { source: "/_next/static/:path*", headers: cc("public, max-age=31536000, immutable") },
      // Files from public/ (images, resume PDF, svg).
      {
        source: "/:file(.+\\.(?:png|jpg|jpeg|webp|avif|svg|ico|pdf|woff2))",
        headers: cc("public, max-age=86400, stale-while-revalidate=604800"),
      },
    ];
  },
};

export default nextConfig;
