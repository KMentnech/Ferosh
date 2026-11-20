import { SEED_INSTALLS, seedEvents } from "./data.js";
import { store } from "./ui.js";

export const EVENTS_KEY = "tjb-demo-events";
export const INSTALLS_KEY = "tjb-demo-installs";

export const loadEvents = () => store.get(EVENTS_KEY, null) ?? seedEvents();
export const loadInstalls = () => store.get(INSTALLS_KEY, null) ?? SEED_INSTALLS;
