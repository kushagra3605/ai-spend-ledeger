(function (ns) {
  const CATEGORIES = [
    { id: "assistant", label: "Assistant", color: "#0B6B5D" },
    { id: "image", label: "Image", color: "#7B5EA7" },
    { id: "code", label: "Code", color: "#C28A0E" },
    { id: "writing", label: "Writing", color: "#2F6DB5" },
    { id: "audio", label: "Audio", color: "#D9632B" },
    { id: "video", label: "Video", color: "#C2417A" },
    { id: "ott", label: "OTT", color: "#A44C74" },
    { id: "other", label: "Other", color: "#7A8594" },
  ];

  function getCategory(id) {
    return CATEGORIES.find((category) => category.id === id) || CATEGORIES[CATEGORIES.length - 1];
  }

  ns.CATEGORIES = CATEGORIES;
  ns.getCategory = getCategory;
})((window.AISpend = window.AISpend || {}));
