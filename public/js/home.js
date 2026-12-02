import { INSTALLS } from "./data.js";
import { $, chrome, esc } from "./ui.js";

chrome(document.body.dataset.active);

$("#slides").innerHTML = INSTALLS.map(
  (s, i) => `<figure class="slide" id="slide${i}"><img src="${esc(s.src)}" alt="${esc(s.caption)}"><figcaption>${esc(s.caption)}</figcaption></figure>`,
).join("");
$("#dots").innerHTML = INSTALLS.map((_, i) => `<button type="button" class="dot" data-i="${i}" aria-label="Show slide ${i + 1}"></button>`).join("");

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
  if (!paused && INSTALLS.length > 1) go((cur + 1) % INSTALLS.length);
}, 4000);
mark();
