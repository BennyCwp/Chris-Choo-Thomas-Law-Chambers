import { test } from "node:test";
import assert from "node:assert/strict";
import { count, css, markup, page, text } from "./helpers.mjs";

const SERVICES = [
  ["Conveyancing", "facilitate your transaction with professionalism and efficiency."],
  ["Corporate", "We currently serve as legal advisors to a minimum of twenty companies"],
  ["Corporate & Commercial Dispute Resolution", "and a commitment to alternative dispute resolution."],
  ["Criminal Defence", "s.39b Dangerous Drugs Act 1952 (Drug trafficking)"],
  ["Employment & Industrial Relations", "across both contentious and non-contentious employment law matters."],
  ["Family Law", "adoption, or even marriage annulment"],
  ["Franchising", "rights and responsibilities when negotiating franchise agreements."],
  ["Wills & Probate", "we're here to support you every step of the way."],
];

test("all eight services and their full descriptions are in the page", () => {
  const t = text(page("/our-services"));
  for (const [title, phrase] of SERVICES) {
    assert.ok(t.includes(title), `missing title ${title}`);
    assert.ok(t.includes(phrase), `missing description of ${title}`);
  }
  assert.ok(t.includes("Tap a service to read more."));
});

test("phone accordion: 8 collapsed toggles wired to their panels", () => {
  const html = markup(page("/our-services"));
  const toggles = [...html.matchAll(/<button[^>]*class="service-toggle"[^>]*aria-expanded="false"[^>]*aria-controls="([a-z-]+)"/g)];
  assert.equal(toggles.length, 8);
  for (const [, id] of toggles) assert.ok(html.includes(`id="${id}"`), `panel ${id} missing`);
  assert.equal(count(html, /class="service-panel" data-open="false"/), 8);
});

test("rows use the draw-in and candlelight effects with gold line icons", () => {
  const html = markup(page("/our-services"));
  assert.equal(count(html, /<li[^>]*class="reveal-draw draw-rule"/), 8);
  assert.equal(count(html, 'class="spotlight-glow"'), 8);
  assert.ok(count(html, 'pathLength="1"') >= 16);
  assert.ok(!html.includes("/img/Conveyancing.jpeg"), "clipart must be gone");
});

test("accordion and motion CSS shipped", () => {
  const styles = css();
  assert.ok(styles.includes(".service-panel"));
  assert.ok(styles.includes(".spotlight-glow"));
});
