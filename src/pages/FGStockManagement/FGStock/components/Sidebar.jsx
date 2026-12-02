// // components/Sidebar.jsx
// import React from "react";
// import Icon from "./icons";
// import styles from "./Sidebar.module.css";

// export default function Sidebar({ page, setPage, checkoutCount, dispatchCount }) {
//   const items = [
//     { key: "inventory", label: "Inventory", icon: Icon.boxes },
//     { key: "checkout", label: "Checkout", icon: Icon.tag, count: checkoutCount },
//     { key: "dispatch", label: "Checkout log", icon: Icon.truck, count: dispatchCount },
//   ];

//   return (
//     <div className={styles.sidebar}>
//       <div className={styles.sidebarBrand}>
//         <div className={styles.brandMark}>{Icon.crest}</div>
//       </div>
//       <div className={styles.sidebarNav}>
//         {items.map((it) => (
//           <button
//             key={it.key}
//             className={`${styles.sidebarItem} ${page === it.key ? styles.active : ""}`}
//             onClick={() => setPage(it.key)}
//           >
//             <span className={styles.sidebarIcon}>{it.icon}</span>
//             <span className={styles.sidebarLabel}>{it.label}</span>
//             {!!it.count && <span className={styles.sidebarCount}>{it.count}</span>}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }


// components/Sidebar.jsx
import React from "react";
import Icon from "./icons";
import styles from "./Sidebar.module.css";
import { useStore, setPage } from "./store";
import { RECORDS } from "../data";

export default function Sidebar() {
  const page = useStore((s) => s.page);
  const checkedOutKeys = useStore((s) => s.checkedOutKeys);
  const dispatchCount = useStore((s) => s.dispatched.length);

  const checkoutCount = RECORDS.filter((r) => !checkedOutKeys.has(r.orderNo + r.rack)).length;

  const items = [
    { key: "inventory", label: "Inventory", icon: Icon.boxes },
    { key: "checkout", label: "Checkout", icon: Icon.tag, count: checkoutCount },
    { key: "dispatch", label: "Checkout log", icon: Icon.truck, count: dispatchCount },
  ];

  return (
    <div className={styles.sidebar}>
      <div className={styles.sidebarBrand}>
        <div className={styles.brandMark}>{Icon.crest}</div>
      </div>
      <div className={styles.sidebarNav}>
        {items.map((it) => (
          <button
            key={it.key}
            className={`${styles.sidebarItem} ${page === it.key ? styles.active : ""}`}
            onClick={() => setPage(it.key)}
          >
            <span className={styles.sidebarIcon}>{it.icon}</span>
            <span className={styles.sidebarLabel}>{it.label}</span>
            {!!it.count && <span className={styles.sidebarCount}>{it.count}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}