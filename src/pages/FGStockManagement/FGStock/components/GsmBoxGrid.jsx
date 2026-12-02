// components/GsmBoxGrid.jsx
import React, { useMemo } from "react";
import EmptyState from "./EmptyState";
import Icon from "./icons";
import { AGE_BUCKETS, AGE_LABEL, AGE_COLOR, RECORDS } from "../data";
import { fmt, sumOf } from "../utils/helpers";
import styles from "./GsmBoxGrid.module.css";

export default function GsmBoxGrid({ filtered, view, setView, onAgeSegmentClick }) {
  const gsms = useMemo(
    () => [...new Set(RECORDS.filter((r) => r.product === view.product).map((r) => r.gsm))],
    [view.product]
  );

  const visibleGsms = filtered.length ? gsms.filter((g) => filtered.some((r) => r.gsm === g)) : gsms;

  if (visibleGsms.length === 0) {
    return (
      <EmptyState
        title="No matching lots for this product"
        sub="Adjust the unit, location or order-type filter."
      />
    );
  }

  return (
    <div className={styles.gsmStripList}>
      <div className={styles.gsmStripScroll}>
        <table className={styles.gsmStripTable}>
          <thead>
            <tr>
              <th className={styles.gsmColHeader}>GSM</th>
              {AGE_BUCKETS.map((b) => (
                <th key={b}>
                  <div className={styles.thInner}>
                    <span>{AGE_LABEL[b]}</span>
                    <span className={styles.thIcons}>
                      <span className={styles.thIcon} title="Ageing bucket, fixed order">
                        {Icon.sortArrows}
                      </span>
                      <span className={styles.thIcon} title="Shift+Click a cell to search customers">
                        {Icon.colSearch}
                      </span>
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {visibleGsms.map((g) => {
              const recsForGsm = filtered.filter((r) => r.gsm === g);

              return (
                <tr key={g}>
                  <td className={styles.gsmRowLabelCell}>
                    <span className={styles.gsmChip}>GSM {g}</span>
                  </td>

                  {AGE_BUCKETS.map((b) => {
                    const recs = recsForGsm.filter((r) => r.bucket === b);
                    const reel = sumOf(recs, "reel");
                    const bundles = sumOf(recs, "bundles");
                    const reams = sumOf(recs, "reams");
                    const isZero = bundles === 0 && reel === 0;

                    const orderNos = [...new Set(recs.map((r) => r.orderNo).filter(Boolean))];
                    const rackCount = new Set(recs.map((r) => r.rack)).size;
                    const cellTitle = orderNos.length
                      ? `Orders: ${orderNos.join(", ")}\nRacks: ${rackCount}\nClick to open rack list, Shift+Click for customer view`
                      : "No stock in this range";

                    return (
                      <td
                        key={b}
                        className={`${styles.gsmStripCell} ${isZero ? styles.zero : ""}`}
                        title={cellTitle}
                        onClick={(e) => {
                          if (isZero) return;
                          if (e.shiftKey) {
                            onAgeSegmentClick(b, recs);
                          } else {
                            setView({ level: "racks", product: view.product, gsm: g, bucket: b });
                          }
                        }}
                      >
                        <span
                          className={styles.gsmStripNumDotted}
                          style={isZero ? undefined : { borderColor: AGE_COLOR[b] }}
                        >
                          {fmt(reel)} / {fmt(bundles)} / {fmt(reams)}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}