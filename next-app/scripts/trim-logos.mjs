// One-off: writes whitespace-trimmed copies of the client logos to public/img/Customer/trimmed/
// so every logo fills its white tile evenly. Re-run after adding or replacing a logo:
//   npm run trim-logos
// Uses sharp, which is already installed as a dependency of Next.js.
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SRC = fileURLToPath(new URL("../public/img/Customer/", import.meta.url));
const OUT = join(SRC, "trimmed");

await mkdir(OUT, { recursive: true });

for (const file of (await readdir(SRC)).filter((name) => /\.jpe?g$/i.test(name))) {
  const info = await sharp(join(SRC, file))
    .trim({ background: "#ffffff", threshold: 24 })
    .jpeg({ quality: 90 })
    .toFile(join(OUT, file));
  console.log(`${file} -> ${info.width}x${info.height}`);
}
