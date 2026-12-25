import { renameSync, writeFileSync } from "node:fs";
const raw = await new Response(Bun.stdin.stream()).text();
const match = raw.match(/^## \[(\d+\.\d+\.\d+)\]/m);
if (!match) {
  console.error("missing semver release header");
  process.exit(1);
}
const tmp = `/tmp/rel-${process.pid}.tmp`;
writeFileSync(tmp, `${match[1]}\n`);
renameSync(tmp, "/tmp/rel-latest.txt");