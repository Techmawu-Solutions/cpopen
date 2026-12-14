import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  // The partner page's address before the platform was renamed (December 2026).
  redirects: async () => [{ source: "/partners/classproject", destination: "/partners/katon360-classroom", permanent: true }],
};

export default nextConfig;
