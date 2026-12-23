import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Crafty pages are plain HTML in /public. These rewrites run before the app's own
  // routes, so "/" shows the Crafty homepage instead of the old app/page.tsx.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/home.html" },
        { source: "/find", destination: "/find.html" },
        { source: "/profile", destination: "/profile.html" },
        { source: "/request", destination: "/request.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
