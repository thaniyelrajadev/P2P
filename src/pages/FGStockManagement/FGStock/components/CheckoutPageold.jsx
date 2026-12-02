// components/CheckoutPage.jsx
import React, { useMemo, useState } from "react";
import DataTable from "./DataTable";
import EmptyState from "./EmptyState";
import Icon from "./icons";
import { PRODUCT_COLOR } from "../data";
import { fmt, fmtDate, sumOf } from "../utils/helpers";
import shared from "./shared.module.css";
import styles from "./CheckoutPage.module.css";

// const orderTypeBadgeClass = (type) =>
//   ({
//     Local: shared.badgeLocal,
//     Export: shared.badgeExport,
//     Bulk: shared.badgeBulk,
//     Replacement: shared.badgeReplacement,
//   }[type] || "");

export default function CheckoutPage({ rows, onCheckout, onCheckoutOrder }) {
  const [custFilter, setCustFilter] = useState("all");
  const [orderFilter, setOrderFilter] = useState("all");
  const [search, setSearch] = useState("");

  const customers = useMemo(
    () => [...new Set(rows.map((r) => r.customer).filter(Boolean))].sort(),
    [rows]
  );

  const orderNos = useMemo(() => {
    const scoped = custFilter === "all" ? rows : rows.filter((r) => r.customer === custFilter);
    return [...new Set(scoped.map((r) => r.orderNo).filter(Boolean))].sort();
  }, [rows, custFilter]);

  const filtered = useMemo(() => {
    let out = rows;
    if (custFilter !== "all") out = out.filter((r) => r.customer === custFilter);
    if (orderFilter !== "all") out = out.filter((r) => r.orderNo === orderFilter);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      out = out.filter((r) => `${r.customer || ""} ${r.orderNo || ""}`.toLowerCase().includes(q));
    }
    return out;
  }, [rows, custFilter, orderFilter, search]);

  const hasNarrowFilter = custFilter !== "all" || orderFilter !== "all" || !!search.trim();

  const cols = [
    {
      key: "customer",
      title: "Customer",
      getValue: (r) => r.customer || "",
      render: (r) => <span className={shared.custChip}>{Icon.user} {r.customer || "Unassigned"}</span>,
    },
    {
      key: "orderNo",
      title: "Order no.",
      getValue: (r) => r.orderNo || "",
      render: (r) => <span className={shared.num}>{r.orderNo || "—"}</span>,
    },
    {
      key: "product",
      title: "Product",
      getValue: (r) => r.product,
      render: (r) => (
        <div className={shared.prodCell}>
          <span className={shared.prodSwatch} style={{ background: PRODUCT_COLOR[r.product] }} />
          <span className={shared.prodName}>{r.product}</span>
        </div>
      ),
    },
    {
      key: "rack",
      title: "Location",
      getValue: (r) => r.rack,
      render: (r) => (
        <>
          <span className={shared.rackTag}>{Icon.pin}<b>{r.rack}</b></span>
          <div className={shared.prodMeta} style={{ marginTop: 4 }}>{r.unit} · {r.location}</div>
        </>
      ),
    },
    {
      key: "mfg",
      title: "CC.date",
      getValue: (r) => new Date(r.mfg).getTime(),
      render: (r) => <span className={shared.num} style={{ color: "var(--text-soft)" }}>{fmtDate(r.mfg)}</span>,
    },
    // {
    //   key: "orderType",
    //   title: "Order type",
    //   getValue: (r) => r.orderType,
    //   render: (r) => <span className={`${shared.badgeOrder} ${orderTypeBadgeClass(r.orderType)}`}>{r.orderType}</span>,
    // },
    {
      key: "qty",
      title: "RL/BDL/RAM",
      align: "right",
      getValue: (r) => r.bundles,
      render: (r) => <span className={shared.cellval}>{fmt(r.reel)} / {fmt(r.bundles)} / {fmt(r.reams)}</span>,
      renderTotal: (rows) => (
        <span className={shared.cellval}>{fmt(sumOf(rows, "reel"))} / {fmt(sumOf(rows, "bundles"))} / {fmt(sumOf(rows, "reams"))}</span>
      ),
    },
    {
      key: "wt",
      title: "RL/BDL Wt (kg)",
      align: "right",
      getValue: (r) => r.bundleKg,
      render: (r) => <span className={shared.cellval}>R {fmt(r.reelKg)} · B {fmt(r.bundleKg)}</span>,
      renderTotal: (rows) => (
        <span className={shared.cellval}>R {fmt(sumOf(rows, "reelKg"))} · B {fmt(sumOf(rows, "bundleKg"))}</span>
      ),
    },
    {
      key: "checkout",
      title: "",
      sortable: false,
      searchable: false,
      stopRowClick: true,
      render: (r) => (
        <button className={shared.checkoutBtn} onClick={() => onCheckout(r)}>
          Checkout
        </button>
      ),
    },
  ];

  return (
    <>
      <div className={styles.groupFilterbar}>
        <span className={styles.filterLabel}>Filter</span>

        <div className={styles.fselect}>
          <select
            value={custFilter}
            onChange={(e) => {
              setCustFilter(e.target.value);
              setOrderFilter("all");
            }}
          >
            <option value="all">All customers</option>
            {customers.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className={styles.fselect}>
          <select value={orderFilter} onChange={(e) => setOrderFilter(e.target.value)}>
            <option value="all">All orders</option>
            {orderNos.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        <div className={styles.fsearch}>
          <div className={styles.fsearchInner}>
            {Icon.search}
            <input
              type="text"
              placeholder="Search by customer or order no."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {hasNarrowFilter && (
          <button className={`${shared.checkoutBtn} ${shared.checkoutBtnOrder}`} onClick={() => onCheckoutOrder(filtered)}>
            Checkout filtered ({filtered.length})
          </button>
        )}

        <button
          className={styles.fclear}
          onClick={() => {
            setCustFilter("all");
            setOrderFilter("all");
            setSearch("");
          }}
        >
          Clear filters
        </button>
      </div>

      <DataTable
        cols={cols}
        data={filtered}
        getRowKey={(r) => r.orderNo + r.rack}
        emptyState={
          <EmptyState
            title="Nothing pending checkout"
            sub="Clear a filter, or all stock has already been checked out."
          />
        }
      />
    </>
  );
}
