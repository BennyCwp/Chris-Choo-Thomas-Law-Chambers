import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, ROUTES } from "./helpers.mjs";

const footer = (route) => {
  const found = markup(page(route)).match(/<footer\b[\s\S]*?<\/footer>/);
  assert.ok(found, `no <footer> on ${route}`);
  return found[0];
};

test("footer carries brand, address and contact details on every page", () => {
  for (const route of ROUTES) {
    const html = footer(route);
    assert.match(html, /lang="zh-Hans"[^>]*>朱与林律师事务所</, route);
    assert.ok(html.includes("No. 41, Ground Floor &amp; No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100 Kuala Lumpur"), route);
    assert.ok(html.includes('href="tel:+60395403636"'), route);
    assert.ok(html.includes('href="mailto:cctlclaw@gmail.com"'), route);
  }
});

test("footer links to socials, firm pages, careers and disclaimers", () => {
  const html = footer("/");
  assert.ok(html.includes("facebook.com/people/Chris-Choo-Thomas-Law-Chambers/61557807699134/"));
  assert.ok(html.includes("linkedin.com/in/chris-choo-and-thomas-law-chambers-2383a4302/"));
  assert.ok(html.includes("instagram.com/chrischoothomaslawchambers/"));
  assert.match(html, /<a\b[^>]*href="\/hiring\/?"[^>]*>Careers<\/a>/);
  assert.match(html, /<a\b[^>]*href="\/disclaimers\/?"[^>]*>Disclaimers<\/a>/);
  assert.match(html, /<a\b[^>]*href="\/news-events\/?"[^>]*>News &amp; Events<\/a>/);
});

test("copyright is 2026 and the personal credit is gone", () => {
  const html = footer("/");
  assert.ok(html.includes("© 2026 Chris Choo &amp; Thomas Law Chambers"));
  assert.ok(!html.includes("Benny Choo"));
});
