// components/LocationMiniPopup.jsx
import React from "react";
import Icon from "./icons";
import { fmt, sumOf } from "../utils/helpers";
import styles from "./LocationMiniPopup.module.css";

export default function LocationMiniPopup({ anchor, groups, onPick, onClose }) {
  if (!anchor) return null;

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <div
        className={styles.popup}
        style={{ top: anchor.y, left: anchor.x }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.title}>Stock by location</div>
        {groups.map(([loc, recs]) => (
          <button key={loc} className={styles.row} onClick={() => onPick(loc)}>
            <span className={styles.name}>{Icon.pin}{loc}</span>
            <span className={styles.qty}>
              {fmt(sumOf(recs, "reel"))} / {fmt(sumOf(recs, "bundles"))} / {fmt(sumOf(recs, "reams"))}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
