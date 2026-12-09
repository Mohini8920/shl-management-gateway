import type { NextConfig } from "next";

function getApplicationOrigin(name: "CRM_APP_ORIGIN" | "HRM_APP_ORIGIN") {
  const configuredOrigin = process.env[name]?.trim();
  if (!configuredOrigin) return null;

  const url = new URL(configuredOrigin);
  const isLocalHttp =
    process.env.NODE_ENV !== "production" &&
    url.protocol === "http:" &&
    ["localhost", "127.0.0.1"].includes(url.hostname);

  if (
    (url.protocol !== "https:" && !isLocalHttp) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(`${name} must be an HTTPS origin without a path or credentials.`);
  }

  return url.origin;
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    const crmOrigin = getApplicationOrigin("CRM_APP_ORIGIN");
    const hrmOrigin = getApplicationOrigin("HRM_APP_ORIGIN");

    return [
      ...(crmOrigin
        ? [{ source: "/crm/:path*", destination: `${crmOrigin}/crm/:path*` }]
        : []),
      ...(hrmOrigin
        ? [{ source: "/hrm/:path*", destination: `${hrmOrigin}/hrm/:path*` }]
        : []),
    ];
  },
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
