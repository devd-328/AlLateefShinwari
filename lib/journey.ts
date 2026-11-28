// Scroll journey stops (brain/08 S2). Dish names are the owner's stop list; one-line copy is [ASSUMED], built only from items on the owner menu (15-CONTENT).
export const JOURNEY_STOPS = [
  {
    key: "karahi",
    name: "Karahi",
    line: "Chicken and mutton karahi, served half or full.",
    photo: "/images/journey-karahi.jpg",
    menu: "karahi", // menu category slug the card links to
  },
  {
    key: "tikka",
    name: "BBQ Tikka",
    line: "Chest, leg and malai tikka, plus boti, off the grill.",
    photo: "/images/journey-tikka.jpg",
    menu: "bbq", // menu category slug the card links to
  },
  {
    key: "naan",
    name: "Tandoor Naan",
    line: "Plain, garlic and roghni naan, fresh from the tandoor.",
    photo: "/images/journey-naan.jpg",
    menu: "tandoor", // menu category slug the card links to
  },
  {
    key: "kunafa",
    name: "Kunafa",
    line: "Creamy, cheese and rabri kunafa to finish.",
    photo: "/images/journey-kunafa.jpg",
    menu: "desserts", // menu category slug the card links to
  },
] as const;
