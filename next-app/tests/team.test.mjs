import { test } from "node:test";
import assert from "node:assert/strict";
import { count, markup, page, text } from "./helpers.mjs";

test("all five members with roles and full bios", () => {
  const t = text(page("/our-team"));
  for (const phrase of [
    "Choo Wai Hou, Chris",
    "Founder and Managing Partner",
    "he aspires to become one of Malaysia's leading lawyers.",
    "AMLA violations, among others.",
    "demonstrating a readiness to litigate when necessary.",
    "Teo Ying Rou",
    "Senior Associate",
    "Multimedia University (MMU)",
    "aiming to ensure a seamless transaction for her client.",
    "Ashley Ang",
    "Legal Associate",
    "a complex litigation matter involving 266 plaintiffs",
    "reflects her strong potential as a rising legal professional.",
    "Cecelia Tan",
    "including proceedings involving matters before the Court of Appeal.",
    "mark her out as a promising and rising legal professional.",
    "Priscilla Tin",
    "Administrative Manager",
    "so the legal team can focus on client matters.",
  ]) {
    assert.ok(t.includes(phrase), `missing: ${phrase}`);
  }
});

test("members appear in seniority order, admin last", () => {
  const t = text(page("/our-team"));
  const order = ["Choo Wai Hou, Chris", "Teo Ying Rou", "Ashley Ang", "Cecelia Tan", "Priscilla Tin"].map((name) => t.indexOf(name));
  assert.deepEqual([...order].sort((a, b) => a - b), order);
});

test("colour portraits in gold frames", () => {
  const html = markup(page("/our-team"));
  assert.equal(count(html, /class="gold-frame/), 5);
  for (const src of ["/img/Chris.jpeg", "/img/YingRou.jpeg", "/img/Ashley.jpeg", "/img/Cecelia.jpeg", "/img/Admin.jpeg"]) {
    assert.ok(html.includes(`src="${src}"`), src);
  }
  assert.ok(!html.includes("grayscale"), "photos must stay in colour");
});
