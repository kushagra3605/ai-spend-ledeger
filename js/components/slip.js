/* Live "statement" preview in the landing hero. */
(function (ns) {
  const h = ns.h;

  function plural(count, word) {
    return count + " " + word + (count === 1 ? "" : "s");
  }

  function render(el, subscriptions) {
    const summary = ns.calc.summarize(subscriptions);
    const upcoming = ns.calc.upcoming(subscriptions, 3);

    el.replaceChildren(
      h("p", { class: "slip__label" }, "Your ledger today"),
      h("p", { class: "slip__figure" }, ns.formatMoney(summary.monthly), h("span", { class: "slip__unit" }, " a month")),
      h("p", { class: "slip__sub" }, ns.formatMoney(summary.yearly) + " a year across " + plural(summary.count, "tool")),
      h("hr", { class: "slip__rule" }),
      h("p", { class: "slip__label" }, "Renewing next"),
      upcoming.length
        ? h(
            "ul",
            { class: "slip__list" },
            upcoming.map((entry) =>
              h(
                "li",
                { class: "slip__row" },
                h("span", { class: "slip__name" }, entry.sub.name),
                h("span", { class: "slip__leader", "aria-hidden": "true" }),
                h("span", { class: entry.days <= 7 ? "slip__when is-soon" : "slip__when" }, ns.dates.describeRenewal(entry.days)),
              ),
            ),
          )
        : h("p", { class: "slip__empty" }, "Nothing renewing yet. Add a tool to fill this in."),
      h("hr", { class: "slip__rule" }),
      h(
        "p",
        { class: "slip__idle" },
        summary.idleCount > 0
          ? ns.formatMoney(summary.idleMonthly) + " a month goes to " + plural(summary.idleCount, "idle tool")
          : "No idle tools flagged",
      ),
      h("a", { class: "slip__link", href: "tracker.html" }, "Open your ledger \u2192"),
    );
  }

  ns.renderSlip = render;
})((window.AISpend = window.AISpend || {}));
