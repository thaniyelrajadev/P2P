// components/CheckoutPage.jsx
import React, { useMemo, useRef, useState } from "react";
import DataTable from "./components/DataTable";
import FilterBar from "./components/FilterBar";
import EmptyState from "./components/EmptyState";
import { RECORDS, PRODUCT_COLOR } from "./data";
import styles from "./components/CheckoutPage.module.css";

const PinIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s7-7.6 7-12.2A7 7 0 1 0 5 9.8C5 14.4 12 22 12 22z" />
    <circle cx="12" cy="9.8" r="2.4" />
  </svg>
);

const PersonIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.2 4-6.5 8-6.5s8 2.3 8 6.5" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12.5l2.5 2.5L16 9.5" />
  </svg>
);

const ApproveIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M7.5 12.5l3 3 6-6.5" />
  </svg>
);

function formatDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleString("en-US", { month: "short" });
  return `${day} ${month} ${d.getFullYear()}`;
}

function formatKg(n) {
  return `${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg`;
}

let toastId = 0;

export default function CheckoutPage({ onCheckout }) {
  const [filters, setFilters] = useState({
    unit: "all",
    location: "all",
    orderType: "all",
    customer: "all",
    search: "",
  });
  // Order No. filter  specific to the Checkout page only, rendered by
  // FilterBar next to the Customer filter via the `orderNoFilter` prop.
  const [orderNoValue, setOrderNoValue] = useState("all");

  const [qty, setQty] = useState({});
  const [checkedOut, setCheckedOut] = useState(() => new Set());
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const ORDER_NOS = useMemo(
    () => [...new Set(RECORDS.map((r) => r.orderNo))].sort(),
    []
  );

  const getQty = (key) => qty[key] || { rolls: 0, bundles: 0 };

  const setQtyField = (key, field, value) => {
    const n = Math.max(0, Number(value) || 0);
    setQty((q) => ({ ...q, [key]: { ...getQty(key), [field]: n } }));
  };

  const showToast = (message) => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message }]);
    timers.current[id] = setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
      delete timers.current[id];
    }, 3200);
  };

  const dismissToast = (id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
    if (timers.current[id]) {
      clearTimeout(timers.current[id]);
      delete timers.current[id];
    }
  };

  const handleCheckout = (r) => {
    const q = getQty(r.orderNo);
    setCheckedOut((prev) => new Set(prev).add(r.orderNo));
    showToast(`${r.orderNo} checked out  R ${q.rolls} · B ${q.bundles}`);
    onCheckout && onCheckout(r, q);
  };

  const filteredRecords = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return RECORDS.filter((r) => {
      if (filters.unit !== "all" && r.unit !== filters.unit) return false;
      if (filters.location !== "all" && r.location !== filters.location) return false;
      if (filters.orderType !== "all" && r.orderType !== filters.orderType) return false;
      if (filters.customer !== "all" && r.customer !== filters.customer) return false;
      if (orderNoValue !== "all" && r.orderNo !== orderNoValue) return false;
      if (q) {
        const hay = `${r.customer} ${r.orderNo} ${r.product} ${r.rack}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filters, orderNoValue]);

  const cols = useMemo(
    () => [
      {
        key: "customer",
        title: "Customer",
        getValue: (r) => r.customer,
        render: (r) => (
          <span className={styles.customerCell}>
            <span className={styles.customerIcon}>
              <PersonIcon />
            </span>
            <span className={styles.customerName}>{r.customer}</span>
          </span>
        ),
      },
      {
        key: "orderNo",
        title: "Order No.",
        getValue: (r) => r.orderNo,
        render: (r) => <span className={styles.orderNo}>{r.orderNo}</span>,
      },
      {
        key: "product",
        title: "Product",
        getValue: (r) => r.product,
        render: (r) => (
          <span className={styles.productCell}>
            <span
              className={styles.productDot}
              style={{ background: PRODUCT_COLOR[r.product] || "#888" }}
            />
            <span className={styles.productName}>{r.product}</span>
          </span>
        ),
      },
      {
        key: "location",
        title: "Location",
        getValue: (r) => r.rack,
        render: (r) => (
          <div className={styles.locationCell}>
            <span className={styles.rackBadge}>
              <PinIcon />
              {r.rack}
            </span>
            <div className={styles.locationSub}>
              {r.unit} &middot; {r.location}
            </div>
          </div>
        ),
      },
      {
        key: "ccDate",
        title: "CC.Date",
        getValue: (r) => r.mfg,
        render: (r) => <span className={styles.dateCell}>{formatDate(r.mfg)}</span>,
      },
      {
        key: "ram",
        title: "RL/BDL/RAM",
        align: "right",
        getValue: (r) => r.bundles,
        render: (r) => (
          <span className={styles.ramCell}>
            0 / {r.bundles.toLocaleString()} / {r.reams}
          </span>
        ),
        renderTotal: (list) => {
          const bundles = list.reduce((s, r) => s + r.bundles, 0);
          const reams = list.reduce((s, r) => s + r.reams, 0);
          return (
            <span className={styles.ramCell}>
              0 / {bundles.toLocaleString()} / {reams}
            </span>
          );
        },
      },
      {
        key: "wt",
        title: "RL/BDL WT (KG)",
        align: "right",
        sortable: false,
        searchable: false,
        stopRowClick: true,
        render: (r) => {
          const key = r.orderNo;
          const q = getQty(key);
          const done = checkedOut.has(key);
          return (
            <div className={styles.wtCell}>
              <span className={styles.qtyCell}>
                <span className={styles.qtyLabel}>R</span>
                <input
                  type="number"
                  min="0"
                  className={styles.qtyInput}
                  value={q.rolls}
                  disabled={done}
                  onChange={(e) => setQtyField(key, "rolls", e.target.value)}
                />
                <span className={styles.qtyDot}>&middot;</span>
                <span className={styles.qtyLabel}>B</span>
                <input
                  type="number"
                  min="0"
                  className={styles.qtyInput}
                  value={q.bundles}
                  disabled={done}
                  onChange={(e) => setQtyField(key, "bundles", e.target.value)}
                />
              </span>
              {/* Static weight data pulled straight from stock records */}
              <div className={styles.staticWeight}>{formatKg(r.kg)}</div>
            </div>
          );
        },
        renderTotal: (list) => {
          const rolls = list.reduce((s, r) => s + getQty(r.orderNo).rolls, 0);
          const bundles = list.reduce((s, r) => s + getQty(r.orderNo).bundles, 0);
          const totalKg = list.reduce((s, r) => s + r.kg, 0);
          return (
            <div className={styles.wtCell}>
              <span className={styles.qtyCell}>
                <span className={styles.qtyLabel}>R</span> {rolls}
                <span className={styles.qtyDot}>&middot;</span>
                <span className={styles.qtyLabel}>B</span> {bundles}
              </span>
              <div className={styles.staticWeight}>{formatKg(totalKg)}</div>
            </div>
          );
        },
      },
      {
        key: "action",
        title: "",
        align: "right",
        sortable: false,
        searchable: false,
        stopRowClick: true,
        render: (r) =>
          checkedOut.has(r.orderNo) ? (
            <span className={styles.approvedBadge} title="Checked out">
              <ApproveIcon />
            </span>
          ) : (
            <button
              type="button"
              className={styles.checkoutBtn}
              onClick={() => handleCheckout(r)}
            >
              Checkout
            </button>
          ),
      },
    ],
    [qty, checkedOut]
  );

  return (
    <div className={styles.page}>
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        orderNoFilter={{
          value: orderNoValue,
          options: ORDER_NOS,
          onChange: setOrderNoValue,
        }}
      />

      <DataTable
        cols={cols}
        data={filteredRecords}
        getRowKey={(r) => r.orderNo}
        emptyState={
          <EmptyState
            title="No stock found"
            sub="Try adjusting your filters or search to find what you're looking for."
          />
        }
      />

      <div className={styles.toastStack}>
        {toasts.map((t) => (
          <div key={t.id} className={styles.toast}>
            <span className={styles.toastIcon}>
              <CheckIcon />
            </span>
            <span className={styles.toastMsg}>{t.message}</span>
            <button
              type="button"
              className={styles.toastClose}
              onClick={() => dismissToast(t.id)}
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
