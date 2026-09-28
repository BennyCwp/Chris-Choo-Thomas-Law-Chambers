// Full-page screenshots of every route at 1440/1024/768/375 px, plus a reduced-motion check.
//   npm run serve:out            (terminal 1)
//   npm run screenshots          (terminal 2)  → next-app/screenshots/*.png
// Set CHROME_PATH if Chrome is not at the default Windows location.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const BASE = process.argv[2] || "http://localhost:4173";
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = fileURLToPath(new URL("../screenshots/", import.meta.url));
const ROUTES = ["/", "/our-services/", "/our-team/", "/our-panelship/", "/news-events/", "/contact/", "/disclaimers/", "/hiring/"];
const WIDTHS = [1440, 1024, 768, 375];

if (typeof WebSocket === "undefined") {
  console.error("Needs a global WebSocket: use Node 22+, or run with node --experimental-websocket");
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
const chrome = spawn(
  CHROME,
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--remote-debugging-port=9340", `--user-data-dir=${join(tmpdir(), "cctlc-screenshots-profile")}`, "about:blank"],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    target = (await (await fetch("http://127.0.0.1:9340/json")).json()).find((t) => t.type === "page");
  } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => ws.addEventListener("open", resolve));
let nextId = 0;
const pending = new Map();
ws.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const id = ++nextId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;

async function load(route, width, reducedMotion) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: reducedMotion ? "reduce" : "no-preference" }],
  });
  await send("Page.navigate", { url: BASE + route });
  await sleep(1500);
  await evaluate("document.fonts.ready.then(() => true)");
}

async function capture(name, width) {
  const metrics = await send("Page.getLayoutMetrics");
  const height = Math.ceil(metrics.result.cssContentSize.height);
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  writeFileSync(join(OUT, `${name}.png`), Buffer.from(shot.result.data, "base64"));
  console.log("saved", `${name}.png`);
}

for (const route of ROUTES) {
  for (const width of WIDTHS) {
    await load(route, width, false);
    // Scroll through so every one-time reveal plays, then return to the top.
    await evaluate(`(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
      window.scrollTo(0, 0);
    })()`);
    await sleep(2500);
    const slug = route === "/" ? "home" : route.replace(/\//g, "");
    await capture(`${slug}-${width}`, width);
  }
}

// Reduced motion: nothing may be left hidden, without any scrolling.
await load("/", 1440, true);
const hidden = await evaluate(
  `[...document.querySelectorAll('.reveal-fade, .draw-text')].filter(el => getComputedStyle(el).opacity === '0').length`,
);
console.log(`reduced-motion: ${hidden} hidden element(s) (expected 0)`);
await capture("home-1440-reduced-motion", 1440);

ws.close();
chrome.kill();
process.exit(hidden === 0 ? 0 : 1);
