/* CSV export of the current ledger. */
(function (ns) {
  function cell(value) {
    let text = String(value);
    // Stop spreadsheet apps from treating a tool name as a formula.
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function build(subscriptions) {
    const header = ["Tool", "Category", "Price (USD)", "Billing", "Monthly equivalent (USD)", "Next renewal", "Status"];
    const rows = subscriptions.map((sub) => [
      sub.name,
      ns.getCategory(sub.category).label,
      sub.cost.toFixed(2),
      sub.cycle,
      ns.calc.monthlyCost(sub).toFixed(2),
      sub.renews,
      sub.status,
    ]);
    return [header].concat(rows).map((row) => row.map(cell).join(",")).join("\r\n");
  }

  function download(subscriptions) {
    const blob = new Blob(["\ufeff" + build(subscriptions)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-spend-ledger.csv";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  ns.csv = { build, download };
})((window.AISpend = window.AISpend || {}));
