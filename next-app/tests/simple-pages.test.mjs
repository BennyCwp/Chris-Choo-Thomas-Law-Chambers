import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, text } from "./helpers.mjs";

const PAGES = [
  { route: "/disclaimers", crumb: "Disclaimers", title: "Disclaimers" },
  { route: "/hiring", crumb: "Careers", title: "Hiring" },
  { route: "/our-panelship", crumb: "Our Panelship", title: "Our Panelship" },
];

test("inner pages share the page header", () => {
  for (const { route, crumb, title } of PAGES) {
    const html = markup(page(route));
    assert.match(html, /<nav[^>]*aria-label="Breadcrumb"/, route);
    assert.ok(text(page(route)).includes(`Home / ${crumb}`), `${route} breadcrumb`);
    assert.match(html, new RegExp(`<h1[^>]*>${title}</h1>`), route);
    assert.ok(html.includes("rule-draw"), `${route} drawn rule`);
  }
});

test("disclaimers text is unchanged", () => {
  const t = text(page("/disclaimers"));
  assert.ok(t.includes("This website is intended for informational purposes only."));
  assert.ok(t.includes("any and all liability with respect to acts or omissions made by clients or other readers on the basis on such information."));
  assert.ok(t.includes("CCTLC is not responsible for the content or operation of any such external sites."));
});

test("hiring shows the lede and the framed poster", () => {
  const html = markup(page("/hiring"));
  assert.ok(text(page("/hiring")).includes("If you are interested to join our team, please review the poster below."));
  assert.ok(html.includes('src="/img/Hiring.jpeg"'));
  assert.ok(html.includes("gold-frame"));
});

test("panelship shows the CIMB card", () => {
  const t = text(page("/our-panelship"));
  assert.ok(t.includes("Approved panel"));
  assert.ok(t.includes("CIMB Bank"));
  assert.ok(t.includes("We are honored to have been selected as a member of CIMB Islamic Bank Berhad and CIMB Bank Berhad's approved mortgage panel of solicitors."));
  assert.ok(markup(page("/our-panelship")).includes('src="/img/cimb.jpg"'));
});
