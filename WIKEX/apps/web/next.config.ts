import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@wikex/ui", "@wikex/types", "@wikex/utils"]
};

export default nextConfig;
