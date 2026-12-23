/* Subscription state, persisted to localStorage. */
(function (ns) {
  const STORAGE_KEY = "ai-spend-ledger:v1";

  function isValid(item) {
    return (
      item !== null &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      typeof item.name === "string" &&
      typeof item.cost === "number" &&
      (item.cycle === "monthly" || item.cycle === "yearly") &&
      typeof item.renews === "string" &&
      (item.status === "active" || item.status === "idle")
    );
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(isValid) : null;
    } catch (error) {
      return null;
    }
  }

  function save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* Storage can be unavailable (private mode, quota). The app still works in memory. */
    }
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "sub-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  function createStore() {
    let state = load() || ns.createSeed();
    const listeners = new Set();

    function commit(next) {
      state = next;
      save(state);
      listeners.forEach((listener) => listener(state));
    }

    // Another tab or page changed the saved list: pick it up without writing it back.
    window.addEventListener("storage", (event) => {
      if (event.key !== null && event.key !== STORAGE_KEY) return;
      state = load() || ns.createSeed();
      listeners.forEach((listener) => listener(state));
    });

    return {
      getState: () => state,
      subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
      add(values) {
        commit(
          state.concat({
            id: createId(),
            name: values.name.trim(),
            category: values.category,
            cost: values.cost,
            cycle: values.cycle,
            renews: values.renews,
            status: "active",
          }),
        );
      },
      remove(id) {
        commit(state.filter((item) => item.id !== id));
      },
      toggle(id) {
        commit(
          state.map((item) =>
            item.id === id ? Object.assign({}, item, { status: item.status === "active" ? "idle" : "active" }) : item,
          ),
        );
      },
      reset() {
        commit(ns.createSeed());
      },
      clear() {
        commit([]);
      },
    };
  }

  ns.store = createStore();
})((window.AISpend = window.AISpend || {}));
