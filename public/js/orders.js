import { SIZE } from "./data.js";
import { cartTotals, findCoffee } from "./cart.js";

export const ORDER_KEY = "tjb-demo-last-order";

export function validateCustomer(c) {
  const out = {
    name: String(c.name || "").trim(),
    email: String(c.email || "").trim(),
    address: String(c.address || "").trim(),
    city: String(c.city || "").trim(),
    state: String(c.state || "").trim(),
    zip: String(c.zip || "").trim(),
  };
  if (!out.name) throw new Error("Name is required");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.email)) throw new Error("A valid email is required");
  if (!out.address || !out.city || !out.state || !out.zip) throw new Error("Full ship-to address is required");
  return out;
}

export function buildOrder(lines, customer, now = new Date(), seq = 1001) {
  if (!lines.length) throw new Error("Cart is empty");
  const items = lines.map((l) => {
    const coffee = findCoffee(l.id);
    return { name: `This Just Brewed ${coffee.name}`, roasterName: coffee.name, grind: l.grind, size: SIZE, qty: l.qty, price: coffee.price };
  });
  return { id: `TJB-DEMO-${seq}`, placedAt: now.toISOString(), customer: validateCustomer(customer), items, totals: cartTotals(lines) };
}

// What the roaster receives: the same text is shown on screen and would be the body of the email/webhook.
export function handoffText(order) {
  const c = order.customer;
  const lines = [
    `To: orders@roaster.example (demo)`,
    `Subject: Drop-ship order ${order.id} for This Just Brewed`,
    ``,
    `Order id: ${order.id}`,
    `Roast and pack:`,
    ...order.items.map((i) => `  ${i.qty} x ${i.roasterName}, ${i.size}, ${i.grind}`),
    ``,
    `Ship to:`,
    `  ${c.name}`,
    `  ${c.address}`,
    `  ${c.city}, ${c.state} ${c.zip}`,
    ``,
    `Packing: pack with the This Just Brewed label (no roaster branding on the customer's parcel).`,
    `When shipped: reply to this email with the carrier and tracking number. We pass it to the customer.`,
  ];
  return lines.join("\n");
}
