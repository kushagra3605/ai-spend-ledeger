(function (ns) {
  const h = ns.h;

  function plural(count, word) {
    return count + " " + word + (count === 1 ? "" : "s");
  }

  function item(className, label, figureClass, figure, note) {
    return h(
      "div",
      { class: "summary__item " + className },
      h("dt", { class: "summary__label" }, label),
      h("dd", { class: "summary__figure " + figureClass }, figure),
      h("dd", { class: "summary__note" }, note),
    );
  }

  function render(el, summary) {
    el.replaceChildren(
      item("summary__item--primary", "Monthly spend", "", ns.formatMoney(summary.monthly), "Across " + plural(summary.count, "tool")),
      item("", "Yearly spend", "", ns.formatMoney(summary.yearly), "At current prices"),
      item(
        "",
        "Spent on idle tools",
        summary.idleCount > 0 ? "is-warn" : "",
        ns.formatMoney(summary.idleMonthly),
        summary.idleCount === 0 ? "No tools marked idle" : plural(summary.idleCount, "tool") + " marked idle, per month",
      ),
    );
  }

  ns.renderSummary = render;
})((window.AISpend = window.AISpend || {}));
