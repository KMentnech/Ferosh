import { COFFEES } from "./data.js";
import { $, bagSvg, chrome, esc, hueOf } from "./ui.js";
import { money } from "./cart.js";

chrome(document.body.dataset.active);
$("#grid").innerHTML = COFFEES.map(
  (c) => `<a class="card prod" href="/product.html?id=${esc(c.id)}">${bagSvg(c.name, hueOf(c.id))}<h2>This Just Brewed ${esc(c.name)}</h2><p>${esc(c.tags.join(" · "))}</p><p class="price">${money(c.price)} <span>12 oz</span></p></a>`,
).join("");
