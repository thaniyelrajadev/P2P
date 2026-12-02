// components/RackTable.jsx
import React from "react";
import DataTable from "./DataTable";
import EmptyState from "./EmptyState";
import Icon from "./icons";
import { fmt, fmtDate, sumOf } from "../utils/helpers";
import shared from "./shared.module.css";

const orderTypeBadgeClass = (type) =>
  ({
    Local: shared.badgeLocal,
    Export: shared.badgeExport,
    Bulk: shared.badgeBulk,
    Replacement: shared.badgeReplacement,
  }[type] || "");

export default function RackTable({ filtered }) {
  const cols = [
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
      title: "Mfg. date",
      getValue: (r) => new Date(r.mfg).getTime(),
      render: (r) => (
        <span className={shared.num} style={{ color: "var(--text-soft)" }}>{fmtDate(r.mfg)}</span>
      ),
    },
    {
      key: "size",
      title: "Size (a × b mm)",
      getValue: (r) => `${r.sizeA} × ${r.sizeB}`,
      render: (r) => <span className={shared.num}>{r.sizeA} × {r.sizeB}</span>,
    },
    {
      key: "order",
      title: "Order no. / Customer",
      getValue: (r) => `${r.orderNo} ${r.customer || ""}`,
      render: (r) => (
        <span className={shared.num}>
          {r.orderNo}
          {r.customer && (
            <div className={shared.prodMeta} style={{ marginTop: 2 }}>
              <span className={shared.custChip}>{Icon.user} {r.customer}</span>
            </div>
          )}
        </span>
      ),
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
  ];

  return (
    <DataTable
      cols={cols}
      data={filtered}
      getRowKey={(r) => r.orderNo + r.rack}
      emptyState={
        <EmptyState
          title="No rack records for this lot under current filters"
          sub="Clear a filter to see the full picture, or go back and pick another cell."
        />
      }
    />
  );
}
