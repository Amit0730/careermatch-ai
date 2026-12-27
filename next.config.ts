import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pdf-parse loads its worker from its own folder, so it must not be bundled.
  serverExternalPackages: ["pdf-parse"],
};

export default nextConfig;
