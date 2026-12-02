import React, { useEffect, useRef, useState } from "react";
import Icon from "./components/icons";
import styles from "./components/FilterBar.module.css";
import dateStyles from "./TrackOrder.module.css";

const ResetIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <polyline points="3 4 3 9 8 9" />
  </svg>
);

const DateFilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="3" />
    <path d="M3 9h18" />
    <path d="M8 2v4M16 2v4" />
  </svg>
);

// `filters` is applied immediately as the user edits it (no Apply step) 
// the table re-runs on every change. `appliedCount` drives the badge.
export default function TrackOrderFilterBar({
  filters,
  setFilters,
  dealers,
  customers,
  orderNos,
  onReset,
  appliedCount,
}) {
  // The From/To date inputs no longer sit inline in the bar  they live
  // inside this popover, opened by a single calendar/filter icon button.
  // That's what freed up the row width for "Clear filters" to fit.
  const [dateOpen, setDateOpen] = useState(false);
  const dateWrapRef = useRef(null);

  const hasDateFilter = !!(filters.ccDateFrom || filters.ccDateTo);

  useEffect(() => {
    if (!dateOpen) return;
    const handleClickOutside = (e) => {
      if (dateWrapRef.current && !dateWrapRef.current.contains(e.target)) {
        setDateOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dateOpen]);

  return (
    <div className={styles.filterbar} style={{ flexWrap: "nowrap", gap: "14px", alignItems: "center" }}>
      <span className={styles.filterLabel} style={{ flexShrink: 0 }}>Filter</span>

      <div className={styles.fselect} >
        <select value={filters.dealer} onChange={(e) => setFilters({ ...filters, dealer: e.target.value })}>
          <option value="all">All dealers</option>
          {dealers.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      <div className={`${styles.fselect} ${styles.fselectCustomer}`} >
        <select value={filters.customer} onChange={(e) => setFilters({ ...filters, customer: e.target.value })}>
          <option value="all">All customers</option>
          {customers.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className={styles.fselect} >
        <select value={filters.orderNo} onChange={(e) => setFilters({ ...filters, orderNo: e.target.value })}>
          <option value="all">All orders</option>
          {orderNos.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      {/* Date filter icon + popover */}
      <div ref={dateWrapRef} style={{ position: "relative", flexShrink: 0 }}>
        <button
          type="button"
          onClick={() => setDateOpen((v) => !v)}
          title="Filter by CC date"
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            border: `1px solid ${dateOpen || hasDateFilter ? "#1b3a5c" : "#ddd8ca"}`,
            borderRadius: 10,
            background: "#fff",
            color: "#1b3a5c",
            cursor: "pointer",
          }}
        >
          <DateFilterIcon />
          {hasDateFilter && (
            <span
              style={{
                position: "absolute",
                top: -3,
                right: -3,
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#1b3a5c",
                border: "1.5px solid #fff",
              }}
            />
          )}
        </button>

        {dateOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              left: 0,
              background: "#fff",
              border: "1px solid #ddd8ca",
              borderRadius: 10,
              boxShadow: "0 8px 24px rgba(0,0,0,0.14)",
              padding: 12,
              zIndex: 30,
              display: "flex",
              flexDirection: "column",
              gap: 10,
              minWidth: 190,
             
              maxHeight: 260,
              overflowY: "auto",
            }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "#6b7280" }}>
              From
              <div className={dateStyles.dateField} style={{ minWidth: "auto" }}>
                <input
                  type="date"
                  aria-label="CC Date from"
                  value={filters.ccDateFrom}
                  onChange={(e) => setFilters({ ...filters, ccDateFrom: e.target.value })}
                />
              </div>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "#6b7280" }}>
              To
              <div className={dateStyles.dateField} style={{ minWidth: "auto" }}>
                <input
                  type="date"
                  aria-label="CC Date to"
                  value={filters.ccDateTo}
                  onChange={(e) => setFilters({ ...filters, ccDateTo: e.target.value })}
                />
              </div>
            </label>

            {hasDateFilter && (
              <button
                type="button"
                onClick={() => setFilters({ ...filters, ccDateFrom: "", ccDateTo: "" })}
                style={{
                  alignSelf: "flex-start",
                  border: "none",
                  background: "transparent",
                  color: "#1b3a5c",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                Clear dates
              </button>
            )}
          </div>
        )}
      </div>

      <div className={styles.fsearch} style={{ flex: "1 1 120px", minWidth: 100 }}>
        <div className={styles.fsearchInner}>
          {Icon.search}
          <input
            type="text"
            placeholder="Search customer, order no. or product"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
      </div>

      <button
        type="button"
        className={styles.fclear}
        onClick={onReset}
        title="Reset filters"
        style={{ flexShrink: 0, whiteSpace: "nowrap" }}
      >
        <ResetIcon /> Clear filters <span className={styles.count}>{appliedCount}</span>
      </button>
    </div>
  );
}
