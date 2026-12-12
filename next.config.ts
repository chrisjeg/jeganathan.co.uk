import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stops `next dev` from writing its own AGENTS.md into the repo
  agentRules: false,
};

export default nextConfig;
