// components/SummaryCards.jsx
import React from "react";
import { sumOf, fmt } from "../utils/helpers";
import styles from "./SummaryCards.module.css";

export default function SummaryCards({ open, records }) {
  const reel = sumOf(records, "reel");
  const bundles = sumOf(records, "bundles");
  const reams = sumOf(records, "reams");
  const reelKg = sumOf(records, "reelKg");
  const bundleKg = sumOf(records, "bundleKg");
  const critical = sumOf(records.filter((r) => r.bucket === ">120"), "bundles");

  return (
    <div className={`${styles.summary} ${open ? styles.open : ""}`}>
      <div className={`${styles.sumCard} ${styles.accent}`}>
        <div className={styles.tag}>Total reel</div>
        <div className={styles.val}>{fmt(reel)}</div>
        <div className={styles.sub}>{records.length} stock line{records.length === 1 ? "" : "s"} in scope</div>
      </div>
      <div className={styles.sumCard}>
        <div className={styles.tag}>Total bundles</div>
        <div className={styles.val}>{fmt(bundles)}</div>
        <div className={styles.sub}>across current filters</div>
      </div>
      <div className={styles.sumCard}>
        <div className={styles.tag}>Total reams</div>
        <div className={styles.val}>{fmt(reams)}</div>
        <div className={styles.sub}>across current filters</div>
      </div>
      <div className={styles.sumCard}>
        <div className={styles.tag}>Reel weight</div>
        <div className={styles.val}>
          {fmt(reelKg)} <span className={styles.unit}>kg</span>
        </div>
        <div className={styles.sub}>net reel weight</div>
      </div>
      <div className={styles.sumCard}>
        <div className={styles.tag}>Bundle weight</div>
        <div className={styles.val}>
          {fmt(bundleKg)} <span className={styles.unit}>kg</span>
        </div>
        <div className={styles.sub}>net bundle weight</div>
      </div>
      <div className={styles.sumCard}>
        <div className={styles.tag} style={{ color: "var(--age-6)" }}>&gt; 120 days</div>
        <div className={styles.val} style={{ color: "var(--age-6)" }}>{fmt(critical)}</div>
        <div className={styles.sub}>bundles — prioritise dispatch</div>
      </div>
    </div>
  );
}
