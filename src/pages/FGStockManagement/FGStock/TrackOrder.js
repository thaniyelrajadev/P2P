import React, { useMemo, useState } from "react";
import DataTable from "./components/DataTable";
import TrackOrderFilterBar from "./TrackOrderFilterBar";
import Icon from "./components/icons";
import styles from "./TrackOrder.module.css";
import { TRACK_ORDER_DATA } from "./trackOrderData";
import { FaArrowLeft } from "react-icons/fa";
import { px } from "framer-motion";

function withBalance(row) {
  return { ...row, balanceQty: row.orderQty - row.dispatchQty };
}

const ALL_ORDERS = TRACK_ORDER_DATA.map(withBalance);

const emptyFilters = {
  dealer: "all",
  customer: "all",
  orderNo: "all",
  ccDateFrom: "",
  ccDateTo: "",
  search: "",
};

function countActive(f) {
  return Object.entries(f).filter(([k, v]) => (k === "search" ? v.trim() : v !== "all" && v !== "")).length;
}

// Shared qty column definitions used at both the product level (summed)
// and the order level (per-order), so the two tables stay visually identical.
function qtyCols() {
  return [
    { key: "orderQty", title: "ORDER QTY", align: "right", width: 130, getValue: (r) => r.orderQty },
    { key: "plannedQty", title: "PLANNED QTY", align: "right", width: 130, getValue: (r) => r.plannedQty },
    { key: "rewindQty", title: "RE-WIND QTY", align: "right", width: 130, getValue: (r) => r.rewindQty },
    { key: "conversionQty", title: "CONVERSION QTY", align: "right", width: 150, getValue: (r) => r.conversionQty },
    { key: "fgQty", title: "FG QTY", align: "right", width: 120, getValue: (r) => r.fgQty },
    { key: "dispatchQty", title: "DISPATCH QTY", align: "right", width: 140, getValue: (r) => r.dispatchQty },
    { key: "balanceQty", title: "BALANCE QTY", align: "right", width: 140, getValue: (r) => r.balanceQty },
  ].map((c) => ({
    ...c,
    renderTotal: (rows) => rows.reduce((sum, r) => sum + (Number(c.getValue(r)) || 0), 0),
  }));
}

export default function TrackOrder() {
  // Apply button removed: filters now take effect immediately as the user
  // edits them. There's a single filter state instead of draft/applied.
  const [filters, setFilters] = useState(emptyFilters);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const dealers = useMemo(() => [...new Set(ALL_ORDERS.map((o) => o.dealer))], []);
  const customers = useMemo(() => [...new Set(ALL_ORDERS.map((o) => o.customer))], []);

  const handleReset = () => setFilters(emptyFilters);

  // Orders after applying the current filter set.
  const filteredOrders = useMemo(() => {
    let out = ALL_ORDERS;
    const f = filters;

    if (f.dealer !== "all") out = out.filter((o) => o.dealer === f.dealer);
    if (f.customer !== "all") out = out.filter((o) => o.customer === f.customer);
    if (f.orderNo !== "all") out = out.filter((o) => o.orderNo === f.orderNo);
    if (f.ccDateFrom) out = out.filter((o) => o.ccDate >= f.ccDateFrom);
    if (f.ccDateTo) out = out.filter((o) => o.ccDate <= f.ccDateTo);

    if (f.search.trim()) {
      const q = f.search.trim().toLowerCase();
      out = out.filter(
        (o) =>
          o.customer.toLowerCase().includes(q) ||
          o.orderNo.toLowerCase().includes(q) ||
          o.product.toLowerCase().includes(q)
      );
    }

    return out;
  }, [filters]);

  // Order No. options narrow live off dealer/customer selections.
  const orderNos = useMemo(() => {
    let out = ALL_ORDERS;
    if (filters.dealer !== "all") out = out.filter((o) => o.dealer === filters.dealer);
    if (filters.customer !== "all") out = out.filter((o) => o.customer === filters.customer);
    return [...new Set(out.map((o) => o.orderNo))];
  }, [filters.dealer, filters.customer]);

  // Level 1: one row per product, quantities summed across its orders.
  const productRows = useMemo(() => {
    const byProduct = new Map();
    filteredOrders.forEach((o) => {
      const existing = byProduct.get(o.product) || {
        product: o.product,
        orderQty: 0,
        plannedQty: 0,
        rewindQty: 0,
        conversionQty: 0,
        fgQty: 0,
        dispatchQty: 0,
        balanceQty: 0,
        orderCount: 0,
      };
      existing.orderQty += o.orderQty;
      existing.plannedQty += o.plannedQty;
      existing.rewindQty += o.rewindQty;
      existing.conversionQty += o.conversionQty;
      existing.fgQty += o.fgQty;
      existing.dispatchQty += o.dispatchQty;
      existing.balanceQty += o.balanceQty;
      existing.orderCount += 1;
      byProduct.set(o.product, existing);
    });
    return [...byProduct.values()];
  }, [filteredOrders]);

  // Level 2: individual orders for whichever product is selected.
  const orderRowsForProduct = useMemo(() => {
    if (!selectedProduct) return [];
    return filteredOrders.filter((o) => o.product === selectedProduct);
  }, [filteredOrders, selectedProduct]);

  const productCols = useMemo(
    () => [
      {
        key: "product",
        title: "PRODUCT",
        align: "left",
        width: 220,
        getValue: (r) => r.product,
        render: (r) => (
          <span style={{ fontWeight: 700, color: "#1b3a5c" }}>
            {r.product}
            <span style={{ fontWeight: 500, color: "#6b7280", marginLeft: 6 }}>
              ({r.orderCount} order{r.orderCount === 1 ? "" : "s"})
            </span>
          </span>
        ),
      },
      ...qtyCols(),
    ],
    []
  );

  const orderCols = useMemo(
    () => [
      { key: "customer", title: "CUSTOMER", align: "left", width: 190, getValue: (r) => r.customer },
      { key: "orderNo", title: "ORDER NO.", align: "left", width: 130, getValue: (r) => r.orderNo },
      {
        key: "ccDate",
        title: "CC.DATE",
        align: "left",
        width: 120,
        getValue: (r) => r.ccDate,
        render: (r) =>
          new Date(r.ccDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      },
      ...qtyCols(),
    ],
    []
  );

  return (
    <div className={styles.page}>
      <TrackOrderFilterBar
        filters={filters}
        setFilters={setFilters}
        dealers={dealers}
        customers={customers}
        orderNos={orderNos}
        onReset={handleReset}
        appliedCount={countActive(filters)}
      />

      <div className={styles.stage}>
        <div className={`${styles.panel} ${styles.productPanel} ${selectedProduct ? styles.productPanelPushed : ""}`}>
          <DataTable
            cols={productCols}
            data={productRows}
            getRowKey={(r) => r.product}
            onRowClick={(r) => setSelectedProduct(r.product)}
            emptyState="No products match the selected filters."
            stickyColCount={1}
          />
        </div>

        <div className={`${styles.panel} ${styles.orderPanel} ${selectedProduct ? styles.orderPanelVisible : ""}`}>
          {selectedProduct && (
            <>
              <div className={styles.drilldownHeader}>
                <span className={styles.drilldownTitle}>
                  {selectedProduct}
                 
                </span>
                <button className={styles.backBtn} onClick={() => setSelectedProduct(null)}>
                   <FaArrowLeft color="blue" size="12px" />Back
                </button>
              </div>
              <DataTable
                cols={orderCols}
                data={orderRowsForProduct}
                getRowKey={(r) => r.orderNo}
                emptyState="No orders match the selected filters."
                stickyColCount={3}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
