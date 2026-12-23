(function (ns) {
  const whole = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const cents = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  /** "$20" for whole amounts, "$8.25" otherwise. */
  function formatMoney(amount) {
    const rounded = Math.round(amount * 100) / 100;
    return Number.isInteger(rounded) ? whole.format(rounded) : cents.format(rounded);
  }

  ns.formatMoney = formatMoney;
})((window.AISpend = window.AISpend || {}));
