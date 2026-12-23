(function (ns) {
  function fromMarkup(markup) {
    const template = document.createElement("template");
    template.innerHTML = markup.trim();
    return template.content.firstChild;
  }

  const ATTRS =
    'width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';

  ns.icons = {
    trash() {
      return fromMarkup(
        `<svg ${ATTRS}><path d="M2.5 4.5h11M6 4.5V3h4v1.5M4.5 4.5l.5 8.5h6l.5-8.5M6.75 7v4M9.25 7v4"/></svg>`,
      );
    },
  };
})((window.AISpend = window.AISpend || {}));
