import { $, chrome, esc, store } from "./ui.js";
import { EVENTS_KEY, INSTALLS_KEY, loadEvents, loadInstalls } from "./data-store.js";
import { formatDate, formatTime, validateEvent } from "./events.js";

chrome(document.body.dataset.active);
const root = $("#admin");
const MAX = 480;

function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.size) return resolve("");
    const r = new FileReader();
    r.onerror = () => reject(new Error("Could not read the photo"));
    r.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("That file is not an image"));
      img.onload = () => {
        const k = Math.min(1, MAX / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.src = String(r.result);
    };
    r.readAsDataURL(file);
  });
}

function signin() {
  root.innerHTML = `<form id="si" class="card form"><p class="note">Demo only: there is no real sign-in. Any input works. The live site would use a real, protected sign-in.</p>
  <label>Email <input name="e" type="email"></label><label>Password <input name="p" type="password"></label><button class="btn">Sign in (demo)</button></form>`;
  $("#si").addEventListener("submit", (e) => {
    e.preventDefault();
    store.set("tjb-demo-admin", true);
    panel();
  });
}

function panel() {
  const events = loadEvents();
  const installs = loadInstalls();
  root.innerHTML = `<p class="note">Signed in (demo). Changes are saved in this browser only. <button type="button" id="out" class="link">Sign out</button></p>
  <section><h2>Add an event</h2><form id="ev" class="card form"><label>Name <input name="name"></label><label>Place <input name="place"></label><label>Date <input name="date" type="date"></label><label>From <input name="from" type="time"></label><label>To <input name="to" type="time"></label><label>Photo (optional) <input name="photo" type="file" accept="image/*"></label><p id="evmsg" class="err" role="alert"></p><button class="btn">Add event</button></form>
  <ul class="events" id="evlist">${events.map((e) => `<li class="card"><div><strong>${esc(e.name)}</strong>${e.sample ? ' <span class="tag">sample</span>' : ""}<br>${esc(e.place)}<br>${esc(formatDate(e.date))}, ${esc(formatTime(e.from))} to ${esc(formatTime(e.to))}</div><button type="button" class="link" data-del-ev="${esc(e.id)}">Remove</button></li>`).join("")}</ul></section>
  <section><h2>Add an install to the slideshow</h2><form id="in" class="card form"><label>Photo <input name="photo" type="file" accept="image/*"></label><label>Caption <input name="caption" placeholder="Set up at a car dealership"></label><p id="inmsg" class="err" role="alert"></p><button class="btn">Add to slideshow</button></form>
  <ul class="events" id="inlist">${installs.map((s) => `<li class="card"><img src="${esc(s.src)}" alt="" width="96" height="64"><div>${esc(s.caption)}${s.sample ? ' <span class="tag">sample</span>' : ""}</div><button type="button" class="link" data-del-in="${esc(s.id)}">Remove</button></li>`).join("")}</ul></section>`;
  $("#out").addEventListener("click", () => {
    store.remove("tjb-demo-admin");
    signin();
  });
  $("#ev").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const f = new FormData(e.target);
      const ev = validateEvent(Object.fromEntries(f));
      ev.photo = await readImage(f.get("photo"));
      ev.id = `e${Date.now()}`;
      store.set(EVENTS_KEY, [...loadEvents(), ev]);
      panel();
    } catch (err) {
      $("#evmsg").textContent = err.message;
    }
  });
  $("#in").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const f = new FormData(e.target);
      const caption = String(f.get("caption") || "").trim();
      if (!caption) throw new Error("A caption is required");
      if (!f.get("photo") || !f.get("photo").size) throw new Error("Choose a photo");
      const src = await readImage(f.get("photo"));
      store.set(INSTALLS_KEY, [...loadInstalls(), { id: `i${Date.now()}`, src, caption, sample: false }]);
      panel();
    } catch (err) {
      $("#inmsg").textContent = err.message;
    }
  });
}

root.addEventListener("click", (e) => {
  if (e.target.dataset.delEv) store.set(EVENTS_KEY, loadEvents().filter((x) => x.id !== e.target.dataset.delEv));
  if (e.target.dataset.delIn) store.set(INSTALLS_KEY, loadInstalls().filter((x) => x.id !== e.target.dataset.delIn));
  if (e.target.dataset.delEv || e.target.dataset.delIn) panel();
});

if (store.get("tjb-demo-admin", false)) panel();
else signin();
