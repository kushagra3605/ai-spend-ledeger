(function (ns) {
  const FIELDS = ["name", "cost", "renews"];

  function init(options) {
    const form = document.getElementById("subscription-form");
    const toggleButton = document.getElementById("toggle-form");
    const toggleLabel = toggleButton.querySelector("[data-label]");
    const plusIcon = toggleButton.querySelector("[data-icon='plus']");
    const closeIcon = toggleButton.querySelector("[data-icon='close']");
    const category = form.elements.category;

    ns.CATEGORIES.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.label;
      category.append(option);
    });

    function clearErrors() {
      FIELDS.forEach((field) => setError(field, ""));
    }

    function setError(field, message) {
      const input = form.elements[field];
      const output = document.getElementById(field + "-error");
      output.textContent = message;
      output.hidden = !message;
      if (message) {
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", field + "-error");
      } else {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      }
    }

    function reset() {
      form.reset();
      form.elements.renews.value = ns.dates.addDays(30);
      clearErrors();
    }

    function isOpen() {
      return !form.hidden;
    }

    function sync() {
      const open = isOpen();
      toggleButton.setAttribute("aria-expanded", String(open));
      toggleButton.classList.toggle("button--primary", !open);
      toggleLabel.textContent = open ? "Cancel" : "Add subscription";
      plusIcon.toggleAttribute("hidden", open);
      closeIcon.toggleAttribute("hidden", !open);
    }

    function open() {
      reset();
      form.hidden = false;
      sync();
      form.elements.name.focus();
    }

    function close() {
      form.hidden = true;
      sync();
    }

    function validate() {
      const errors = {};
      if (!form.elements.name.value.trim()) errors.name = "Enter the tool's name.";
      const cost = Number.parseFloat(form.elements.cost.value);
      if (!Number.isFinite(cost) || cost <= 0) errors.cost = "Enter a price above 0.";
      if (!form.elements.renews.value) errors.renews = "Pick a renewal date.";
      return errors;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const errors = validate();
      FIELDS.forEach((field) => setError(field, errors[field] || ""));
      const firstInvalid = FIELDS.find((field) => errors[field]);
      if (firstInvalid) {
        form.elements[firstInvalid].focus();
        return;
      }
      options.onSubmit({
        name: form.elements.name.value,
        category: form.elements.category.value,
        cost: Number.parseFloat(form.elements.cost.value),
        cycle: form.elements.cycle.value,
        renews: form.elements.renews.value,
      });
      close();
    });

    document.getElementById("cancel-form").addEventListener("click", close);
    toggleButton.addEventListener("click", () => (isOpen() ? close() : open()));

    sync();
    return { open, close, isOpen };
  }

  ns.initForm = init;
})((window.AISpend = window.AISpend || {}));
