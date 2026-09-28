import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { ROOT } from "./helpers.mjs";

const NAMES = ["Customer", "Customer2", "Customer3", "Customer4", "Customer5", "Customer7", "Customer8", "Customer9",
  "Customer10", "Customer11", "Customer14", "Customer15", "Customer6", "Customer17", "Customer18", "Customer16", "Customer12"];

test("every client logo has a trimmed copy no larger than the original", async () => {
  let shrunk = 0;
  for (const name of NAMES) {
    const original = join(ROOT, "public/img/Customer", `${name}.jpeg`);
    const trimmed = join(ROOT, "public/img/Customer/trimmed", `${name}.jpeg`);
    assert.ok(existsSync(trimmed), `missing trimmed/${name}.jpeg`);
    const a = await sharp(original).metadata();
    const b = await sharp(trimmed).metadata();
    assert.ok(b.width <= a.width && b.height <= a.height, `${name} grew`);
    if (b.width * b.height < a.width * a.height) shrunk += 1;
  }
  assert.ok(shrunk >= 10, `only ${shrunk} logos were trimmed`);
});

test("lib/clients.ts lists the trimmed logos in the original order", () => {
  const source = readFileSync(join(ROOT, "lib/clients.ts"), "utf8");
  const listed = [...source.matchAll(/"(Customer\d*)"/g)].map((m) => m[1]);
  assert.deepEqual(listed, NAMES);
  assert.ok(source.includes("/img/Customer/trimmed/"));
});
