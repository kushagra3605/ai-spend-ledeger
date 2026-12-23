(function (ns) {
  /** Cost of a subscription normalised to a month. */
  function monthlyCost(subscription) {
    return subscription.cycle === "yearly" ? subscription.cost / 12 : subscription.cost;
  }

  function sumMonthly(subscriptions) {
    return subscriptions.reduce((total, item) => total + monthlyCost(item), 0);
  }

  /** Totals and per-category breakdown. */
  function summarize(subscriptions) {
    const monthly = sumMonthly(subscriptions);
    const idle = subscriptions.filter((item) => item.status === "idle");

    const totals = new Map();
    for (const item of subscriptions) {
      totals.set(item.category, (totals.get(item.category) || 0) + monthlyCost(item));
    }

    const byCategory = Array.from(totals.entries())
      .map(([id, amount]) => ({ id, amount, share: monthly > 0 ? amount / monthly : 0 }))
      .sort((a, b) => b.amount - a.amount);

    return {
      count: subscriptions.length,
      monthly,
      yearly: monthly * 12,
      idleCount: idle.length,
      idleMonthly: sumMonthly(idle),
      byCategory,
    };
  }

  /** The next `limit` renewals that haven't passed yet, soonest first. */
  function upcoming(subscriptions, limit) {
    return subscriptions
      .map((sub) => ({ sub, days: ns.dates.daysUntil(sub.renews) }))
      .filter((entry) => entry.days >= 0)
      .sort((a, b) => a.days - b.days)
      .slice(0, limit);
  }

  ns.calc = { monthlyCost, summarize, upcoming };
})((window.AISpend = window.AISpend || {}));
