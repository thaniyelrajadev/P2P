// components/HeadingCrumbs.jsx
import React from "react";
import { AGE_LABEL } from "../data";
import styles from "./HeadingCrumbs.module.css";

export default function HeadingCrumbs({ view, setView }) {
  const goProducts = () => setView({ level: "products" });
  const goGsm = () => setView({ level: "gsm", product: view.product });

  return (
    <div className={styles.crumbs}>
      <button
        className={`${styles.crumbBtn} ${view.level === "products" ? styles.current : ""}`}
        onClick={goProducts}
      >
        Inventory
      </button>
      {(view.level === "gsm" || view.level === "racks") && (
        <>
          <span className={styles.crumbSep}>/</span>
          <button
            className={`${styles.crumbBtn} ${view.level === "gsm" ? styles.current : ""}`}
            onClick={goGsm}
          >
            {view.product}
          </button>
        </>
      )}
      {view.level === "racks" && (
        <>
          <span className={styles.crumbSep}>/</span>
          <button className={`${styles.crumbBtn} ${styles.current}`} disabled>
            GSM {view.gsm} · {AGE_LABEL[view.bucket]}
          </button>
        </>
      )}
    </div>
  );
}
