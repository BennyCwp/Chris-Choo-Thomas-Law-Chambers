import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, text } from "./helpers.mjs";

const html = () => markup(page("/contact"));
const main = () => html().match(/<main\b[\s\S]*?<\/main>/)[0];

test("contact information with icons and working links", () => {
  const t = text(page("/contact"));
  for (const phrase of ["Contact information", "Phone", "+6 03-9540 3636", "Email", "cctlclaw@gmail.com"]) {
    assert.ok(t.includes(phrase), phrase);
  }
  assert.ok(main().includes('href="tel:+60395403636"'));
  assert.ok(main().includes('href="mailto:cctlclaw@gmail.com"'));
  assert.ok(main().includes("reveal-draw"), "icons draw in");
});

test("where to find us: address, office hours, navigation buttons and map", () => {
  const t = text(page("/contact"));
  for (const phrase of ["Where to find us", "Visit our office", "Address",
    "No. 41, Ground Floor & No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100, Wilayah Persekutuan Kuala Lumpur",
    "Office hours", "Monday – Friday", "9:00am – 6:00pm", "Saturday & Sunday", "Closed", "Google Maps", "Waze"]) {
    assert.ok(t.includes(phrase), phrase);
  }
  const m = main();
  assert.match(m, /<a\b[^>]*href="https:\/\/www\.google\.com\/maps\/place\/Chris\+Choo[^"]*"[^>]*target="_blank"/);
  // Waze: search by firm name, anchored at the office pin, so the app shows the firm as destination.
  assert.match(m, /<a\b[^>]*href="https:\/\/www\.waze\.com\/ul\?q=Chris%20Choo%20%26%20Thomas%20Law%20Chambers&amp;ll=3\.0893013%2C101\.7428693&amp;navigate=yes"[^>]*target="_blank"/);
  assert.match(m, /<iframe\b[^>]*src="https:\/\/www\.google\.com\/maps\/embed\?pb=[^"]+"/);
  assert.match(m, /<iframe\b[^>]*title="Map: Chris Choo &amp; Thomas Law Chambers"/);
  assert.match(m, /<iframe\b[^>]*loading="lazy"/);
});

test("social links and the careers card", () => {
  const m = main();
  for (const label of ["Facebook", "LinkedIn", "Instagram"]) assert.ok(m.includes(`aria-label="${label}"`), label);
  assert.ok(text(page("/contact")).includes("Join our team"));
  assert.ok(text(page("/contact")).includes("If you are interested in joining our team, view our current hiring details and opportunities."));
  assert.match(m, /<a\b[^>]*href="\/hiring\/?"[^>]*>View careers<\/a>/);
});
