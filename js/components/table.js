(function (ns) {
  const h = ns.h;

  function buildRow(sub) {
    const days = ns.dates.daysUntil(sub.renews);
    const category = ns.getCategory(sub.category);
    const idle = sub.status === "idle";
    const yearly = sub.cycle === "yearly";
    const renewalClass = days < 0 ? "is-passed" : days <= 7 ? "is-soon" : "";

    return h(
      "tr",
      {},
      h(
        "th",
        { scope: "row", class: "ledger__tool" },
        h("span", { class: "ledger__name" }, sub.name),
        idle && h("span", { class: "ledger__idle-note" }, "Idle. A candidate to cancel."),
      ),
      h(
        "td",
        { dataset: { label: "Category" } },
        h("span", { class: "ledger__category" }, h("span", { class: "swatch", style: { background: category.color }, "aria-hidden": "true" }), category.label),
      ),
      h(
        "td",
        { dataset: { label: "Price" }, class: "ledger__numeric" },
        h(
          "span",
          { class: "ledger__value" },
          ns.formatMoney(sub.cost) + (yearly ? " a year" : " a month"),
          yearly && h("span", { class: "ledger__sub" }, ns.formatMoney(ns.calc.monthlyCost(sub)) + " a month"),
        ),
      ),
      h(
        "td",
        { dataset: { label: "Renews" } },
        h(
          "span",
          { class: "ledger__value" },
          ns.dates.formatShortDate(sub.renews),
          h("span", { class: "ledger__sub " + renewalClass }, ns.dates.describeRenewal(days)),
        ),
      ),
      h(
        "td",
        { dataset: { label: "Status" } },
        h(
          "button",
          {
            type: "button",
            class: "status " + (idle ? "status--idle" : "status--active"),
            dataset: { action: "toggle", id: sub.id },
            "aria-label": sub.name + " is " + (idle ? "idle" : "active") + ". Mark as " + (idle ? "active" : "idle") + ".",
          },
          h("span", { class: "status__dot", "aria-hidden": "true" }),
          idle ? "Idle" : "Active",
        ),
      ),
      h(
        "td",
        { class: "ledger__actions" },
        h(
          "button",
          { type: "button", class: "icon-button", dataset: { action: "remove", id: sub.id }, "aria-label": "Remove " + sub.name },
          ns.icons.trash(),
        ),
      ),
    );
  }

  /** Re-render rows, keeping keyboard focus on the same control afterwards. */
  function render(tbody, subscriptions) {
    const active = document.activeElement;
    const focused =
      active && tbody.contains(active) && active.dataset.action
        ? { action: active.dataset.action, id: active.dataset.id }
        : null;

    tbody.replaceChildren(...subscriptions.map(buildRow));

    if (focused) {
      const next = Array.from(tbody.querySelectorAll("[data-action]")).find(
        (el) => el.dataset.action === focused.action && el.dataset.id === focused.id,
      );
      if (next) next.focus();
    }
  }

  /** Delegate clicks from the table body. */
  function bind(tbody, handlers) {
    tbody.addEventListener("click", (event) => {
      const button = event.target.closest("[data-action]");
      if (!button || !tbody.contains(button)) return;
      const handler = handlers[button.dataset.action];
      if (handler) handler(button.dataset.id);
    });
  }

  ns.ledgerTable = { render, bind };
})((window.AISpend = window.AISpend || {}));
