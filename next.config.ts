import type { NextConfig } from "next";
import { APLUS_REDIRECTS } from "./src/lib/aplus-path";

const nextConfig: NextConfig = {
  // Playwright calls the dev server at 127.0.0.1. Next blocks that origin
  // unless it is listed, and the client bundle never hydrates.
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    // Production has been verified. These redirects are permanent (308).
    return APLUS_REDIRECTS.map((rule) => ({
      source: rule.source,
      destination: rule.destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
