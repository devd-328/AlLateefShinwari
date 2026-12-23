import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { STATIC_MENU } from "../lib/menu-static";
import { orderNotes } from "../lib/cart";
import { searchMenu } from "../lib/menu-ui";
import { PAYMENT_ACCOUNTS } from "../lib/site";

test("online payments go to the restaurant's JazzCash number unless the setting says otherwise", () => {
  expect(PAYMENT_ACCOUNTS).toEqual([{ bank: "JazzCash", title: "", number: "0303 2866112" }]);
});

test("dish instructions reach the admin notes and never pass the database limit", () => {
  const line = { id: "1", name: "Karahi", label: "Half", price: 1, qty: 1, note: "Less spicy" };
  expect(orderNotes([line], "Ring the bell")).toBe("Ring the bell | Karahi (Half): Less spicy");
  expect(orderNotes([{ ...line, note: undefined }], "")).toBe("");
  expect(orderNotes([line], "x".repeat(600)).length).toBeLessThanOrEqual(500);
});

test("every dish on the printed menu has a description that fits the database", () => {
  const items = STATIC_MENU.flatMap((c) => c.items);
  expect(items.filter((i) => !i.description).map((i) => i.name)).toEqual([]);
  expect(items.every((i) => i.description!.length <= 500 && !/\u2014/.test(i.description!))).toBe(
    true,
  );
});

test("every dish photo on the printed menu exists", () => {
  const items = STATIC_MENU.flatMap((c) => c.items);
  expect(items.filter((i) => !existsSync(`public${i.image_url}`)).map((i) => i.name)).toEqual([]);
});

test("search matches names and categories, and forgives missed letters", () => {
  const names = (q: string) => searchMenu(STATIC_MENU, q).map((r) => r.item.name);
  expect(names("  ")).toEqual([]);
  expect(names("garlic NAAN")).toEqual(["Garlic Naan"]);
  expect(names("mutton")).toContain("Brain Masala"); // by category
  expect(names("karahi")[0]).toMatch(/Karahi/); // named dishes before dishes that only share the category
  expect(names("tika")).toContain("Chest Tikka");
  expect(names("pizza")).toEqual([]);
});

test("home renders the display name and tagline", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Al Lateef Shinwari");
  await expect(page.locator("main").getByText("Traditional, Tasty, Always Fresh")).toBeVisible();
});

test("admin asks for a login and is not indexable", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Admin sign in");
  await expect(page.getByLabel("Password")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("design tokens are applied", async ({ page }) => {
  await page.goto("/");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(250, 246, 239)"); // color-bg #faf6ef
});

test.describe("hero", () => {
  test("Order Now jumps to the menu and Call uses the confirmed number", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Order Now" })).toHaveAttribute("href", "#menu");
    await expect(page.getByRole("link", { name: "Call 0303 2866112" })).toHaveAttribute(
      "href",
      "tel:+923032866112",
    );
  });

  test("hero shows the platter photo", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-hero-mode=photo] img")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0); // 3D removed (D031)
  });

  test("reduced motion shows the hero photo", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("[data-hero-mode=photo] img")).toBeVisible();
    await context.close();
  });
});

test("Popular Items lists dishes in stock and opens the dish popup", async ({ page }) => {
  await page.goto("/");
  const popular = page.locator("#popular");
  await expect(
    popular.getByRole("button", { name: "Order Test Item Veg Unavailable" }),
  ).toHaveCount(0);
  await popular.getByRole("button", { name: "Order Test Item Two Prices" }).click();
  await expect(page.getByRole("dialog", { name: "Test Item Two Prices" })).toBeVisible();
});

