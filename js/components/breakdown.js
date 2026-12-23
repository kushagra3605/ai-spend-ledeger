(function (ns) {
  const h = ns.h;

  function render(el, byCategory) {
    const rows = byCategory.map((entry) => Object.assign({ category: ns.getCategory(entry.id) }, entry));
    const description = rows.map((row) => row.category.label + " " + Math.round(row.share * 100) + " percent").join(", ");

    el.replaceChildren(
      h("h3", { class: "block-heading", id: "breakdown-heading" }, "Where the money goes"),
      h(
        "div",
        { class: "breakdown__bar", role: "img", "aria-label": "Monthly spend by category: " + description },
        rows.map((row) =>
          h("span", { class: "breakdown__segment", style: { width: row.share * 100 + "%", background: row.category.color } }),
        ),
      ),
      h(
        "ul",
        { class: "breakdown__legend" },
        rows.map((row) =>
          h(
            "li",
            { class: "breakdown__entry" },
            h("span", { class: "swatch", style: { background: row.category.color }, "aria-hidden": "true" }),
            h("span", {}, row.category.label),
            h("span", { class: "breakdown__amount" }, ns.formatMoney(row.amount) + "/mo"),
            h("span", { class: "breakdown__share" }, Math.round(row.share * 100) + "%"),
          ),
        ),
      ),
    );
  }

  ns.renderBreakdown = render;
})((window.AISpend = window.AISpend || {}));
