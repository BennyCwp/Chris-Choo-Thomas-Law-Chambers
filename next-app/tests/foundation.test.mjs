import { test } from "node:test";
import assert from "node:assert/strict";
import { css, page } from "./helpers.mjs";

test("design tokens are defined", () => {
  const styles = css();
  for (const token of ["--ink:", "--charcoal:", "--line:", "--gold:", "--gold-hi:", "--heading:", "--body:", "--muted:", "--faint:"]) {
    assert.ok(styles.includes(token), `missing token ${token}`);
  }
});

test("brand fonts are self-hosted via next/font", () => {
  const styles = css();
  assert.ok(styles.includes("--font-cormorant"), "Cormorant Garamond variable missing");
  assert.ok(styles.includes("--font-noto-serif-sc"), "Noto Serif SC variable missing");
  assert.ok(styles.includes("--font-inter"), "Inter variable missing");
  assert.ok(!styles.includes("--font-playfair"), "Playfair Display should be removed");
});

test("lining numerals and reduced motion are handled globally", () => {
  const styles = css();
  assert.match(styles, /font-variant-numeric:\s*lining-nums/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test("root layout renders in English", () => {
  assert.match(page("/"), /<html[^>]*lang="en"/);
});
