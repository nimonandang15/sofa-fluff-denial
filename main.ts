import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const png = readFileSync(join(here, "entry.png"));
const magic = [137, 80, 78, 71, 13, 10, 26, 10];
if (png.length > 1048576) throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB limit`);
if (!magic.every((byte, index) => png[index] === byte)) throw new Error("entry.png is not a PNG file");
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, png);
console.log(`wrote ${outPath}: ${width}x${height} PNG, ${png.length} bytes, sha256 ${createHash("sha256").update(png).digest("hex")}`);
