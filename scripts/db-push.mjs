// Updates the database tables before a build. Previews share the live database,
// so a preview build leaves it alone: only other builds change the tables.
import { execSync } from "node:child_process";

if (process.env.VERCEL_ENV === "preview") {
  console.log("Preview build: the database is left as it is.");
} else {
  execSync("prisma db push --skip-generate", { stdio: "inherit" });
}
