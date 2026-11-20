import { iso } from "./data.js";

export function validateEvent(e) {
  const name = String(e.name || "").trim();
  const place = String(e.place || "").trim();
  if (!name) throw new Error("Event name is required");
  if (!place) throw new Error("Place is required");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) throw new Error("Date is required");
  if (!/^\d{2}:\d{2}$/.test(e.from || "")) throw new Error("Start time is required");
  if (!/^\d{2}:\d{2}$/.test(e.to || "")) throw new Error("End time is required");
  return { name, place, date: e.date, from: e.from, to: e.to, photo: e.photo || "" };
}

export const todaysEvents = (events, now = new Date()) => events.filter((e) => e.date === iso(now));

export function upcomingEvents(events, now = new Date()) {
  const today = iso(now);
  return events.filter((e) => e.date >= today).sort((a, b) => (a.date + a.from).localeCompare(b.date + b.from));
}

export function formatTime(t) {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export function formatDate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export const todayBannerText = (e) => `Find us today at ${e.place}, from ${formatTime(e.from)} to ${formatTime(e.to)}`;
