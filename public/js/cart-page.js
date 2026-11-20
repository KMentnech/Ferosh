import { $, chrome, esc, store } from "./ui.js";
import { CART_KEY, cartTotals, findCoffee, lineTotal, money, setQty } from "./cart.js";

chrome(document.body.dataset.active);

function render() {
  const lines = store.get(CART_KEY, []);
  const root = $("#cart");
  if (!lines.length) {
    root.innerHTML = '<p>Your cart is empty.</p><a class="btn" href="/shop.html">Shop coffee</a>';
    return;
  }
  const t = cartTotals(lines);
  root.innerHTML = `<ul class="lines">${lines
    .map((l, i) => `<li class="card"><div><strong>This Just Brewed ${esc(findCoffee(l.id).name)}</strong><br>12 oz, ${esc(l.grind)}</div><input aria-label="Quantity" type="number" min="0" max="20" value="${l.qty}" data-i="${i}"><span>${money(lineTotal(l))}</span></li>`)
    .join("")}</ul>
  <dl class="totals"><dt>Subtotal</dt><dd>${money(t.subtotal)}</dd><dt>Shipping (flat, demo)</dt><dd>${money(t.shipping)}</dd><dt>Total</dt><dd id="total">${money(t.total)}</dd></dl>
  <a class="btn" href="/checkout.html">Checkout</a>`;
}
$("#cart").addEventListener("change", (e) => {
  if (e.target.dataset.i === undefined) return;
  store.set(CART_KEY, setQty(store.get(CART_KEY, []), Number(e.target.dataset.i), e.target.value));
  render();
  $("#cartcount").textContent = String(store.get(CART_KEY, []).reduce((s, l) => s + l.qty, 0));
});
render();
