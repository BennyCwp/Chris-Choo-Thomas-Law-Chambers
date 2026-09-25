import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { css, markup, page, ROOT, ROUTES } from "./helpers.mjs";

test("superseded components are deleted", () => {
  assert.ok(!existsSync(join(ROOT, "components/GoldText.tsx")));
  assert.ok(!existsSync(join(ROOT, "components/ServiceCard.tsx")));
});

test("legacy CSS and tokens are gone", () => {
  const source = readFileSync(join(ROOT, "app/globals.css"), "utf8");
  for (const legacy of ["LEGACY", ".gold-gradient", ".reveal-base", "--gold-light", "--surface", "--font-brand", ".service-card-frame"]) {
    assert.ok(!source.includes(legacy), `still in globals.css: ${legacy}`);
  }
  assert.ok(!css().includes("gold-gradient"));
});

test("no page uses legacy classes", () => {
  for (const route of ROUTES) {
    const html = markup(page(route));
    for (const legacy of ["gold-gradient", "text-gold-light", "bg-surface", "font-brand"]) {
      assert.ok(!html.includes(legacy), `${route} still uses ${legacy}`);
    }
  }
});
