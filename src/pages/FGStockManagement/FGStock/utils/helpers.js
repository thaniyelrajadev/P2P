// utils/helpers.js


export const fmt = (n) =>
  (n || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
    minimumFractionDigits: (n || 0) % 1 === 0 ? 0 : 2,
  });

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export const fmtDateTime = (d) =>
  `${fmtDate(d)} ${new Date(d).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;

export const sumOf = (list, key) => list.reduce((a, r) => a + (r[key] || 0), 0);

export function applyFilters(records, filters) {
  return records.filter((r) => {
    if (filters.unit !== "all" && r.unit !== filters.unit) return false;
    if (filters.location !== "all" && r.location !== filters.location) return false;
    if (filters.orderType !== "all" && r.orderType !== filters.orderType) return false;
    if (filters.customer !== "all" && r.customer !== filters.customer) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const hay = `${r.product} ${r.orderNo} ${r.rack} ${r.gsm} ${r.customer || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function activeFilterCount(filters) {
  let c = 0;
  if (filters.unit !== "all") c++;
  if (filters.location !== "all") c++;
  if (filters.orderType !== "all") c++;
  if (filters.customer !== "all") c++;
  if (filters.search) c++;
  return c;
}

// CC (challan/clearance) date getter  falls back to mfg date until a
// dedicated ccDate field exists on the record.
export const ccDateOf = (r) => r.ccDate || r.mfg;
