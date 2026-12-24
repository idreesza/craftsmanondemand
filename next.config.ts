import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Crafty pages are plain HTML in /public. These rewrites run before the app's own
  // routes, so "/" shows the Crafty homepage instead of the old app/page.tsx.
  // Old pages that the Crafty pages replace.
  async redirects() {
    const moved: [string, string][] = [
      ["/services/interior-painting", "/services/painters"],
      ["/services/general-handyman", "/services/handyman"],
      ["/services/deck-fence-repair", "/services/deck-builders"],
      ["/services/light-fixture-installation", "/services/electrician"],
      ["/services/plumbing-repair", "/services/plumber"],
      ["/services/electrical-repair", "/services/electrician"],
      ["/dfw", "/locations/dallas-fort-worth"],
      ["/get-a-quote", "/request"],
      ["/craftsmen/apply", "/join"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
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
