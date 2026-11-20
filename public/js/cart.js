import { COFFEES, GRINDS, SHIPPING } from "./data.js";

export const CART_KEY = "tjb-demo-cart";

export function findCoffee(id) {
  return COFFEES.find((c) => c.id === id);
}

export function lineTotal(line) {
  const coffee = findCoffee(line.id);
  return coffee ? coffee.price * line.qty : 0;
}

export function cartTotals(lines) {
  const subtotal = lines.reduce((s, l) => s + lineTotal(l), 0);
  const shipping = lines.length ? SHIPPING : 0;
  return { subtotal, shipping, total: subtotal + shipping };
}

export function addLine(lines, id, grind, qty = 1) {
  if (!findCoffee(id)) throw new Error("Unknown coffee");
  if (!GRINDS.includes(grind)) throw new Error("Unknown grind");
  const n = Math.max(1, Math.min(20, Math.floor(Number(qty)) || 1));
  const next = lines.map((l) => ({ ...l }));
  const hit = next.find((l) => l.id === id && l.grind === grind);
  if (hit) hit.qty = Math.min(20, hit.qty + n);
  else next.push({ id, grind, qty: n });
  return next;
}

export function setQty(lines, index, qty) {
  const n = Math.floor(Number(qty)) || 0;
  const next = lines.map((l) => ({ ...l }));
  if (n <= 0) next.splice(index, 1);
  else if (next[index]) next[index].qty = Math.min(20, n);
  return next;
}

export const money = (n) => `$${n.toFixed(2)}`;
