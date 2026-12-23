(function (ns) {
  const MS_PER_DAY = 24 * 60 * 60 * 1000;

  /** Format a Date as YYYY-MM-DD in the local time zone. */
  function toISODate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  /** Parse YYYY-MM-DD as a local date (avoids the UTC shift of `new Date(str)`). */
  function parseISODate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  /** Today plus `days`, as YYYY-MM-DD. */
  function addDays(days, from) {
    const base = from || new Date();
    const date = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    date.setDate(date.getDate() + days);
    return toISODate(date);
  }

  /** Whole calendar days from today until `value`. Negative once the date has passed. */
  function daysUntil(value, today) {
    const now = today || new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((parseISODate(value) - start) / MS_PER_DAY);
  }

  /** "12 Dec", or "12 Dec 2027" when the year differs from the current one. */
  function formatShortDate(value, today) {
    const now = today || new Date();
    const date = parseISODate(value);
    const options = { day: "numeric", month: "short" };
    if (date.getFullYear() !== now.getFullYear()) options.year = "numeric";
    return date.toLocaleDateString("en-GB", options);
  }

  /** "Today", "Tomorrow", "In 9 days" or "Date passed". */
  function describeRenewal(days) {
    if (days < 0) return "Date passed";
    if (days === 0) return "Today";
    if (days === 1) return "Tomorrow";
    return `In ${days} days`;
  }

  ns.dates = { toISODate, parseISODate, addDays, daysUntil, formatShortDate, describeRenewal };
})((window.AISpend = window.AISpend || {}));
