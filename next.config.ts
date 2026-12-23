import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const backendBase = (
  process.env.NEXT_PUBLIC_WAGTAIL_API_URL || "http://localhost:8000/api/v2/"
).replace(/\/api\/v2\/?$/, "");

/* set only by scripts/pages.mjs: a copy of the site without a server, in a folder named after the repository */
const pagesBase = process.env.NEXT_PUBLIC_BASE;

const pagesConfig: NextConfig = {
  output: "export",
  basePath: pagesBase,
  trailingSlash: true,
  images: { unoptimized: true },
};

const siteConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      {
        source: "/media/:path*",
        destination: `${backendBase}/media/:path*`,
      },
    ];
  },
};

export default withNextIntl(pagesBase ? pagesConfig : siteConfig);
