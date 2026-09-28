// Prints text that differs between the local build and https://cctlclaw.com, page by page.
// Expected differences are only the spec §9 copy changes.
//   npm run serve:out   (terminal 1)
//   npm run compare:live
const LOCAL = process.argv[2] || "http://localhost:4173";
const LIVE = "https://cctlclaw.com";
const ROUTES = ["/", "/our-services/", "/our-team/", "/our-panelship/", "/news-events/", "/contact/", "/disclaimers/", "/hiring/"];

const decode = (s) =>
  s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function lines(html) {
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  return decode(body.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|h\d|li|a|span|small|blockquote|figcaption|button|section|header|footer|nav)>/gi, "\n").replace(/<[^>]+>/g, " "))
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

for (const route of ROUTES) {
  const [local, live] = await Promise.all([LOCAL, LIVE].map(async (base) => lines(await (await fetch(base + route)).text())));
  const onlyLocal = [...new Set(local.filter((line) => !live.includes(line)))];
  const onlyLive = [...new Set(live.filter((line) => !local.includes(line)))];
  console.log(`\n=== ${route}`);
  onlyLocal.forEach((line) => console.log(`  + ${line}`));
  onlyLive.forEach((line) => console.log(`  - ${line}`));
  if (!onlyLocal.length && !onlyLive.length) console.log("  (identical text)");
}
