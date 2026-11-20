// Tiny JSON store over any localStorage-like backend (injectable for tests).
export function createStore(backend) {
  return {
    get(key, fallback) {
      try {
        const raw = backend.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      backend.setItem(key, JSON.stringify(value));
    },
    remove(key) {
      backend.removeItem(key);
    },
  };
}

export function browserStore() {
  try {
    return createStore(localStorage);
  } catch {
    const m = new Map();
    return createStore({ getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) });
  }
}
