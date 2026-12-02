// components/AgeBar.jsx
import React from "react";
import { AGE_BUCKETS, AGE_LABEL, AGE_COLOR } from "../data";
import styles from "./AgeBar.module.css";

export default function AgeBar({ recs, byBucket, maxAge, onSegmentClick }) {
  const total = byBucket.reduce((a, b) => a + b, 0);

  if (total === 0) {
    return (
      <div className={styles.agebarWrap}>
        <div className={styles.agebar} />
        <div className={styles.agebarCaption}>No stock in scope</div>
      </div>
    );
  }

  return (
    <div
      className={`${styles.agebarWrap} ${styles.agebarInteractive}`}
      onClick={(e) => e.stopPropagation()}
      title="Click a segment to see which customers hold this stock"
    >
      <div className={styles.agebar}>
        {byBucket.map((v, i) =>
          v > 0 ? (
            <span
              key={i}
              className={styles.agebarSeg}
              title={`${AGE_LABEL[AGE_BUCKETS[i]]} — click to see customers holding this stock`}
              style={{ width: `${(v / total) * 100}%`, background: AGE_COLOR[AGE_BUCKETS[i]] }}
              onClick={(e) => {
                e.stopPropagation();
                onSegmentClick &&
                  onSegmentClick(AGE_BUCKETS[i], recs.filter((r) => r.bucket === AGE_BUCKETS[i]));
              }}
            />
          ) : null
        )}
      </div>
      <div className={styles.agebarCaption}>
        {maxAge >= 0 && (
          <>Oldest lot: <b>{AGE_LABEL[AGE_BUCKETS[maxAge]]}</b> · click a segment for customer detail</>
        )}
      </div>
    </div>
  );
}
