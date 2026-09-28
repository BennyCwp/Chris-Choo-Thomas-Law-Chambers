import { test } from "node:test";
import assert from "node:assert/strict";
import { count, markup, page, text } from "./helpers.mjs";

test("news & events: header, intro and four captioned photos", () => {
  const html = markup(page("/news-events"));
  const t = text(page("/news-events"));
  assert.match(html, /<h1[^>]*>Company Events<\/h1>/);
  assert.ok(t.includes("Home / News & Events"));
  assert.ok(t.includes("A glimpse into our firm's culture"));
  for (const caption of ["Farewell lunch.", "Firm dinner — celebrating milestones together.", "Paintball day.", "Customer's movie premiere."]) {
    assert.ok(t.includes(caption), caption);
  }
  assert.equal(count(html, 'class="gallery-view"'), 4);
  assert.ok(html.includes('aria-label="Preview Farewell lunch."'));
});

test("hidden team-bonding page gets the same gallery and stays unlinked", () => {
  const html = markup(page("/team-bonding"));
  assert.match(html, /<h1[^>]*>Team Bonding<\/h1>/);
  assert.equal(count(html, 'class="gallery-view"'), 4);
  assert.ok(!markup(page("/")).includes('href="/team-bonding'));
});
