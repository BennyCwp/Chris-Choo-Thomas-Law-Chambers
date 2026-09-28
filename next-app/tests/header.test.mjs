import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, ROUTES } from "./helpers.mjs";

const header = (route) => {
  const found = markup(page(route)).match(/<header\b[\s\S]*?<\/header>/);
  assert.ok(found, `no <header> on ${route}`);
  return found[0];
};

test("every page shows the English and Chinese firm name in the header", () => {
  for (const route of ROUTES) {
    const html = header(route);
    assert.ok(html.includes("Chris Choo &amp; Thomas"), route);
    assert.ok(html.includes("Law Chambers"), route);
    assert.ok(html.includes("Advocates &amp; Solicitors"), route);
    assert.match(html, /lang="zh-Hans"[^>]*>朱与林律师事务所</, route);
  }
});

test("phone header: larger name, Chinese on its own line, designation hidden below lg", () => {
  const html = header("/");
  assert.match(html, /class="block brand-header"/, "header brand variant marker");
  assert.match(html, /text-\[19\.5px\]/, "English name is 19.5px on phones");
  assert.match(html, /<span class="max-lg:hidden">Advocates &amp; Solicitors<\/span>/, "designation hidden on phones only");
  assert.match(html, /class="[^"]*h-\[76px\][^"]*lg:h-\[74px\]/, "phone header is 76px tall");
});

test("desktop nav has the approved labels", () => {
  const html = header("/");
  for (const label of ["Our Services", "Our Team", "Our Panelship", "News &amp; Events", "Contact Us"]) {
    assert.ok(html.includes(`>${label}<`), `missing nav label ${label}`);
  }
  assert.ok(!html.includes(">News &amp; Event<"), "old singular label still present");
  assert.ok(!html.includes("team-bonding"), "hidden page must not be linked");
});

test("the current page is marked in the nav", () => {
  assert.match(header("/our-team"), /<a\b[^>]*aria-current="page"[^>]*>Our Team<\/a>/);
  assert.match(header("/contact"), /<a\b[^>]*aria-current="page"[^>]*>Contact Us<\/a>/);
  assert.ok(!header("/").includes('aria-current="page"'), "home has no active nav item");
});

test("mobile menu toggle is accessible and starts closed", () => {
  const html = header("/");
  assert.match(html, /<button[^>]*class="menu-toggle[^"]*"[^>]*aria-expanded="false"[^>]*aria-controls="mobile-menu"/);
  assert.match(html, /aria-label="Open menu"/);
});
