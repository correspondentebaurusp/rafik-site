import type { NextConfig } from "next";

const productionCsp =
  "default-src 'self'; img-src 'self' data: https:; script-src 'self' https:; style-src 'self' 'unsafe-inline' https:; connect-src 'self' https:; font-src 'self' https: data:; frame-ancestors 'none'";

const nextConfig: NextConfig = {
  /* config options here */
  async headers() {
    const base: { key: string; value: string }[] = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];
    const headers =
      process.env.NODE_ENV === "production"
        ? [...base, { key: "Content-Security-Policy", value: productionCsp }]
        : base;
    return [{ source: "/(.*)", headers }];
  },
};

export default nextConfig;
