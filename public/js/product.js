import { GRINDS } from "./data.js";
import { $, bagSvg, chrome, esc, hueOf, store } from "./ui.js";
import { CART_KEY, addLine, findCoffee, money } from "./cart.js";

chrome(document.body.dataset.active);
const coffee = findCoffee(new URLSearchParams(location.search).get("id"));
const root = $("#product");
if (!coffee) {
  root.innerHTML = '<h1>Coffee not found</h1><p><a href="/shop.html">Back to the shop</a></p>';
} else {
  document.title = `This Just Brewed ${coffee.name} (demo)`;
  root.innerHTML = `<p><a href="/shop.html">All coffee</a></p><div class="pdp"><div class="bag">${bagSvg(coffee.name, hueOf(coffee.id))}</div>
  <form id="add" class="card"><h1>This Just Brewed ${esc(coffee.name)}</h1><p>${esc(coffee.tags.join(" · "))}</p><p class="price">${money(coffee.price)} <span>12 oz bag</span></p>
  <label>Grind <select name="grind">${GRINDS.map((g) => `<option>${esc(g)}</option>`).join("")}</select></label>
  <label>Quantity <input name="qty" type="number" min="1" max="20" value="1"></label>
  <button class="btn">Add to cart</button><p id="added" role="status"></p></form></div>`;
  $("#add").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    store.set(CART_KEY, addLine(store.get(CART_KEY, []), coffee.id, f.get("grind"), f.get("qty")));
    const n = store.get(CART_KEY, []).reduce((s, l) => s + l.qty, 0);
    $("#cartcount").textContent = String(n);
    $("#added").innerHTML = 'Added. <a href="/cart.html">View cart</a>';
  });
}
