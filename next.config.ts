import type { NextConfig } from "next";
import { tradePages } from "./src/lib/seo/trades";
import { cities } from "./src/lib/seo/cities";

// Trade pictures are stored once, named <trade>-in-dallas-fort-worth-tx[-480].webp.
const DFW_FILE = "-in-dallas-fort-worth-tx";
const OTHER_PLACES = ["austin-tx", "houston-tx", ...cities.map((c) => c.slug)];
const places = [...new Set(OTHER_PLACES)].join("|");

const nextConfig: NextConfig = {
  // Crafty pages are plain HTML in /public. These rewrites run before the app's own
  // routes, so "/" shows the Crafty homepage instead of the old app/page.tsx.
  // Old pages that the Crafty pages replace.
  async redirects() {
    const moved: [string, string][] = [
      ["/services/bartenders", "/services"],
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
    // Picture addresses from before the files were renamed.
    for (const { slug } of tradePages)
      for (const size of ["", "-480"])
        moved.push([`/img/trades/${slug}${size}.webp`, `/img/trades/${slug}${DFW_FILE}${size}.webp`]);
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/home.html" },
        { source: "/find", destination: "/find.html" },
        { source: "/profile", destination: "/profile.html" },
        { source: "/request", destination: "/request.html" },
        { source: "/flyer", destination: "/flyer.html" },
      ],
      // City pages name each picture for their own city; these serve the one stored file.
      afterFiles: ["-480", ""].map((size) => ({
        source: `/img/trades/:trade([a-z-]+)-in-:place(${places})${size}.webp`,
        destination: `/img/trades/:trade${DFW_FILE}${size}.webp`,
      })),
      fallback: [],
    };
  },
};

export default nextConfig;
