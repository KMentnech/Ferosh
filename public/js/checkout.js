import { $, chrome, esc, store } from "./ui.js";
import { CART_KEY, cartTotals, findCoffee, money } from "./cart.js";
import { ORDER_KEY, buildOrder } from "./orders.js";

chrome(document.body.dataset.active);
const lines = store.get(CART_KEY, []);
if (!lines.length) {
  $("#summary").innerHTML = '<p>Your cart is empty.</p><a class="btn" href="/shop.html">Shop coffee</a>';
  $("#form").hidden = true;
} else {
  $("#summary").innerHTML = `<ul class="plain">${lines.map((l) => `<li>${l.qty} x This Just Brewed ${esc(findCoffee(l.id).name)}, 12 oz, ${esc(l.grind)}</li>`).join("")}</ul><p><strong>Total ${money(cartTotals(lines).total)}</strong> (demo, nothing is charged)</p>`;
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      const seq = 1001 + Number(store.get("tjb-demo-seq", 0));
      const order = buildOrder(lines, Object.fromEntries(new FormData(e.target)), new Date(), seq);
      store.set("tjb-demo-seq", seq - 1000);
      store.set(ORDER_KEY, order);
      store.remove(CART_KEY);
      location.href = "/handoff.html";
    } catch (err) {
      $("#err").textContent = err.message;
    }
  });
}
