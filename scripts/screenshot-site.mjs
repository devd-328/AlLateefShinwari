// Visual check: screenshots of hero, each journey stop, menu (plus card hover), footer, and full mobile page.
// Needs a running server. Run: node scripts/screenshot-site.mjs <outDir> [baseUrl]
import { chromium, devices } from "@playwright/test";

const out = process.argv[2];
const base = process.argv[3] ?? "http://localhost:3100";
if (!out) throw new Error("usage: node scripts/screenshot-site.mjs <outDir> [baseUrl]");

const browser = await chromium.launch({
  args: ["--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-gpu"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

await page.goto(base);
await page.locator("[data-hero-mode=photo] img").waitFor({ timeout: 60_000 });
await page.screenshot({ path: `${out}/s-hero.png` });

const journey = await page.evaluate(() => {
  const el = document.querySelector("[data-journey-mode] > div");
  return { top: el.getBoundingClientRect().top + scrollY, height: el.offsetHeight };
});
for (const i of [0, 1, 2, 3]) {
  await page.evaluate(
    ([top, height, i]) => window.scrollTo(0, top + (i / 3) * (height - innerHeight)),
    [journey.top, journey.height, i],
  );
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${out}/s-journey-${i}.png` });
}

const menu = page.locator("#menu");
if (await menu.count()) {
  await menu.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/s-menu.png` });
  const card = page.locator("#menu article").first();
  if (await card.count()) {
    await card.hover();
    await page.waitForTimeout(3000);
    await page.screenshot({ path: `${out}/s-menu-hover.png` });
  }
}
await page.locator("footer").scrollIntoViewIfNeeded();
await page.waitForTimeout(1000);
await page.screenshot({ path: `${out}/s-footer.png` });
console.log(
  `canvases: ${await page.locator("canvas").count()}, console errors: ${JSON.stringify(errors)}`,
);

const mobile = await browser.newPage({ ...devices["Pixel 7"] });
await mobile.goto(base);
await mobile.waitForTimeout(4000);
await mobile.screenshot({ path: `${out}/s-mobile.png`, fullPage: true });
await browser.close();
