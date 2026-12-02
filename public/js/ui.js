export function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

export const $ = (sel, root = document) => root.querySelector(sel);

export const NAV = [
  ["/coffee-machines/", "Machines"],
  ["/coffee-services/", "Services"],
  ["/gourmet-coffee/", "Coffee"],
  ["/office-coffee-machine-faq/", "FAQ"],
  ["/free-trial/", "Free trial"],
  ["/contact/", "Contact"],
  ["/shop/", "Shop"],
];

export function chrome(active) {
  const nav = NAV.map(([href, label]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ""}>${esc(label)}</a>`).join("");
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<header class="top"><a class="brand" href="/" aria-label="This Just Brewed, home"><img src="/img/mark.png" alt="" width="36" height="52"><span>THIS JUST BREWED</span></a>
     <nav aria-label="Main">${nav}</nav></header>`,
  );
  document.body.insertAdjacentHTML(
    "beforeend",
    `<footer class="foot"><p>This Just Brewed &middot; Atlanta, GA &middot; <a href="tel:910-650-2895">910-650-2895</a></p><p><a href="/privacy-policy/">Privacy</a> &middot; <a href="/policy-cookies/">Cookies</a> &middot; <a href="/policy-terms-of-use/">Terms of use</a></p></footer>`,
  );
}
