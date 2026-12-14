import type { NextConfig } from "next";
import { withWorkflow } from "workflow/next";

const profileImageRemotePatterns = (() => {
  const configuredUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!configuredUrl) return [];

  try {
    const url = new URL(configuredUrl);
    if (url.protocol !== "http:" && url.protocol !== "https:") return [];

    return ["profile-images", "site-images"].map((bucket) => ({
      protocol: url.protocol.slice(0, -1) as "http" | "https",
      hostname: url.hostname,
      port: url.port,
      pathname: `/storage/v1/object/public/${bucket}/**`,
    }));
  } catch {
    return [];
  }
})();

const nextConfig: NextConfig = {
  async headers() {
    if (process.env.VERCEL_ENV !== "preview") return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/become-a-practitioner",
        destination: "/membership",
        permanent: true,
      },
      {
        source: "/become-a-practitioner/express-interest",
        destination: "/membership/apply",
        permanent: true,
      },
      { source: "/leadership-programmes", destination: "/programmes#leadership", permanent: true },
      { source: "/retreat-organisers", destination: "/programmes#retreat-organisers", permanent: true },
      { source: "/selected-work", destination: "/programmes#selected-experience", permanent: true },
      { source: "/selected-work/:slug", destination: "/programmes#selected-experience", permanent: true },
      { source: "/enquire", destination: "/programmes#enquire", permanent: true },
    ];
  },
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  images: {
    remotePatterns: profileImageRemotePatterns,
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default withWorkflow(nextConfig);
