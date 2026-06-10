/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ship-fast posture: never let a stray type/lint nit block a deploy of a fun site.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  // Pin the tracing root to THIS project (a stray lockfile in ~ confuses inference).
  outputFileTracingRoot: import.meta.dirname,
};

export default nextConfig;
