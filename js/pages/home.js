/* Landing page: keeps the hero statement in step with the saved ledger. */
(function (ns) {
  const slip = document.getElementById("slip");

  function render(subscriptions) {
    ns.renderSlip(slip, subscriptions);
  }

  ns.store.subscribe(render);
  render(ns.store.getState());
})((window.AISpend = window.AISpend || {}));
