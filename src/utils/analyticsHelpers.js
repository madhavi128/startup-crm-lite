/**
 * @fileoverview Analytics data-transformation helpers for Startup CRM Lite.
 *
 * All functions are pure — they accept the `leads` array from LeadContext and
 * return new arrays suitable for direct consumption by Recharts chart components.
 * No side effects; safe to call on every render.
 */

// ─── Constants ───────────────────────────────────────────────────────────────

/**
 * Canonical colour palette for each pipeline status.
 * Matches the design spec and is used across PieChart cells and legend dots.
 *
 * @type {Record<string, string>}
 */
export const STATUS_COLORS = {
  "New":               "#94A3B8",
  "Contacted":         "#2563EB",
  "Meeting":           "#F59E0B",
  "Meeting Scheduled": "#F59E0B",
  "Proposal":          "#7C3AED",
  "Proposal Sent":     "#7C3AED",
  "Won":               "#22C55E",
  "Lost":              "#EF4444",
};

/**
 * Display order for statuses in legends and tooltip lists.
 * @type {string[]}
 */
const STATUS_ORDER = [
  "New",
  "Contacted",
  "Meeting",
  "Proposal",
  "Won",
  "Lost",
];

// ─── Private helpers ─────────────────────────────────────────────────────────

/**
 * Builds an array of the last `n` calendar months, working backwards from today.
 * Each entry contains a sortable `key` (YYYY-MM) and a human-readable `label` (Jan, Feb …).
 *
 * @param {number} [n=6] - Number of months to generate.
 * @returns {{ key: string, label: string }[]} Oldest-first array of month descriptors.
 */
function getLastNMonths(n = 6) {
  const months = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
      label: d.toLocaleDateString("en-US", { month: "short" }),
    });
  }
  return months;
}

/**
 * Extracts the YYYY-MM key from a lead's date field.
 * Tries `createdAt` first then falls back to `dateAdded` for backwards compat.
 *
 * @param {Object} lead - A CRM lead object.
 * @returns {string} Month key in the format "YYYY-MM", or "" if unparseable.
 */
function getMonthKey(lead) {
  const raw = lead.createdAt || lead.dateAdded;
  if (!raw) return "";
  const d = new Date(raw);
  if (isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Aggregates leads by their pipeline status for use in a Pie / Donut chart.
 *
 * @param {Object[]} leads - Full leads array from LeadContext.
 * @returns {{
 *   name: string,
 *   value: number,
 *   color: string,
 *   percentage: string
 * }[]} One entry per status that has at least one lead, ordered by STATUS_ORDER.
 *
 * @example
 * getStatusDistribution(leads)
 * // → [{ name: 'New', value: 3, color: '#94A3B8', percentage: '50.0' }, …]
 */
export function getStatusDistribution(leads) {
  if (!leads || leads.length === 0) return [];

  // Tally counts with mapping
  const counts = {};
  for (const lead of leads) {
    let status = lead.status;
    if (status === "Meeting Scheduled") status = "Meeting";
    else if (status === "Proposal Sent") status = "Proposal";
    
    counts[status] = (counts[status] || 0) + 1;
  }

  const total = leads.length;

  // Emit entries in canonical order, skipping any status with 0 leads
  return STATUS_ORDER.filter((status) => counts[status] > 0).map((status) => ({
    name: status,
    value: counts[status],
    color: STATUS_COLORS[status] ?? "#64748B",
    percentage: ((counts[status] / total) * 100).toFixed(1),
  }));
}

/**
 * Groups leads by calendar month to produce a bar-chart dataset showing
 * how many leads were created in each of the last 6 months.
 *
 * @param {Object[]} leads - Full leads array from LeadContext.
 * @returns {{ month: string, count: number }[]}
 *   Oldest-first array of 6 monthly totals (zero-filled for months with no leads).
 *
 * @example
 * getMonthlyLeads(leads)
 * // → [{ month: 'Jan', count: 0 }, { month: 'Feb', count: 2 }, …]
 */
export function getMonthlyLeads(leads) {
  const months = getLastNMonths(6);

  // Build a lookup: "YYYY-MM" → count
  const countMap = {};
  for (const lead of leads ?? []) {
    const key = getMonthKey(lead);
    if (key) countMap[key] = (countMap[key] || 0) + 1;
  }

  return months.map(({ key, label }) => ({
    month: label,
    count: countMap[key] ?? 0,
  }));
}

/**
 * Calculates the month-by-month conversion rate (Won leads ÷ total leads × 100)
 * for the last 6 months, suitable for a line chart.
 *
 * Months with no leads at all are emitted with a rate of 0 rather than null so
 * Recharts always has a connected line to render.
 *
 * @param {Object[]} leads - Full leads array from LeadContext.
 * @returns {{ month: string, rate: number }[]}
 *   Oldest-first array of 6 monthly conversion rates (0-100, one decimal place).
 *
 * @example
 * getConversionByMonth(leads)
 * // → [{ month: 'Jan', rate: 0 }, { month: 'Feb', rate: 33.3 }, …]
 */
export function getConversionByMonth(leads) {
  const months = getLastNMonths(6);

  const totalMap = {};
  const wonMap   = {};

  for (const lead of leads ?? []) {
    const key = getMonthKey(lead);
    if (!key) continue;
    totalMap[key] = (totalMap[key] || 0) + 1;
    if (lead.status === "Won") {
      wonMap[key] = (wonMap[key] || 0) + 1;
    }
  }

  return months.map(({ key, label }) => {
    const total = totalMap[key] ?? 0;
    const won   = wonMap[key]   ?? 0;
    return {
      month: label,
      rate: total > 0 ? parseFloat(((won / total) * 100).toFixed(1)) : 0,
      total,
    };
  });
}

/**
 * Computes the average number of days between `createdAt` and today for all
 * Won leads — used as a proxy for "time to close" when no explicit close-date
 * field is stored.
 *
 * @param {Object[]} leads - Full leads array from LeadContext.
 * @returns {number} Average days rounded to the nearest integer, or 0 if no Won leads.
 */
export function getAvgDaysToClose(leads) {
  const wonLeads = (leads ?? []).filter((l) => l.status === "Won");
  if (wonLeads.length === 0) return 0;

  const now = Date.now();
  const totalDays = wonLeads.reduce((sum, lead) => {
    const created = new Date(lead.createdAt || lead.dateAdded).getTime();
    return isNaN(created) ? sum : sum + (now - created) / 86_400_000;
  }, 0);

  return Math.round(totalDays / wonLeads.length);
}