// Menu data comes from tests/mock-supabase.mjs (fake fixture rows).
test.describe("menu", () => {
  test("category chips, variants with PKR prices, veg and spice tags", async ({ page }) => {
    await page.goto("/#menu");
    const menu = page.locator("#menu");
    const chips = menu.getByRole("list", { name: "Menu categories" });
    await expect(chips.getByRole("link", { name: "Test Category A" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    const card = menu.locator("article", { hasText: "Test Item Two Prices" });
    await expect(card.getByText("Rs 1,200")).toBeVisible(); // "from" the cheapest size
    await expect(card.getByRole("img", { name: "Spice level 2 of 3" })).toBeVisible();
    const veg = menu.locator("article", { hasText: "Test Item Veg Unavailable" });
    await expect(veg.getByText("Veg", { exact: true })).toBeVisible();
    await expect(veg.getByText("Unavailable", { exact: true })).toBeVisible();

    // Item sheet lists every size with its price.
    await card.getByRole("button", { name: "View Test Item Two Prices" }).click();
    const sheet = page.getByRole("dialog", { name: "Test Item Two Prices" });
    await expect(sheet.getByRole("radio", { name: /Half/ })).toBeChecked();
    await expect(sheet.getByText("Rs 2,300")).toBeVisible();
    await sheet.getByRole("button", { name: "Close" }).click();
    await expect(sheet).toBeHidden();

    await chips.getByRole("link", { name: "Test Category B" }).click();
    await expect(menu.getByText("Test Item B", { exact: true })).toBeVisible();
    await expect(chips.getByRole("link", { name: "Test Category B" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    await expect(menu.locator("article").getByText("Rs 99")).toBeVisible();
  });
});

test("search finds a dish from any page, adds it to the cart and locks the page", async ({
  page,
}) => {
  await page.goto("/orders");
  await page.getByRole("banner").getByRole("button", { name: "Search the menu" }).click();
  const search = page.getByRole("dialog", { name: "Search the menu" });
  await expect(search.getByLabel("Dish name")).toBeFocused();
  // Rule (brain/07): an open modal locks the page behind it.
  await expect(page.locator("html")).toHaveCSS("overflow-y", "hidden");
  await search.getByLabel("Dish name").fill("zzz");
  await expect(search.getByRole("status")).toContainText('Nothing on the menu matches "zzz"');
  await search.getByLabel("Dish name").fill("two prices");
  await search.getByRole("button", { name: /Test Item Two Prices/ }).click();

  // Closing the dish goes back to the results; adding it closes both.
  const item = page.getByRole("dialog", { name: "Test Item Two Prices" });
  await page.keyboard.press("Escape");
  await expect(item).toBeHidden();
  await expect(search).toBeVisible();
  await search.getByRole("button", { name: /Test Item Two Prices/ }).click();
  await item.getByRole("button", { name: "Add to cart" }).click();
  await expect(search).toBeHidden();

  // The cart opens on this page too, not only on the home page.
  await page.getByRole("button", { name: /View cart/ }).click();
  await expect(page.getByRole("dialog", { name: "Your cart" })).toBeVisible();
});

test("phones: the hero fits the screen width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  const bar = page.locator("#top").getByRole("button", { name: "Search the menu" });
  const box = (await bar.boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(320 - 16);
});

test("navbar links jump to sections", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const [name, id] of [
    ["Popular", "popular"],
    ["Menu", "menu"],
  ]) {
    await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute("href", `/#${id}`);
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test("Contact in the navbar opens the contact page with the number and address", async ({
  page,
}) => {
  await page.goto("/");
  const contact = page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Contact", exact: true });
  await contact.click();
  const main = page.locator("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText("Contact Us");
  await expect(contact).toHaveAttribute("aria-current", "page");
  await expect(main.getByRole("link", { name: "Call" })).toHaveAttribute(
    "href",
    "tel:+923032866112",
  );
  await expect(main.locator("address")).toContainText("Gulshan e Iqbal Block 11");
  await expect(main.getByRole("link", { name: "Portfolio" })).toHaveAttribute(
    "href",
    "https://devdas.tech/",
  );
  await expect(main.getByText("Dev Das", { exact: true })).toBeVisible();
  await expect(main.getByRole("link", { name: "Open in Google Maps" })).toBeVisible();
});

test.describe("cart and COD checkout", () => {
  test("add, change quantity, suggestions, and the cart survives a reload", async ({ page }) => {
    await page.goto("/#menu");
    const menu = page.locator("#menu");
    await menu.getByRole("button", { name: "View Test Item Two Prices" }).click();
    let item = page.getByRole("dialog", { name: "Test Item Two Prices" });
    await item.getByRole("button", { name: "One more" }).click();
    await expect(item.getByRole("button", { name: "Add to cart" })).toContainText("Rs 2,400");
    await item.getByRole("button", { name: "Add to cart" }).click();
    await expect(item).toBeHidden();
    await menu.getByRole("button", { name: "View Test Item B" }).click();
    item = page.getByRole("dialog", { name: "Test Item B" });
    await item.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.getByRole("button", { name: "Open cart, 3 items" })).toBeVisible();
    await expect(page.getByRole("button", { name: /View cart/ })).toContainText("Rs 2,499");

    await page.reload();
    await page.getByRole("button", { name: "Open cart, 3 items" }).click();
    const sheet = page.getByRole("dialog", { name: "Your cart" });
    await expect(sheet.getByRole("list", { name: "Items in your cart" }).locator("li")).toHaveCount(
      2,
    );
    // Suggestions: drinks not already in the cart; items under Rs 50 are never suggested.
    await expect(sheet.getByText("Complete your meal")).toBeVisible();
    await expect(sheet.getByText("Test Glass")).toHaveCount(0);
    await sheet.getByRole("button", { name: "Add Test Drink to cart" }).click();
    await expect(sheet.getByText("Total (4 items)")).toBeVisible();
    await expect(sheet.getByText("Rs 2,619")).toBeVisible();

    // Rule (brain/07): an open modal locks the page behind it.
    const y = await page.evaluate(() => scrollY);
    await page.mouse.move(5, 5);
    await page.mouse.wheel(0, 2000);
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => scrollY)).toBe(y);

    await sheet.getByRole("button", { name: "Remove Test Item B (Regular)" }).click();
    await expect(sheet.getByText("Total (3 items)")).toBeVisible();
  });

  test("dishes saved before the database went live are dropped, newer ones get the current photo and price", async ({
    page,
  }) => {
    const old = STATIC_MENU.flatMap((c) => c.items.flatMap((i) => i.variants.map((v) => v.id)));
    const lines = [...old, "v1", "v5", "db004b18-0cc3-4e59-bc84-03169f48d000"].map((id) => ({
      id,
      name: `Dish ${id}`,
      label: "",
      price: 100,
      qty: 1,
    }));
    await page.addInitScript((c) => localStorage.setItem("als-cart-v1", c), JSON.stringify(lines));
    await page.goto("/checkout");
    const rows = page.getByRole("list", { name: "Items in your order" }).locator("li");
    await expect(rows).toHaveCount(3);
    await expect(rows.first()).toContainText("Dish v1");
    // Saved without a photo; the menu has one for v5.
    await expect(rows.nth(1).locator("img")).toHaveAttribute("src", /1-liter-cold-drink/);
    // Saved at Rs 100 each; the menu now says 1,200 and 120. The dish not on the menu keeps its price.
    await expect(rows.first()).toContainText("1,200");
    await expect(page.locator("#order")).toContainText("1,420");
  });

  test("checkout validates details and sends the full order to the restaurant WhatsApp", async ({
    page,
  }) => {
    await page.goto("/#menu");
    await page.locator("#menu").getByRole("button", { name: "View Test Item Two Prices" }).click();
    const item = page.getByRole("dialog", { name: "Test Item Two Prices" });
    await item.getByRole("radio", { name: /Full/ }).check();
    // Extras are their own cart lines; a glass under Rs 50 is not offered as a drink.
    await expect(item.getByRole("checkbox", { name: /Test Glass/ })).toHaveCount(0);
    await item.getByRole("checkbox", { name: /Test Drink/ }).check();
    await item.getByLabel("Special instructions").fill("No onions");
    await expect(item.getByRole("button", { name: "Add to cart" })).toContainText("Rs 2,420");
    await item.getByRole("button", { name: "Add to cart" }).click();
    await page.getByRole("button", { name: /View cart/ }).click();
    await page.getByRole("link", { name: "Checkout" }).click();
    // Checkout is a separate page (D043); the sheet closes and the bottom cart bar is hidden there.
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("button", { name: /View cart/ })).toHaveCount(0);
    const sheet = page.locator("main");
    await expect(sheet.getByRole("list", { name: "Items in your order" })).toContainText(
      "Test Item Two Prices (Full)",
    );
    const place = sheet.getByRole("button", { name: "Place order" });

    await place.click();
    await expect(sheet.getByText("Please enter your name.")).toBeVisible();
    await expect(sheet.getByLabel("Full name")).toBeFocused();
    await sheet.getByLabel("Full name").fill("Test Customer");
    await sheet.getByLabel("Mobile number", { exact: true }).fill("12345");
    await sheet.getByLabel("Delivery address").fill("House 1, Street 2, Test Block");
    await place.click();
    await expect(sheet.getByText("Enter a mobile number like 0300 1234567.")).toBeVisible();
    await sheet.getByLabel("Mobile number", { exact: true }).fill("0300 1234567");
    await sheet.getByLabel("Nearest landmark").fill("Near Test Park");

    const popup = page.waitForEvent("popup");
    await place.click();
    // The tab opens blank first, then goes to WhatsApp once the order is saved.
    const tab = await popup;
    await tab.waitForURL(/whatsapp|wa\.me/, { waitUntil: "commit" });
    const url = new URL(tab.url());
    // WhatsApp may redirect (api.whatsapp.com); the number and text survive in the URL.
    expect(url.href).toContain("923032866112");
    const text = url.searchParams.get("text")!;
    expect(text).toContain("New order #0001");
    expect(text).toContain("/order/00000000-0000-4000-8000-000000000001");
    expect(text).toContain("1 x Test Item Two Prices (Full) = Rs 2,300");
    expect(text).toContain("Note: No onions");
    expect(text).toContain("1 x Test Drink = Rs 120");
    expect(text).toContain("Total: Rs 2,420");
    expect(text).toContain("Payment: Cash on delivery");
    expect(text).toContain("Name: Test Customer");
    expect(text).toContain("Phone: 0300 1234567");
    expect(text).toContain("Address: House 1, Street 2, Test Block");
    expect(text).toContain("Landmark: Near Test Park");
    expect(text).not.toContain("Alternate phone");

    await expect(page.getByRole("heading", { name: "Order sent" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Open cart, 0 items" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Track your order" })).toBeVisible();

    // The order is remembered on this phone: navbar link, then live step on My orders.
    await page.getByRole("banner").getByRole("link", { name: "My orders" }).click();
    await expect(page).toHaveURL(/\/orders$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("My orders");
    await expect(page.locator('[aria-current="step"]')).toContainText("Cooking");
  });

  test("online payment needs a receipt and then waits for verification", async ({ page }) => {
    await page.goto("/#menu");
    await page.locator("#menu").getByRole("button", { name: "View Test Item Two Prices" }).click();
    const item = page.getByRole("dialog", { name: "Test Item Two Prices" });
    await item.getByRole("button", { name: "Add to cart" }).click();
    await page.getByRole("button", { name: /View cart/ }).click();
    await page.getByRole("link", { name: "Checkout" }).click();
    const form = page.locator("main");
    await form.getByLabel("Full name").fill("Test Customer");
    await form.getByLabel("Mobile number", { exact: true }).fill("0300 1234567");
    await form.getByLabel("Delivery address").fill("House 1, Street 2, Test Block");

    await expect(form.getByRole("radio", { name: "Cash on delivery" })).toBeChecked();
    await expect(form.getByText("0300 0000000")).toHaveCount(0);
    await form.getByRole("radio", { name: "Online payment" }).check();
    await expect(form.getByText("0300 0000000")).toBeVisible();

    const place = form.getByRole("button", { name: "Place order" });
    await place.click();
    await expect(form.getByText(/Please add a screenshot or photo of your payment/)).toBeVisible();
    const upload = form.getByLabel("Add payment receipt");
    await upload.setInputFiles({
      name: "notes.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("not a picture"),
    });
    await expect(form.getByText("This file could not be read.")).toBeVisible();
    await upload.setInputFiles("public/images/hero-malai-platter-round.webp");
    await expect(form.getByText("Receipt added: hero-malai-platter-round.webp")).toBeVisible();

    const popup = page.waitForEvent("popup");
    await place.click();
    const tab = await popup;
    await tab.waitForURL(/whatsapp|wa\.me/, { waitUntil: "commit" });
    const text = new URL(tab.url()).searchParams.get("text")!;
    expect(text).toContain("New order #0003");
    expect(text).toContain("Payment: Online, receipt added on the website, please verify");

    await expect(page.getByText(/We will check your payment/)).toBeVisible();
    await page.getByRole("link", { name: "Track your order" }).click();
    await expect(page.locator('[aria-current="step"]')).toContainText("Verifying payment");
    await expect(page.getByText("Total (online)")).toBeVisible();
  });

  test("My orders is linked from the navbar and empty before any order", async ({ page }) => {
    await page.goto("/orders");
    await expect(page.getByText("No orders on this phone yet")).toBeVisible();
    await expect(page.getByRole("banner").getByRole("link", { name: "My orders" })).toBeVisible();
  });
});

test("tracking link shows the order step and nothing personal; a wrong link finds nothing", async ({
  page,
}) => {
  await page.goto("/order/00000000-0000-4000-8000-000000000001");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Order #0001");
  await expect(page.locator('[aria-current="step"]')).toContainText("Cooking");
  await expect(page.getByText("Verifying payment")).toHaveCount(0); // online payments only
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  // A guessed link or a plain order number shows "not found", never an order.
  for (const bad of ["00000000-0000-4000-8000-000000000002", "1001"]) {
    await page.goto(`/order/${bad}`);
    await expect(page.getByText("Order #0001")).toHaveCount(0);
    await expect(page.getByText(/could not be found|404/i).first()).toBeVisible();
  }
});

test("a shared link shows the logo, name and contact details", async ({ page, request }) => {
  await page.goto("/");
  const og = (p: string) => page.locator(`meta[property="og:${p}"]`);
  await expect(og("title")).toHaveAttribute("content", "Al Lateef Shinwari");
  await expect(og("description")).toHaveAttribute("content", /0303 2866112.*Gulshan e Iqbal/);
  const image = new URL((await og("image").getAttribute("content"))!);
  expect(image.hostname).not.toBe("localhost"); // chats could not load it
  const res = await request.get(image.pathname + image.search);
  expect(res.headers()["content-type"]).toBe("image/jpeg");
  expect((await res.body()).length).toBeLessThan(300_000); // WhatsApp skips big pictures
  await page.goto("/contact"); // other pages keep the picture
  await expect(og("title")).toHaveAttribute("content", /Contact Us/);
  await expect(og("image")).toHaveCount(1);
});

test("footer links open the four policy pages", async ({ page }) => {
  for (const name of [
    "Privacy Policy",
    "Terms & Conditions",
    "Refund & Cancellation Policy",
    "Cookie Policy",
  ]) {
    await page.goto("/");
    await page.locator("footer").getByRole("link", { name }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page).toHaveTitle(`${name} | Al Lateef Shinwari`);
  }
});

test("footer shows confirmed contact facts, a maps link, and no hours", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(
    footer.getByText("Gulshan e Iqbal Block 11, Karachi 75300", { exact: false }),
  ).toBeVisible();
  await expect(footer.getByRole("link", { name: "0303 2866112" })).toHaveAttribute(
    "href",
    "tel:+923032866112",
  );
  await expect(footer.getByRole("link", { name: "allateeffood@gmail.com" })).toBeVisible();
  const maps = await footer.getByRole("link", { name: "Open in Google Maps" }).getAttribute("href");
  expect(maps).toMatch(/^https:\/\/www\.google\.com\/maps\/search\//);
  await expect(footer.getByText(/hours/i)).toHaveCount(0);
});
