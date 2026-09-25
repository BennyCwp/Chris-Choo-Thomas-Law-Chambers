import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, text } from "./helpers.mjs";

const html = () => markup(page("/contact"));

test("contact information with icons and working links", () => {
  const t = text(page("/contact"));
  for (const phrase of ["Contact information", "Phone", "+6 03-9540 3636", "Email", "cctlclaw@gmail.com", "Where to find us",
    "No. 41, Ground Floor & No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100, Wilayah Persekutuan Kuala Lumpur"]) {
    assert.ok(t.includes(phrase), phrase);
  }
  const main = html().match(/<main\b[\s\S]*?<\/main>/)[0];
  assert.ok(main.includes('href="tel:+60395403636"'));
  assert.ok(main.includes('href="mailto:cctlclaw@gmail.com"'));
  assert.match(main, /<a\b[^>]*href="https:\/\/www\.google\.com\/maps\/place\/Chris\+Choo[^"]*"[^>]*target="_blank"/);
  assert.ok(main.includes("reveal-draw"), "icons draw in");
});

test("social links and the careers card", () => {
  const main = html().match(/<main\b[\s\S]*?<\/main>/)[0];
  for (const label of ["Facebook", "LinkedIn", "Instagram"]) assert.ok(main.includes(`aria-label="${label}"`), label);
  assert.ok(text(page("/contact")).includes("Join our team"));
  assert.ok(text(page("/contact")).includes("If you are interested in joining our team, view our current hiring details and opportunities."));
  assert.match(main, /<a\b[^>]*href="\/hiring\/?"[^>]*>View careers<\/a>/);
});
