// components/InlineDetailTable.jsx
import React, { useMemo, useState } from "react";
import DataTable from "./DataTable";
import EmptyState from "./EmptyState";
import LocationMiniPopup from "./LocationMiniPopup";
import Icon from "./icons";
import { PRODUCT_COLOR } from "../data";
import { fmt, fmtDate, sumOf, ccDateOf } from "../utils/helpers";
import shared from "./shared.module.css";
import styles from "./InlineDetailTable.module.css";

const orderTypeBadgeClass = (type) =>
  ({
    Local: shared.badgeLocal,
    Export: shared.badgeExport,
    Bulk: shared.badgeBulk,
    Replacement: shared.badgeReplacement,
  }[type] || "");

export default function InlineDetailTable({ detail }) {
  const { kind, rows } = detail;
  const [activeLocation, setActiveLocation] = useState(null);
  const [popupAnchor, setPopupAnchor] = useState(null);
  const [popupGroups, setPopupGroups] = useState([]);

  React.useEffect(() => {
    setActiveLocation(null);
    setPopupAnchor(null);
  }, [detail]);

  // The "order" search view shows the CC (challan/clearance) date rather
  // than the manufacturing date — everything else keeps Mfg. date.
  const dateCol = kind === "order" ? "ccDate" : "mfg";

  let columns = [];

  if (kind === "age") {
    columns = ["customer", "product", "orderNo", "rack", dateCol, "qty", "wt"];
  } else if (kind === "order") {
    columns = ["product", "customer", "rack", dateCol, "orderType", "qty", "wt"];
  } else if (kind === "customer") {
    columns = ["product", "orderNo", "rack", dateCol, "orderType", "qty", "wt"];
  }

  const byLocation = useMemo(() => {
    if (kind === "age") return null;
    const grp = {};
    rows.forEach((r) => {
      const key = r.location || "Unassigned";
      if (!grp[key]) grp[key] = [];
      grp[key].push(r);
    });
    return grp;
  }, [rows, kind]);

  const locationEntries = byLocation ? Object.entries(byLocation) : [];
  const showLocationAsClickable = (kind === "order" || kind === "customer") && locationEntries.length > 1;

  const tableRows = activeLocation && byLocation && byLocation[activeLocation]
    ? byLocation[activeLocation]
    : rows;

  const openLocationPopup = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    setPopupAnchor({ x: rect.left, y: rect.bottom + 6 });
    setPopupGroups(locationEntries);
  };

  const cellFor = (col, r) => {
    switch (col) {
      case "customer":
        return <span className={shared.custChip}>{Icon.user} {r.customer}</span>;
      case "product":
        return (
          <div className={shared.prodCell}>
            <span className={shared.prodSwatch} style={{ background: PRODUCT_COLOR[r.product] }} />
            <span className={shared.prodName}>{r.product}</span>
          </div>
        );
      case "orderNo":
        return <span className={shared.num}>{r.orderNo}</span>;
      case "rack":
        return (
          <>
            <span
              className={`${shared.rackTag} ${showLocationAsClickable ? shared.rackTagClickable : ""}`}
              onClick={showLocationAsClickable ? openLocationPopup : undefined}
            >
              {Icon.pin}<b>{r.rack}</b>
            </span>
            <div className={shared.prodMeta} style={{ marginTop: 4 }}>{r.unit} · {r.location}</div>
          </>
        );
      case "mfg":
        return <span className={shared.num} style={{ color: "var(--text-soft)" }}>{fmtDate(r.mfg)}</span>;
      case "ccDate":
        return <span className={shared.num} style={{ color: "var(--text-soft)" }}>{fmtDate(ccDateOf(r))}</span>;
      case "orderType":
        return <span className={`${shared.badgeOrder} ${orderTypeBadgeClass(r.orderType)}`}>{r.orderType}</span>;
      case "qty":
        return <span className={shared.cellval}>{fmt(r.reel)} / {fmt(r.bundles)} / {fmt(r.reams)}</span>;
      case "wt":
        return <span className={shared.cellval}>R {fmt(r.reelKg)} · B {fmt(r.bundleKg)}</span>;
      default:
        return null;
    }
  };

  const columnLabel = {
    customer: "Customer",
    product: "Product",
    orderNo: "Order no.",
    rack: "Location",
    mfg: "Mfg. date",
    ccDate: "CC Date",
    orderType: "Order type",
    qty: "RL/BDL/RAM",
    wt: "RL/BDL Wt (kg)",
  };

  const cols = columns.map((col) => ({
    key: col,
    title: columnLabel[col],
    align: col === "qty" || col === "wt" ? "right" : undefined,
    stopRowClick: col === "rack" ? true : undefined,
    getValue: (r) => {
      if (col === "mfg") return new Date(r.mfg).getTime();
      if (col === "ccDate") return new Date(ccDateOf(r)).getTime();
      if (col === "qty") return r.bundles;
      if (col === "wt") return r.bundleKg || 0;
      return r[col] || "";
    },
    render: (r) => cellFor(col, r),
    renderTotal:
      col === "qty"
        ? (rows) => (
          <span className={shared.cellval}>
            {fmt(sumOf(rows, "reel"))} / {fmt(sumOf(rows, "bundles"))} / {fmt(sumOf(rows, "reams"))}
          </span>
        )
        : col === "wt"
          ? (rows) => (
            <span className={shared.cellval}>
              R {fmt(sumOf(rows, "reelKg"))} · B {fmt(sumOf(rows, "bundleKg"))}
            </span>
          )
          : undefined,
  }));

  return (
    <>
      {activeLocation && (
        <div className={styles.locFilterChipRow}>
          <span className={styles.locFilterChip}>
            {Icon.pin} Showing: {activeLocation}
            <button onClick={() => setActiveLocation(null)}>{Icon.close}</button>
          </span>
        </div>
      )}

      <DataTable
        cols={cols}
        data={tableRows}
        getRowKey={(r) => r.orderNo + r.rack}
        emptyState={
          <EmptyState
            title="No records found"
            sub="Clear a filter or adjust your search."
          />
        }
      />

      {popupAnchor && (
        <LocationMiniPopup
          anchor={popupAnchor}
          groups={popupGroups}
          onClose={() => setPopupAnchor(null)}
          onPick={(loc) => {
            setActiveLocation(loc);
            setPopupAnchor(null);
          }}
        />
      )}
    </>
  );
}
