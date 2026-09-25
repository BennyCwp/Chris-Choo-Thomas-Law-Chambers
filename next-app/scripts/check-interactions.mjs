// Checks: mobile menu opens/closes with Escape; services accordion toggles; desktop hover glow appears;
// no page scrolls sideways on a 360px phone.
//   npm run serve:out   (terminal 1)
//   npm run check:interactions
import { spawn } from "node:child_process";
import { join } from "node:path";
import { tmpdir } from "node:os";

const BASE = process.argv[2] || "http://localhost:4173";
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
if (typeof WebSocket === "undefined") {
  console.error("Needs a global WebSocket: use Node 22+, or run with node --experimental-websocket");
  process.exit(1);
}

const chrome = spawn(
  CHROME,
  ["--headless=new", "--disable-gpu", "--remote-debugging-port=9341", `--user-data-dir=${join(tmpdir(), "cctlc-check-profile")}`, "about:blank"],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    target = (await (await fetch("http://127.0.0.1:9341/json")).json()).find((t) => t.type === "page");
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

let failures = 0;
const check = (label, ok) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}`);
  if (!ok) failures += 1;
};

// 1. Mobile menu
await send("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
await send("Page.navigate", { url: `${BASE}/` });
await sleep(2000);
await evaluate(`document.querySelector('.menu-toggle').click()`);
await sleep(300);
check("menu opens", await evaluate(`!!document.getElementById('mobile-menu')`));
check("menu shows Home … News & Events", await evaluate(`document.getElementById('mobile-menu').innerText.includes('News & Events')`));
await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
await sleep(300);
check("Escape closes menu", await evaluate(`!document.getElementById('mobile-menu')`));

// 2. Services accordion (phone)
await send("Page.navigate", { url: `${BASE}/our-services/` });
await sleep(2000);
const panelHeight = `document.getElementById(document.querySelector('.service-toggle').getAttribute('aria-controls')).getBoundingClientRect().height`;
check("accordion starts collapsed", (await evaluate(panelHeight)) < 2);
await evaluate(`document.querySelector('.service-toggle').click()`);
await sleep(800);
check("tap expands first service", (await evaluate(panelHeight)) > 40);
check("aria-expanded is true", (await evaluate(`document.querySelector('.service-toggle').getAttribute('aria-expanded')`)) === "true");

// 3. Desktop hover glow
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: `${BASE}/our-services/` });
await sleep(2000);
const point = await evaluate(`(() => { const r = document.querySelectorAll('.service-row')[1].getBoundingClientRect(); window.scrollTo(0, r.top + window.scrollY - 200); const b = document.querySelectorAll('.service-row')[1].getBoundingClientRect(); return { x: b.left + b.width * 0.3, y: b.top + b.height / 2 }; })()`);
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: point.x, y: point.y });
await sleep(700);
check("hover glow visible", Number(await evaluate(`getComputedStyle(document.querySelectorAll('.service-row')[1].querySelector('.spotlight-glow')).opacity`)) > 0.9);

// 4. No horizontal scrolling on a narrow (360px) phone
await send("Emulation.setDeviceMetricsOverride", { width: 360, height: 780, deviceScaleFactor: 1, mobile: true });
for (const route of ["/", "/our-services/", "/our-team/", "/our-panelship/", "/news-events/", "/contact/", "/disclaimers/", "/hiring/"]) {
  await send("Page.navigate", { url: `${BASE}${route}` });
  await sleep(1500);
  const width = await evaluate(`document.documentElement.scrollWidth`);
  check(`no horizontal scroll at 360px on ${route} (scrollWidth ${width})`, width <= 360);
}

ws.close();
chrome.kill();
process.exit(failures ? 1 : 0);
