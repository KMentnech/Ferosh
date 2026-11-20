import { $, chrome, esc, store } from "./ui.js";
import { ORDER_KEY, handoffText } from "./orders.js";
import { money } from "./cart.js";

chrome(document.body.dataset.active);
const order = store.get(ORDER_KEY, null);
const root = $("#confirm");
if (!order) {
  root.innerHTML = '<h1>No order yet</h1><p><a href="/shop.html">Shop coffee</a></p>';
} else {
  root.innerHTML = `<h1>Order placed (demo)</h1>
  <p class="lead">Thank you, ${esc(order.customer.name)}. Order <strong>${esc(order.id)}</strong>, total ${money(order.totals.total)}. No payment was taken and no email was sent.</p>
  <h2>How it ships: the drop-ship flow</h2>
  <ol class="flow" aria-label="Drop-ship flow"><li>Customer orders on the This Just Brewed site</li><li>The order goes to our partner roaster</li><li>The roaster roasts, packs under our label and ships</li><li>Tracking goes back to the customer</li></ol>
  <h2>What our roaster receives</h2>
  <p class="note">A preview of the message, shown exactly as it would be sent.</p>
  <pre id="handoff" class="mail">${esc(handoffText(order))}</pre>
  <a class="btn" href="/shop.html">Back to the shop</a>`;
}
