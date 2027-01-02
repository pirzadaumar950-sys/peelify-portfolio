// Opens the site in a real browser at laptop and phone size and checks what a visitor relies on.
// Run: node tests/site.test.cjs   (needs Playwright; set PLAYWRIGHT=/path/to/playwright if it is not installed here)
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");

// SITE_ROOT=/path/to/another/copy runs the same checks on other code, for example the version before a fix.
const ROOT = path.resolve(process.env.SITE_ROOT || path.join(__dirname, ".."));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".mp4": "video/mp4", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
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

  // The gestures a visitor makes on the two carousels.
  const center = async (id) => {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "center", behavior: "instant" }), id);
    await page.waitForTimeout(1500);
    // The middle of the piece in front: the ring keeps turning, so its own middle can be a gap.
    return page.evaluate((i) => {
      const light = (c) => Number((c.style.filter.match(/brightness\(([\d.]+)\)/) || [0, 1])[1]);
      const shown = [...document.querySelectorAll(`#${i} .card, #${i} .rc`)].filter((c) => c.style.visibility !== "hidden");
      const box = shown.sort((a, b) => light(b) - light(a))[0].getBoundingClientRect();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    }, id);
  };
  const close = async () => { await page.evaluate(() => window.__site.closePlayer()); await page.waitForTimeout(600); };
  for (const id of ["rail", "ring"]) {
    let at = await center(id);
    if (options.hasTouch) {
      const cdp = await page.context().newCDPSession(page), before = await page.evaluate(() => scrollY);
      const touch = (type, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: at.x, y }] });
      await touch("touchStart", at.y);
      for (let i = 1; i <= 15; i++) { await touch("touchMove", at.y - i * 12); await page.waitForTimeout(16); }
      await touch("touchEnd");
      await page.waitForTimeout(700);
      ok(`${name}: a swipe up over the ${id} scrolls the page`, (await page.evaluate(() => scrollY)) - before > 60);
      ok(`${name}: a swipe up over the ${id} does not open anything`, !(await state()).open);
      await close();
      at = await center(id);
      await page.touchscreen.tap(at.x, at.y);
    } else {
      await page.mouse.click(at.x, at.y, { button: "right" });
      await page.waitForTimeout(500);
      ok(`${name}: a right-click on the ${id} does not open anything`, !(await state()).open);
      await close();
      at = await center(id);
      await page.mouse.click(at.x, at.y);
    }
    await page.waitForTimeout(700);
    ok(`${name}: a tap on the ${id} opens the piece`, (await state()).open);
    await close();
  }
  if (!options.hasTouch) {
    const at = await center("rail"), title = () => page.evaluate(() => document.querySelector("#rail-title").textContent), was = await title();
    await page.mouse.move(at.x, at.y); await page.mouse.down(); await page.mouse.move(at.x - 300, at.y, { steps: 12 }); await page.mouse.up();
    await page.waitForTimeout(1200);
    ok(`${name}: dragging the rail moves to another video`, (await title()) !== was && !(await state()).open);
  }
  await center("rail");
  await page.focus("#rail");
  await page.keyboard.press("Enter"); await page.waitForTimeout(600);
  await page.keyboard.press("Escape"); await page.waitForTimeout(60);
  await page.keyboard.press("Enter"); await page.waitForTimeout(800);
  ok(`${name}: a video opened right after closing one stays open`, (await state()).open);
  await page.keyboard.press("Escape"); await page.waitForTimeout(600);
  ok(`${name}: the page can scroll again after closing`, (await page.evaluate(() => document.body.style.overflow)) === "");

  const count = await page.evaluate(async () => { window.__site.setFilter("3d"); return document.querySelectorAll("#rail .card").length; });
  ok(`${name}: the 3D filter shows its videos`, count === 3, String(count));
  ok(`${name}: nothing is missing`, missing.length === 0, missing.join(" "));
  await page.close();
}

async function withoutScript(browser, base) {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(base);
  ok("no script: the loading screen does not cover the page", !(await page.locator("#pre").isVisible()));
  const links = await page.locator("[data-wa]").evaluateAll((all) => all.map((a) => a.getAttribute("href") || ""));
  ok("no script: WhatsApp links still work", links.length > 0 && links.every((h) => h.startsWith("https://wa.me/923226660052")));
  await context.close();
}

server.listen(0, async () => {
  const base = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();
  await check(browser, base, "laptop", { viewport: { width: 1440, height: 900 } });
  await check(browser, base, "phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await withoutScript(browser, base);
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8") + fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const files = [...html.matchAll(/media\/[\w]+\.(?:mp4|jpg|png|webp)/g)].map((m) => m[0]);
  ok("every media file named in the code exists", files.every((f) => fs.existsSync(path.join(ROOT, f))), files.filter((f) => !fs.existsSync(path.join(ROOT, f))).join());
  const marks = [...new Set([...html.matchAll(/<img src="(media\/(?:logo|icon)\.\w+)"/g)].map((m) => m[1]))].reduce((sum, f) => sum + fs.statSync(path.join(ROOT, f)).size, 0);
  ok("the logo and mark stay light", marks > 0 && marks < 120000, `${marks} bytes`);
  ok("outside links open safely", [...html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)].every((m) => /rel="noopener/.test(m[0])));
  console.log(`${passed} passed, ${failed} failed`);
  await browser.close();
  server.close();
  process.exit(failed ? 1 : 0);
});
