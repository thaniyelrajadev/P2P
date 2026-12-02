// components/ProductsTable.jsx
import React, { useMemo } from "react";
import DataTable from "./DataTable";
import AgeBar from "./AgeBar";
import EmptyState from "./EmptyState";
import Icon from "./icons";
import { AGE_BUCKETS, PRODUCT_COLOR, RECORDS } from "../data";
import { sumOf, fmt } from "../utils/helpers";
import styles from "./ProductsTable.module.css";

export default function ProductsTable({ filtered, setView, onAgeSegmentClick }) {
  const products = useMemo(() => [...new Set(RECORDS.map((r) => r.product))], []);

  const rows = products.map((p) => {
    const recs = filtered.filter((r) => r.product === p);
    const reel = sumOf(recs, "reel");
    const bundles = sumOf(recs, "bundles");
    const reams = sumOf(recs, "reams");
    const reelKg = sumOf(recs, "reelKg");
    const bundleKg = sumOf(recs, "bundleKg");
    const byBucket = AGE_BUCKETS.map((b) => sumOf(recs.filter((r) => r.bucket === b), "bundles"));
    const maxAge = byBucket.reduce((mi, v, i) => (v > 0 ? i : mi), -1);
    return { p, recs, reel, bundles, reams, reelKg, bundleKg, byBucket, maxAge };
  });

  const visibleRows = filtered.length === RECORDS.length ? rows : rows.filter((r) => r.recs.length > 0);

  const cols = [
    {
      key: "product",
      title: "Product",
      getValue: (r) => r.p,
      render: (r) => (
        <div className={styles.prodCell}>
          <span className={styles.prodSwatch} style={{ background: PRODUCT_COLOR[r.p] }} />
          <div>
            <div className={styles.prodName}>{r.p}</div>
            <div className={styles.prodMeta}>
              {[...new Set(r.recs.map((x) => "GSM " + x.gsm))].join(", ") || "—"}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "reel",
      title: "Reel",
      align: "right",
      getValue: (r) => r.reel,
      render: (r) => <span className={styles.cellval}>{fmt(r.reel)}</span>,
      renderTotal: (rows) => <span className={styles.cellval}>{fmt(sumOf(rows, "reel"))}</span>,
    },
    {
      key: "bundles",
      title: "Bundles",
      align: "right",
      getValue: (r) => r.bundles,
      render: (r) => <span className={styles.cellval}>{fmt(r.bundles)}</span>,
      renderTotal: (rows) => <span className={styles.cellval}>{fmt(sumOf(rows, "bundles"))}</span>,
    },
    {
      key: "reams",
      title: "Reams",
      align: "right",
      getValue: (r) => r.reams,
      render: (r) => <span className={styles.cellval}>{fmt(r.reams)}</span>,
      renderTotal: (rows) => <span className={styles.cellval}>{fmt(sumOf(rows, "reams"))}</span>,
    },
    {
      key: "reelKg",
      title: "Reel Wt (kg)",
      align: "right",
      getValue: (r) => r.reelKg,
      render: (r) => <span className={styles.cellval}>{fmt(r.reelKg)}</span>,
      renderTotal: (rows) => <span className={styles.cellval}>{fmt(sumOf(rows, "reelKg"))}</span>,
    },
    {
      key: "bundleKg",
      title: "Bundle Wt (kg)",
      align: "right",
      getValue: (r) => r.bundleKg,
      render: (r) => <span className={styles.cellval}>{fmt(r.bundleKg)}</span>,
      renderTotal: (rows) => <span className={styles.cellval}>{fmt(sumOf(rows, "bundleKg"))}</span>,
    },
    {
      key: "ageing",
      title: "Ageing profile",
      sortable: false,
      searchable: false,
      stopRowClick: true,
      render: (r) => (
        <AgeBar recs={r.recs} byBucket={r.byBucket} maxAge={r.maxAge} onSegmentClick={onAgeSegmentClick} />
      ),
    },
    {
      key: "chev",
      title: "",
      sortable: false,
      searchable: false,
      headerStyle: { width: 34 },
      render: () => <span className={styles.chev}>{Icon.chevron}</span>,
    },
  ];

  return (
    <DataTable
      cols={cols}
      data={visibleRows}
      getRowKey={(r) => r.p}
      onRowClick={(r) => setView({ level: "gsm", product: r.p })}
      emptyState={<EmptyState title="No products match these filters" sub="Try clearing a filter or adjusting your search." />}
    />
  );
}
