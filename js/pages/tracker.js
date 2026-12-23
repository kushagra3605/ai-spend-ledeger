(function (ns) {
  const store = ns.store;

  const els = {
    empty: document.getElementById("ledger-empty"),
    content: document.getElementById("ledger-content"),
    summary: document.getElementById("summary"),
    breakdown: document.getElementById("breakdown"),
    tbody: document.getElementById("ledger-body"),
    exportButton: document.getElementById("export-csv"),
    emptyAdd: document.getElementById("empty-add"),
    resetButton: document.getElementById("reset-data"),
    clearButton: document.getElementById("clear-data"),
  };

  const form = ns.initForm({ onSubmit: store.add });

  ns.ledgerTable.bind(els.tbody, { toggle: store.toggle, remove: store.remove });

  els.emptyAdd.addEventListener("click", () => form.open());
  els.exportButton.addEventListener("click", () => ns.csv.download(store.getState()));

  els.resetButton.addEventListener("click", () => {
    if (window.confirm("Replace your list with the sample subscriptions?")) store.reset();
  });
  els.clearButton.addEventListener("click", () => {
    if (window.confirm("Remove every subscription from your ledger?")) store.clear();
  });

  function render(subscriptions) {
    const hasItems = subscriptions.length > 0;
    const summary = ns.calc.summarize(subscriptions);

    els.empty.hidden = hasItems;
    els.content.hidden = !hasItems;
    els.exportButton.disabled = !hasItems;
    els.clearButton.disabled = !hasItems;

    if (hasItems) {
      ns.renderSummary(els.summary, summary);
      ns.renderBreakdown(els.breakdown, summary.byCategory);
    }
    ns.ledgerTable.render(els.tbody, subscriptions);
  }

  store.subscribe(render);
  render(store.getState());
})((window.AISpend = window.AISpend || {}));
