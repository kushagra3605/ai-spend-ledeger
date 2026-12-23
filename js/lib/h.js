/* Tiny DOM builder. Text is always inserted as text nodes, so user input can't inject markup. */
(function (ns) {
  function append(el, children) {
    for (const child of children.flat(Infinity)) {
      if (child === null || child === undefined || child === false) continue;
      el.append(child.nodeType ? child : document.createTextNode(String(child)));
    }
  }

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === null || value === undefined || value === false) continue;
      if (key === "class") el.className = value;
      else if (key === "dataset") Object.assign(el.dataset, value);
      else if (key === "style") Object.assign(el.style, value);
      else if (value === true) el.setAttribute(key, "");
      else el.setAttribute(key, value);
    }
    append(el, children);
    return el;
  }

  ns.h = h;
})((window.AISpend = window.AISpend || {}));
