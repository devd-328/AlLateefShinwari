// Test-only stand-in for the Supabase REST API so the menu can be tested before a real database exists.
// Serves FAKE fixture rows (obviously not real menu data, rule 2). Used by playwright.config.ts.
import { createServer } from "node:http";

const PORT = Number(process.env.MOCK_SUPABASE_PORT ?? 54329);

const categories = [
  {
    id: "c1",
    name: "Test Category A",
    slug: "test-category-a",
    menu_items: [
      {
        id: "i1",
        name: "Test Item Two Prices",
        description: "Fixture description.",
        image_url: null,
        model_url: null,
        spice_level: 2,
        is_veg: false,
        is_available: true,
        sort_order: 0,
        variants: [
          { id: "v1", label: "Half", price_pkr: 1200, sort_order: 0 },
          { id: "v2", label: "Full", price_pkr: 2300, sort_order: 1 },
        ],
      },
      {
        id: "i2",
        name: "Test Item Veg Unavailable",
        description: null,
        image_url: null,
        model_url: null,
        spice_level: 0,
        is_veg: true,
        is_available: false,
        sort_order: 1,
        variants: [{ id: "v3", label: "Regular", price_pkr: 450, sort_order: 0 }],
      },
    ],
  },
  {
    id: "c2",
    name: "Test Category B",
    slug: "test-category-b",
    menu_items: [
      {
        id: "i3",
        name: "Test Item B",
        description: null,
        image_url: null,
        model_url: null,
        spice_level: 1,
        is_veg: false,
        is_available: true,
        sort_order: 0,
        variants: [{ id: "v4", label: "Regular", price_pkr: 99, sort_order: 0 }],
      },
    ],
  },
  {
    // slug "beverages" feeds the cart's "Complete your meal" suggestions
    id: "c3",
    name: "Test Drinks",
    slug: "beverages",
    menu_items: [
      {
        id: "i4",
        name: "Test Drink",
        description: null,
        image_url: null,
        model_url: null,
        spice_level: 0,
        is_veg: true,
        is_available: true,
        sort_order: 0,
        variants: [{ id: "v5", label: "", price_pkr: 120, sort_order: 0 }],
      },
      {
        id: "i5",
        name: "Test Glass",
        description: null,
        image_url: null,
        model_url: null,
        spice_level: 0,
        is_veg: true,
        is_available: true,
        sort_order: 1,
        variants: [{ id: "v6", label: "", price_pkr: 5, sort_order: 0 }],
      },
    ],
  },
];

const TOKEN = "00000000-0000-4000-8000-000000000001";
const trackedOrder = {
  id: 1001,
  status: "cooking",
  total_pkr: 2300,
  created_at: "2026-01-01T12:00:00Z",
  items: [{ name: "Test Item Two Prices", label: "Full", qty: 1 }],
};

createServer((req, res) => {
  if (req.url === "/health") return res.end("ok");
  if (req.url?.startsWith("/rest/v1/categories")) {
    res.setHeader("content-type", "application/json");
    return res.end(JSON.stringify(categories));
  }
  if (req.url?.startsWith("/rest/v1/rpc/place_order")) {
    res.setHeader("content-type", "application/json");
    return res.end(JSON.stringify({ id: 1001, token: TOKEN })); // fake order
  }
  if (req.url?.startsWith("/rest/v1/rpc/order_status")) {
    res.setHeader("content-type", "application/json");
    let body = "";
    req.on("data", (c) => (body += c));
    return req.on("end", () => {
      const found = JSON.parse(body || "{}").token === TOKEN;
      res.end(found ? JSON.stringify(trackedOrder) : "null");
    });
  }
  res.statusCode = 404;
  res.end();
}).listen(PORT, () => console.log(`mock supabase on ${PORT}`));
