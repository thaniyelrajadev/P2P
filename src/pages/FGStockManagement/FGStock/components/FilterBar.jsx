
import React from "react";
import Icon from "./icons";
import { UNITS, LOCATIONS, ORDER_TYPES, CUSTOMERS } from "../data";
import { activeFilterCount } from "../utils/helpers";
import styles from "./FilterBar.module.css";


export default function FilterBar({ filters, setFilters, orderNoFilter }) {
  const count = activeFilterCount(filters);
  return (
    <div className={styles.filterbar}>
      <span className={styles.filterLabel}>Filter</span>
      <div className={styles.fselect}>
        <select value={filters.unit} onChange={(e) => setFilters({ ...filters, unit: e.target.value })}>
          <option value="all">All units</option>
          {UNITS.map((u) => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </div>
      <div className={styles.fselect}>
        <select value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })}>
          <option value="all">All locations</option>
          {LOCATIONS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>
      <div className={styles.fselect}>
        <select value={filters.orderType} onChange={(e) => setFilters({ ...filters, orderType: e.target.value })}>
          <option value="all">All order types</option>
          {ORDER_TYPES.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className={`${styles.fselect} ${styles.fselectCustomer}`}>
        <select value={filters.customer} onChange={(e) => setFilters({ ...filters, customer: e.target.value })}>
          <option value="all">All customers</option>
          {CUSTOMERS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      {orderNoFilter && (
        <div className={styles.fselect}>
          <select
            value={orderNoFilter.value}
            onChange={(e) => orderNoFilter.onChange(e.target.value)}
          >
            <option value="all">All orders</option>
            {orderNoFilter.options.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
      )}
      <div className={styles.fsearch}>
        <div className={styles.fsearchInner}>
          {Icon.search}
          <input
            type="text"
            placeholder="Search customer, order no., product or rack"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
      </div>
      <button
        className={styles.fclear}
        onClick={() => setFilters({ unit: "all", location: "all", orderType: "all", customer: "all", search: "" })}
      >
        Clear filters <span className={styles.count}>{count}</span>
      </button>
    </div>
  );
}
