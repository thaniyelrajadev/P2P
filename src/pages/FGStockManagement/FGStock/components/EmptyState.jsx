// components/EmptyState.jsx
import React from "react";
import Icon from "./icons";
import styles from "./EmptyState.module.css";

export default function EmptyState({ title, sub }) {
  return (
    <div className={styles.emptyState}>
      {Icon.crate}
      <h3>{title}</h3>
      <p>{sub}</p>
    </div>
  );
}
