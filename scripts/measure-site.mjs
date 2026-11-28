// Measures the home page against brain/16-TESTING.md budgets: LCP, CLS, FPS (hero idle, journey scroll), JS bytes. Pass a server built against real or mock Supabase.
// Needs a running production server: npm run build && npx next start -p 3100
// Run: node scripts/measure-site.mjs [baseUrl]
// Uses the machine GPU via ANGLE/D3D11 (Windows). Without these flags headless Chromium falls back to software WebGL and FPS is meaningless.
import { chromium, devices } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3100";
const browser = await chromium.launch({
  args: ["--use-angle=d3d11", "--ignore-gpu-blocklist", "--enable-gpu"],
});

async function run(name, contextOptions, throttle) {
  console.error(`running: ${name}`);
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  if (throttle) {
    // Lighthouse "slow 4G" profile + 4x CPU slowdown.
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 150,
      downloadThroughput: (1.6 * 1024 * 1024) / 8,
      uploadThroughput: (750 * 1024) / 8,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
  await page.addInitScript(() => {
    window.__lcp = 0;
    window.__cls = 0;
    new PerformanceObserver((l) =>
      l.getEntries().forEach((e) => (window.__lcp = e.startTime)),
    ).observe({
      type: "largest-contentful-paint",
      buffered: true,
    });
    new PerformanceObserver((l) =>
      l.getEntries().forEach((e) => {
        if (!e.hadRecentInput) window.__cls += e.value;
      }),
    ).observe({ type: "layout-shift", buffered: true });
  });

  const t0 = Date.now();
  await page.goto(base, { waitUntil: "load" });
  await page.locator("[data-hero-mode=photo] img").waitFor({ timeout: 300_000 });
  const readyMs = Date.now() - t0;
  const measureFps = (ms) =>
    page.evaluate(
      (ms) =>
        new Promise((resolve) => {
          let frames = 0;
          const start = performance.now();
          const tick = () => {
            frames++;
            if (performance.now() - start < ms) requestAnimationFrame(tick);
            else resolve(Math.round((frames * 1000) / (performance.now() - start)));
          };
          requestAnimationFrame(tick);
        }),
      ms,
    );
  const fps = await measureFps(5000);

  // Journey: wheel-scroll through the pinned section while counting frames (desktop only).
  let journeyFps = null;
  if ((await page.locator("[data-journey-mode='pinned']").count()) > 0) {
    await page.mouse.move(700, 450);
    const counting = measureFps(5000);
    const until = Date.now() + 5000;
    while (Date.now() < until) {
      await page.mouse.wheel(0, 120);
      await page.waitForTimeout(50);
    }
    journeyFps = await counting;
  }

  const vitals = await page.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: window.__cls }));
  const resources = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .map((r) => ({ url: r.name, transfer: r.encodedBodySize, decoded: r.decodedBodySize })),
  );
  const js = resources.filter((r) => r.url.endsWith(".js"));
  const sum = (list, k) => Math.round(list.reduce((n, r) => n + r[k], 0) / 1024);
  const canvases = await page.locator("canvas").count();
  const gpu = await page.evaluate(() => {
    const gl = document.createElement("canvas").getContext("webgl");
    const ext = gl?.getExtension("WEBGL_debug_renderer_info");
    return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "unknown";
  });
  await context.close();
  return {
    name,
    gpu,
    lcpMs: vitals.lcp,
    cls: Number(vitals.cls.toFixed(4)),
    readyMs,
    fps,
    journeyFps,
    canvases,
    jsKB: { gzip: sum(js, "transfer"), raw: sum(js, "decoded") },
  };
}

const results = [
  await run("desktop (no throttle)", { viewport: { width: 1440, height: 900 } }, false),
  await run("mobile (Pixel 7, slow 4G, 4x CPU)", { ...devices["Pixel 7"] }, true),
  await run(
    "reduced motion",
    { viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" },
    false,
  ),
];
console.log(JSON.stringify(results, null, 2));
await browser.close();
