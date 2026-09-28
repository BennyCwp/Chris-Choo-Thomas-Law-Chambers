import { test } from "node:test";
import assert from "node:assert/strict";
import { count, markup, page, text } from "./helpers.mjs";

const html = () => markup(page("/"));
const t = () => text(page("/"));

test("hero headline, supporting line and buttons", () => {
  assert.match(html(), /<h1 class="hero-title">Tailor-made legal solutions, <em>for people and business\.<\/em><\/h1>/);
  assert.ok(t().includes("Kuala Lumpur"));
  assert.ok(t().includes("A boutique full-service firm and one-stop centre offering comprehensive legal support, from the courtroom to the boardroom."));
  assert.match(html(), /<a\b[^>]*href="\/our-services\/?"[^>]*>Our Services<\/a>/);
});

test("credentials strip", () => {
  for (const phrase of ["Top 9 Litigation Firms in Malaysia", "Trusted Malaysia, 2025", "Approved mortgage panel",
    "CIMB Bank & CIMB Islamic", "20+", "Companies advised", "Local & international"]) {
    assert.ok(t().includes(phrase), phrase);
  }
  assert.ok(html().includes("trustedmalaysia.com/top-litigation-law-firms-malaysia/#chris-choo-amp-thomas-law-chambers"));
  // Each row's logo/number sits in the same fixed-width slot so the three text blocks line up.
  assert.equal(count(html(), 'class="cred-mark"'), 3);
});

test("about: heading, full paragraphs and pull quote", () => {
  const text_ = t();
  assert.ok(text_.includes("A partner to our clients, not just their counsel."));
  assert.ok(text_.includes("delivering tailor-made legal solutions to address their personal and business requirements."));
  assert.ok(text_.includes("We prioritize connecting with them, striving to understand and proficiently address those needs through our multidisciplinary team of experienced and highly capable lawyers and support staff."));
  assert.ok(text_.includes("“Every penny our clients spend on our legal fees should be worth double its value.”"));
  assert.ok(!text_.includes("Our fundamental aim"), "old sentence replaced by the quote");
});

test("practice areas: eight linked cards with icons and summaries", () => {
  assert.equal(count(html(), 'class="spotlight-glow"'), 8);
  for (const summary of [
    "Buying, selling or transferring property, handled with professionalism and efficiency.",
    "Legal advisor to local enterprises and international corporations.",
    "From pre-litigation and mediation through to trial.",
    "Extensive experience across serious charges under the Penal Code, DDA and AMLA.",
    "Representing both employees and employers.",
    "Divorce, maintenance, custody, adoption and annulment.",
    "Registration and approvals under Malaysian franchise regulations.",
    "Guidance for families, executors, trustees and beneficiaries.",
  ]) {
    assert.ok(t().includes(summary), summary);
  }
  assert.ok(t().includes("All services"));
});

test("team teaser", () => {
  for (const phrase of ["Choo Wai Hou, Chris", "Founder and Managing Partner",
    "An enduring passion for courtroom advocacy. Focused on criminal and civil litigation, alongside legal consultancy for numerous local and international corporations.",
    "Teo Ying Rou", "Ashley Ang", "Cecelia Tan", "Priscilla Tin"]) {
    assert.ok(t().includes(phrase), phrase);
  }
  assert.match(html(), /<a\b[^>]*href="\/our-team\/?"[^>]*>Meet the team<\/a>/);
});

test("clients: 17 trimmed logos in white tiles", () => {
  assert.ok(t().includes("Official Partner Of"));
  assert.ok(t().includes("Trusted by businesses across Malaysia"));
  assert.equal(count(html(), /class="logo-tile/), 17);
  assert.equal(count(html(), /src="\/img\/Customer\/trimmed\//), 17);
  assert.ok(!/src="\/img\/Customer\/Customer/.test(html()), "untrimmed logos still used");
});
