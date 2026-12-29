// Runs before `next build`: copies every job picture listed in src/lib/job-pictures.json
// into public/img/jobs, so pages load them from craftsmanondemand.com.
// The originals are in the account that generated them; keep them there until the files are committed.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("..", import.meta.url);
const jobs = JSON.parse(await readFile(new URL("src/lib/job-pictures.json", root), "utf8"));
const out = new URL("public/img/jobs/", root);
await mkdir(out, { recursive: true });

async function download(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt === 4) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, attempt * 1500));
    }
  }
}

async function save(job) {
  let image = sharp(await download(job.source));
  if (job.cropTop) {
    const { width, height } = await image.metadata();
    const top = Math.round(height * job.cropTop);
    image = sharp(await image.extract({ left: 0, top, width, height: height - top }).toBuffer());
  }
  const full = await image.clone().webp({ quality: 80 }).toBuffer();
  const small = await image.clone().resize({ width: 480, height: 360, fit: "cover" }).webp({ quality: 76 }).toBuffer();
  await writeFile(new URL(`${job.id}.webp`, out), full);
  await writeFile(new URL(`${job.id}-480.webp`, out), small);
}

const queue = [...jobs];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) await save(job);
  }),
);
console.log(`Saved ${jobs.length} job pictures to public/img/jobs`);
