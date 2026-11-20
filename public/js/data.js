// Demo data. Generic origin names and neutral This Just Brewed blend names; the roast/type line is a plain tag.
export const SIZE = "12 oz";
export const GRINDS = ["Whole bean", "Ground, drip", "Ground, French press"];
export const SHIPPING = 6;

const c = (id, name, price, tags) => ({ id, name, price, tags });
export const COFFEES = [
  c("house-blend", "House Blend", 20, ["Blend"]),
  c("brazil-cerrado", "Brazil Cerrado", 20, ["Single origin", "Dark roast"]),
  c("colombia", "Colombia", 27, ["Single origin", "Light roast"]),
  c("morning-blend", "Morning Blend", 20, ["Blend"]),
  c("espresso-blend", "Espresso Blend", 20, ["Blend", "Espresso"]),
  c("decaf", "Decaf", 25, ["Decaf"]),
  c("dark-roast-blend", "Dark Roast Blend", 20, ["Blend", "Dark roast"]),
  c("sumatra-mandheling", "Sumatra Mandheling", 22, ["Single origin", "Dark roast"]),
  c("holiday-blend", "Holiday Blend", 22, ["Blend"]),
  c("evening-blend", "Evening Blend", 22, ["Blend"]),
  c("guatemala-huehuetenango", "Guatemala Huehuetenango", 24, ["Single origin", "Light roast"]),
  c("peru", "Peru", 22, ["Single origin", "Light roast"]),
  c("honduras", "Honduras", 22, ["Single origin", "Light roast"]),
  c("ethiopia", "Ethiopia", 26, ["Single origin", "Light roast"]),
  c("coffee-subscription", "Coffee subscription (demo)", 22, ["Subscription (demo)"]),
];

export const ROASTER = "our roaster";
export const PHONE = "910-650-2895";

// Photos are the machine pictures already on getthisjustbrewed.com. Captions are SAMPLES for the demo.
export const SEED_INSTALLS = [
  { id: "i1", src: "/img/m325.jpg", caption: "Set up at a car dealership", sample: true },
  { id: "i2", src: "/img/m550.png", caption: "Break room, 50-person office", sample: true },
  { id: "i3", src: "/img/m3503.png", caption: "Lobby coffee bar", sample: true },
  { id: "i4", src: "/img/m125.png", caption: "Tabletop unit in a small clinic", sample: true },
];

export const REVIEWS = [
  { who: "Office manager, Marietta", text: "Sample review: the weekly service means I never think about the machine." },
  { who: "Dealership GM, Atlanta", text: "Sample review: customers in the waiting area comment on the coffee every day." },
  { who: "Practice administrator, Roswell", text: "Sample review: setup took an afternoon and the team loved it." },
  { who: "Operations lead, Alpharetta", text: "Sample review: fresh beans, clean machine, no equipment to buy." },
  { who: "Property manager, Decatur", text: "Sample review: the lobby bar made our tenants notice the building." },
];

export function seedEvents(now = new Date()) {
  const d = (n) => iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + n));
  return [
    { id: "e1", name: "Coffee tasting pop-up", place: "Sample location: Ponce City Market", date: d(3), from: "09:00", to: "12:00", photo: "", sample: true },
    { id: "e2", name: "Open house with free samples", place: "Sample location: Marietta Square", date: d(10), from: "10:00", to: "14:00", photo: "", sample: true },
  ];
}

export function iso(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
