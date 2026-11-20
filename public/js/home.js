import { REVIEWS } from "./data.js";
import { $, chrome, esc } from "./ui.js";
import { loadEvents, loadInstalls } from "./data-store.js";
import { formatDate, formatTime, todayBannerText, todaysEvents, upcomingEvents } from "./events.js";

chrome(document.body.dataset.active);

const events = loadEvents();
$("#today").innerHTML = todaysEvents(events)
  .map((e) => `<div class="today" role="status">${esc(todayBannerText(e))}</div>`)
  .join("");

const up = upcomingEvents(events);
$("#events").innerHTML = up.length
  ? up.map((e) => `<li class="card">${e.photo ? `<img src="${esc(e.photo)}" alt="" width="96" height="96">` : ""}<div><strong>${esc(e.name)}</strong>${e.sample ? ' <span class="tag">sample</span>' : ""}<br>${esc(e.place)}<br>${esc(formatDate(e.date))}, ${esc(formatTime(e.from))} to ${esc(formatTime(e.to))}</div></li>`).join("")
  : "<li>No events scheduled right now.</li>";

const installs = loadInstalls();
$("#slides").innerHTML = installs
  .map((s, i) => `<figure class="slide" id="slide${i}"><img src="${esc(s.src)}" alt="${esc(s.caption)}"><figcaption>${esc(s.caption)}${s.sample ? ' <span class="tag">sample</span>' : ""}</figcaption></figure>`)
  .join("");
$("#dots").innerHTML = installs.map((_, i) => `<button type="button" class="dot" data-i="${i}" aria-label="Show slide ${i + 1}"></button>`).join("");

const slides = $("#slides");
const step = () => slides.firstElementChild.getBoundingClientRect().width;
const go = (i) => slides.scrollTo({ left: i * step(), behavior: "smooth" });
let cur = 0;
const mark = () => {
  cur = Math.round(slides.scrollLeft / step());
  document.querySelectorAll(".dot").forEach((d, i) => d.setAttribute("aria-current", String(i === cur)));
};
slides.addEventListener("scroll", mark, { passive: true });
$("#dots").addEventListener("click", (e) => {
  if (e.target.dataset.i) go(Number(e.target.dataset.i));
});
let paused = false;
slides.addEventListener("pointerdown", () => (paused = true));
slides.addEventListener("pointerup", () => setTimeout(() => (paused = false), 6000));
setInterval(() => {
  if (!paused && installs.length > 1) go((cur + 1) % installs.length);
}, 4000);
mark();

$("#reviews").innerHTML = REVIEWS.map((r) => `<blockquote class="review"><p>${esc(r.text)}</p><footer>${esc(r.who)}</footer></blockquote>`).join("");

$("#trial").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#trialmsg").textContent = "Demo: thank you. In the live site this would reach Keith's inbox. Nothing was sent.";
});
