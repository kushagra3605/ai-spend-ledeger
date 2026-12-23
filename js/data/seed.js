(function (ns) {
  /** Sample data shown on first visit. Renewal dates are relative to today. */
  ns.createSeed = function createSeed() {
    const add = ns.dates.addDays;
    return [
      { id: "seed-1", name: "Claude Pro", category: "assistant", cost: 20, cycle: "monthly", renews: add(9), status: "active" },
      { id: "seed-2", name: "ChatGPT Plus", category: "assistant", cost: 20, cycle: "monthly", renews: add(21), status: "active" },
      { id: "seed-3", name: "Midjourney", category: "image", cost: 30, cycle: "monthly", renews: add(4), status: "idle" },
      { id: "seed-4", name: "GitHub Copilot", category: "code", cost: 10, cycle: "monthly", renews: add(16), status: "active" },
      { id: "seed-5", name: "ElevenLabs", category: "audio", cost: 99, cycle: "yearly", renews: add(240), status: "idle" },
    ];
  };
})((window.AISpend = window.AISpend || {}));
