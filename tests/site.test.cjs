// Opens the site in a real browser at laptop and phone size and checks what a visitor relies on.
// Run: node tests/site.test.cjs   (needs Playwright; set PLAYWRIGHT=/path/to/playwright if it is not installed here)
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");

const ROOT = path.resolve(__dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".mp4": "video/mp4", ".jpg": "image/jpeg", ".png": "image/png" };
let passed = 0, failed = 0;
const ok = (name, good, extra = "") => { good ? passed++ : (failed++, console.log("FAIL", name, extra)); };

const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/\/$/, "/index.html"));
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

async function check(browser, base, name, options) {
  const page = await browser.newPage(options);
  const errors = [], missing = [], loaded = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => { if (r.status() >= 400) missing.push(r.url()); loaded.push(r.url()); });
  await page.goto(base);
  await page.waitForTimeout(3500);
  ok(`${name}: no script errors`, errors.length === 0, errors.join(" | "));
  ok(`${name}: page is not wider than the screen`, (await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0);
  const early = loaded.filter((u) => /\/media\/(g\d|v\d+)\.jpg$/.test(u)).length;
  ok(`${name}: pictures far down the page wait`, early <= 12, `${early} loaded at the start`);
  ok(`${name}: WhatsApp links are filled in`, await page.evaluate(() => [...document.querySelectorAll("[data-wa]")].every((a) => a.href.startsWith("https://wa.me/923226660052"))));
  ok(`${name}: every button has a name`, await page.evaluate(() => [...document.querySelectorAll("button")].every((b) => b.textContent.trim() || b.getAttribute("aria-label"))));

  const state = () => page.evaluate(() => ({ open: !document.querySelector("#player").hidden, inside: !!document.activeElement.closest("#player"), on: document.activeElement.id }));
  for (const id of ["rail", "ring"]) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "center", behavior: "instant" }), id);
    await page.waitForTimeout(1800);
    await page.focus("#" + id);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(700);
    ok(`${name}: Enter opens the ${id}`, (await state()).open);
    let stayed = true;
    for (let i = 0; i < 9; i++) { await page.keyboard.press("Tab"); if (!(await state()).inside) stayed = false; }
    ok(`${name}: Tab stays in the open ${id} item`, stayed);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(600);
    const after = await state();
    ok(`${name}: Escape closes it and returns to the ${id}`, !after.open && after.on === id, JSON.stringify(after));
  }
  const count = await page.evaluate(async () => { window.__site.setFilter("3d"); return document.querySelectorAll("#rail .card").length; });
  ok(`${name}: the 3D filter shows its videos`, count === 3, String(count));
  ok(`${name}: nothing is missing`, missing.length === 0, missing.join(" "));
  await page.close();
}

server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  await check(browser, base, "laptop", { viewport: { width: 1440, height: 900 } });
  await check(browser, base, "phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8") + fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const files = [...html.matchAll(/media\/[\w]+\.(?:mp4|jpg|png)/g)].map((m) => m[0]);
  ok("every media file named in the code exists", files.every((f) => fs.existsSync(path.join(ROOT, f))), files.filter((f) => !fs.existsSync(path.join(ROOT, f))).join());
  ok("outside links open safely", [...html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)].every((m) => /rel="noopener/.test(m[0])));
  console.log(`${passed} passed, ${failed} failed`);
  await browser.close();
  server.close();
  process.exit(failed ? 1 : 0);
});
