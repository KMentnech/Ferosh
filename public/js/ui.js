import { browserStore } from "./store.js";

export const store = browserStore();

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

export const $ = (sel, root = document) => root.querySelector(sel);

const NAV = [
  ["/", "Coffee service"],
  ["/shop.html", "Shop coffee"],
  ["/admin.html", "Owner sign-in (demo)"],
];

export function chrome(active) {
  const nav = NAV.map(([href, label]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ""}>${esc(label)}</a>`).join("");
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<div class="ribbon" role="note">Demo, not live. Nothing here takes payment or sends email.</div>
     <header class="top"><a class="brand" href="/" aria-label="This Just Brewed, home"><img src="/img/mark.png" alt="" width="36" height="52"><span>THIS JUST BREWED</span></a>
     <nav aria-label="Main">${nav}<a class="cartlink" href="/cart.html">Cart <span id="cartcount">0</span></a></nav></header>`,
  );
  document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><p>Call us: <a href="tel:910-650-2895">910-650-2895</a></p><p>Demo by Northvalley Intelligence for This Just Brewed. Atlanta, GA.</p></footer>`);
  const lines = store.get("tjb-demo-cart", []);
  $("#cartcount").textContent = String(lines.reduce((s, l) => s + l.qty, 0));
}

// Bag mock-up: simple SVG with the This Just Brewed mark, wordmark and the coffee name.
export function bagSvg(name, hue = 0) {
  const words = name.split(" ");
  const rows = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 14 && cur) {
      rows.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) rows.push(cur);
  const small = rows.length > 3;
  const text = rows.slice(0, 4).map((r, i) => `<text x="100" y="${small ? 166 + i * 16 : 178 + i * 20}" text-anchor="middle" font-family="Georgia, serif" font-size="${small ? 13 : 16}" font-weight="700" fill="#3b1f12">${esc(r)}</text>`).join("");
  const tones = ["#e9d8c4", "#e4cfb6", "#eadfcf", "#dfc8ae"];
  return `<svg viewBox="0 0 200 260" role="img" aria-label="Bag of This Just Brewed ${esc(name)}" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 28 L170 28 L184 244 L16 244 Z" fill="${tones[hue % tones.length]}" stroke="#5a2d1c" stroke-width="3"/>
    <rect x="30" y="28" width="140" height="22" fill="#5a2d1c"/>
    <image href="/img/mark.png" x="81" y="54" width="38" height="54"/>
    <text x="100" y="128" text-anchor="middle" font-family="Montserrat, system-ui, sans-serif" font-size="10" font-weight="800" fill="#5a3a2e" textLength="116" lengthAdjust="spacingAndGlyphs">THIS JUST BREWED</text>
    ${text}
    <text x="100" y="236" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#5a2d1c">12 OZ</text></svg>`;
}

export function hueOf(id) {
  return [...id].reduce((s, ch) => s + ch.charCodeAt(0), 0) % 4;
}
