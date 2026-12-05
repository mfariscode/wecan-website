// Copies the site's existing /public/images into R2 under images/... so the shared DB is self-contained.
// Usage: node scripts/upload-images.mjs --local|--remote
import { readdirSync, statSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const mode = process.argv[2] ?? "--local";
const root = fileURLToPath(new URL("../../public/images", import.meta.url));
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const types = { jpg: "image/jpeg", png: "image/png" };
const byType = {};
for (const f of walk(root)) {
  const ext = f.split(".").pop();
  if (!types[ext]) continue;
  (byType[ext] ??= []).push({ key: "images/" + relative(root, f), file: f });
}
const tmp = mkdtempSync(join(tmpdir(), "r2-"));
for (const [ext, list] of Object.entries(byType)) {
  const manifest = join(tmp, ext + ".json");
  writeFileSync(manifest, JSON.stringify(list));
  console.log(`uploading ${list.length} .${ext}`);
  execFileSync("npx", ["wrangler", "r2", "bulk", "put", "wecan-media", "-f", manifest, "--ct", types[ext], "--cc", "public, max-age=31536000, immutable", mode], { stdio: "inherit" });
}
