import { describe, it, expect } from "vitest";
import { COFFEES } from "../public/js/data.js";
import { addLine, cartTotals, lineTotal, setQty } from "../public/js/cart.js";
import { buildOrder, handoffText } from "../public/js/orders.js";
import { formatTime, todayBannerText, todaysEvents, upcomingEvents, validateEvent } from "../public/js/events.js";
import { createStore } from "../public/js/store.js";

const cust = { name: "Pat Sample", email: "pat@example.com", address: "1 Demo St", city: "Atlanta", state: "GA", zip: "30303" };
const NOW = new Date(2026, 10, 20, 9, 30);

describe("cart", () => {
  it("has the 15 coffees", () => expect(COFFEES).toHaveLength(15));
  it("totals with flat shipping and merges identical lines", () => {
    let l = addLine([], "house-blend", "Whole bean", 2);
    l = addLine(l, "house-blend", "Whole bean", 1);
    l = addLine(l, "ethiopia", "Ground, drip", 1);
    expect(l).toHaveLength(2);
    expect(lineTotal(l[0])).toBe(60);
    expect(cartTotals(l)).toEqual({ subtotal: 86, shipping: 6, total: 92 });
  });
  it("empty cart has no shipping; setQty 0 removes", () => {
    expect(cartTotals([]).total).toBe(0);
    expect(setQty(addLine([], "house-blend", "Whole bean"), 0, 0)).toEqual([]);
  });
  it("rejects unknown coffee or grind", () => {
    expect(() => addLine([], "nope", "Whole bean")).toThrow();
    expect(() => addLine([], "house-blend", "Turkish")).toThrow();
  });
});

describe("drop-ship hand-off", () => {
  const order = buildOrder(addLine([], "brazil-cerrado", "Ground, French press", 2), cust, NOW, 1007);
  it("builds the order with our label names", () => {
    expect(order.id).toBe("TJB-DEMO-1007");
    expect(order.items[0].name).toBe("This Just Brewed Brazil Cerrado");
    expect(order.totals.total).toBe(46);
  });
  it("renders what the roaster receives", () => {
    const t = handoffText(order);
    expect(t).toContain("Order id: TJB-DEMO-1007");
    expect(t).toContain("2 x Brazil Cerrado, 12 oz, Ground, French press");
    expect(t).toContain("1 Demo St");
    expect(t).toContain("This Just Brewed label");
    expect(t).toContain("tracking number");
  });
  it("rejects an empty cart and a bad email", () => {
    expect(() => buildOrder([], cust)).toThrow();
    expect(() => buildOrder(addLine([], "house-blend", "Whole bean"), { ...cust, email: "x" })).toThrow();
  });
});

describe("events", () => {
  const ev = (id, date, from = "09:00") => ({ id, name: id, place: "Somewhere", date, from, to: "12:00" });
  const list = [ev("past", "2026-11-19"), ev("today", "2026-11-20"), ev("later", "2026-11-25"), ev("soon", "2026-11-22")];
  it("finds today's events only", () => expect(todaysEvents(list, NOW).map((e) => e.id)).toEqual(["today"]));
  it("lists upcoming, sorted, without the past", () => expect(upcomingEvents(list, NOW).map((e) => e.id)).toEqual(["today", "soon", "later"]));
  it("writes the banner", () => expect(todayBannerText({ place: "Ponce City Market", from: "09:00", to: "13:30" })).toBe("Find us today at Ponce City Market, from 9:00 AM to 1:30 PM"));
  it("formats noon and midnight", () => {
    expect(formatTime("12:00")).toBe("12:00 PM");
    expect(formatTime("00:05")).toBe("12:05 AM");
  });
  it("validates required fields", () => {
    expect(() => validateEvent({ name: "", place: "x", date: "2026-11-20", from: "09:00", to: "10:00" })).toThrow();
    expect(validateEvent({ name: " A ", place: "B", date: "2026-11-20", from: "09:00", to: "10:00" }).name).toBe("A");
  });
});

describe("store", () => {
  it("round-trips and survives bad JSON", () => {
    const m = new Map();
    const s = createStore({ getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) });
    s.set("a", { x: 1 });
    expect(s.get("a")).toEqual({ x: 1 });
    m.set("b", "{bad");
    expect(s.get("b", 5)).toBe(5);
  });
});
