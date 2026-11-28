// Owner menu transcribed from menu/menu1-4.jpg (2026-11-23). Used when Supabase is not configured (lib/menu.ts).
// Two-price rows are labelled Half / Full: [ASSUMED] (brain/13 K004). Spice, veg and descriptions are not on the sheets.
import type { MenuCategory } from "./menu-types";

type Row = [name: string, ...prices: number[]];

const CATEGORIES: { name: string; slug: string; photo?: string; rows: Row[] }[] = [
  {
    name: "Al Lateef Special",
    slug: "al-lateef-special",
    photo: "al-lateef-special",
    rows: [
      ["Reshmi Paneer Handi", 1600, 3000],
      ["Desi Shahi Handi Boneless", 1600, 3000],
      ["Balochi Tikka", 1100, 2000],
      ["Chicken Shinwari", 1200, 2200],
      ["Shapater Platter", 1600, 3000],
      ["Lebanese Boti", 800, 1500],
      ["Rabri Kunafa", 1100],
    ],
  },
  {
    name: "Karahi",
    slug: "karahi",
    photo: "karahi",
    rows: [
      ["Chicken Shinwari Karahi", 1200, 2300],
      ["Chicken Boneless Karahi", 1300, 2500],
      ["Chicken Regular Karahi", 1300, 2300],
      ["Chicken White Karahi", 1350, 2600],
      ["Chicken Cheese Karahi", 1500, 2800],
      ["Chicken Balochi Tikka", 1100, 2000],
    ],
  },
  {
    name: "Mutton",
    slug: "mutton",
    photo: "mutton",
    rows: [
      ["Shinwari Karahi", 1800, 3500],
      ["Regular Karahi", 1800, 3500],
      ["White Karahi", 1900, 3600],
      ["Brain Masala", 900],
    ],
  },
  {
    name: "Handi",
    slug: "handi",
    photo: "handi",
    rows: [
      ["Chicken Reshmi Paneer Handi", 1600, 3000],
      ["Chicken Makhni Handi", 1600, 3000],
      ["Chicken Desi Shahi Handi", 1600, 3000],
    ],
  },
  {
    name: "BBQ",
    slug: "bbq",
    photo: "bbq",
    rows: [
      ["Chest Tikka", 450],
      ["Leg Tikka", 400],
      ["Malai Tikka Leg", 450],
      ["Malai Tikka Chest", 500],
      ["Malai Boti", 700],
      ["Chicken Boti", 650],
      ["Labnani Boti", 800],
      ["Beef Boti", 800],
    ],
  },
  {
    name: "Tandoor",
    slug: "tandoor",
    photo: "tandoor",
    rows: [
      ["Plain Naan", 30],
      ["Garlic Naan", 80],
      ["Roghni Naan", 70],
      ["Chapati", 25],
      ["Paratha", 110],
    ],
  },
  {
    name: "Rolls",
    slug: "rolls",
    rows: [
      ["Chicken Chatni Roll", 220],
      ["Chicken Malai Boti Roll", 250],
      ["Chicken Mayo Roll", 250],
      ["Chicken Crispy Roll", 270],
      ["Beef Boti Roll", 250],
      ["Beef Chatni Roll", 250],
      ["Beef Mayo Roll", 300],
    ],
  },
  {
    name: "Fast Food",
    slug: "fast-food",
    photo: "fast-food",
    rows: [
      ["Zinger Burger", 350],
      ["Zinger Cheese Burger", 420],
      ["Jumbo Zinger Burger", 700],
      ["Chicken Burger", 350],
      ["Beef Burger", 400],
      ["Beef Cheese Burger", 520],
    ],
  },
  {
    name: "Broast",
    slug: "broast",
    photo: "broast",
    rows: [
      ["Leg Broast", 400],
      ["Chest Broast", 480],
      ["Masala Leg Broast", 450],
      ["Masala Chest Broast", 500],
      ["Mayo Leg Broast", 500],
      ["Mayo Chest Broast", 600],
    ],
  },
  {
    name: "Sandwiches",
    slug: "sandwiches",
    photo: "sandwiches",
    rows: [
      ["Club Sandwich", 400],
      ["Chicken Sandwich", 350],
      ["Crispy Sandwich", 400],
    ],
  },
  {
    name: "Starters",
    slug: "starters",
    photo: "starters",
    rows: [
      ["Plain Fries", 150],
      ["Masala Fries", 150],
      ["Mayo Fries", 200],
      ["Cheese Fries", 300],
      ["Chicken Cheese Fries", 350],
    ],
  },
  {
    // The sheet lists these under a second "Beverage" heading; grouped as sides here [ASSUMED].
    name: "Raita & Salad",
    slug: "raita-salad",
    rows: [
      ["Raita", 80],
      ["Salad", 80],
    ],
  },
  {
    name: "Desserts",
    slug: "desserts",
    photo: "desserts",
    rows: [
      ["Creamy Kunafa", 800],
      ["Cheese Kunafa", 900],
      ["Rabri Kunafa", 1100],
    ],
  },
  {
    name: "Beverages",
    slug: "beverages",
    rows: [
      ["Small Water", 70],
      ["Large Water", 130],
      ["1 Liter Cold Drink", 180],
      ["1.5 Liter Cold Drink", 230],
      ["345 ml Drink", 90],
      ["Disposable Glass", 5],
    ],
  },
];

