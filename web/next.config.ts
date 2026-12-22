import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  agentRules: false, // project rules live in the root CLAUDE.md
  turbopack: { root: import.meta.dirname },
};
export default config;
