// Waits until a URL answers 2xx (max 60 s). Usage: node tests/wait-for.mjs <url>
// Sets exitCode instead of calling process.exit() mid-request (that trips a libuv assertion on Windows).
const url = process.argv[2];
const deadline = Date.now() + 60_000;
let ok = false;
while (!ok && Date.now() < deadline) {
  try {
    ok = (await fetch(url)).ok;
  } catch {}
  if (!ok) await new Promise((r) => setTimeout(r, 300));
}
if (!ok) console.error(`timed out waiting for ${url}`);
process.exitCode = ok ? 0 : 1;