// Per-item photos (D044): Pexels stock, close matches, not the restaurant's own dishes.
// First matching rule wins; null means no photo (the category photo still shows in its header).
const PHOTO_RULES: [RegExp, string | null][] = [
  [/glass/, null],
  [/brain/, "brain-masala"],
  [/cold drink/, "cold-drink"],
  [/ml drink/, "drink-can"],
  [/paneer/, "paneer-handi"],
  [/makhni/, "makhni-handi"],
  [/shahi/, "chicken-handi"],
  [/white karahi/, "white-karahi"],
  [/karahi|^chicken shinwari$/, "chicken-karahi"],
  [/balochi|chest tikka|leg tikka/, "chicken-tikka"],
  [/platter/, "bbq-platter"],
  [/lebanese|labnani/, "shish-tawook"],
  [/kunafa/, "kunafa"],
  [/beef .*roll/, "beef-roll"],
  [/roll/, "chicken-roll"],
  [/malai/, "malai-tikka"],
  [/chicken boti/, "chicken-boti"],
  [/beef boti/, "beef-boti"],
  [/plain naan/, "naan"],
  [/garlic naan/, "garlic-naan"],
  [/roghni/, "roghni-naan"],
  [/chapati/, "chapati"],
  [/paratha/, "paratha"],
  [/zinger/, "zinger-burger"],
  [/cheese burger/, "cheese-burger"],
  [/chicken burger/, "chicken-burger"],
  [/beef burger/, "beef-burger"],
  [/broast/, "broast"],
  [/club/, "club-sandwich"],
  [/sandwich/, "chicken-sandwich"],
  [/cheese fries/, "cheese-fries"],
  [/masala fries/, "masala-fries"],
  [/fries/, "fries"],
  [/raita/, "raita"],
  [/salad/, "salad"],
  [/water/, "water"],
];

export function itemPhoto(slug: string, name: string): string | null {
  const n = name.toLowerCase();
  // Mutton names ("Regular Karahi") say nothing about the meat, so the category decides.
  const photo =
    slug === "mutton" && /karahi/.test(n) && !/white/.test(n)
      ? "mutton-karahi"
      : PHOTO_RULES.find(([re]) => re.test(n))?.[1];
  return photo ? `/images/menu/items/${photo}.webp` : null;
}

export const STATIC_MENU: MenuCategory[] = CATEGORIES.map((c) => ({
  id: c.slug,
  name: c.name,
  slug: c.slug,
  image_url: c.photo ? `/images/menu/${c.photo}.jpg` : null,
  items: c.rows.map(([name, ...prices], i) => ({
    id: `${c.slug}-${i}`,
    name,
    description: null,
    image_url: itemPhoto(c.slug, name),
    model_url: null,
    spice_level: 0,
    is_veg: false,
    is_available: true,
    variants: prices.map((price_pkr, j) => ({
      id: `${c.slug}-${i}-${j}`,
      label: prices.length === 1 ? "" : j === 0 ? "Half" : "Full",
      price_pkr,
    })),
  })),
}));
