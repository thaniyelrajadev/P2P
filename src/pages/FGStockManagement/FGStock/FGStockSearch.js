// App.jsx
import React, { useMemo, useState } from "react";
import "./styles/variables.css";
import styles from "./App.module.css";

// import Sidebar from "./components/Sidebar";
import HeadingCrumbs from "./components/HeadingCrumbs";
import SummaryCards from "./components/SummaryCards";
import FilterBar from "./components/FilterBar";
import ProductsTable from "./components/ProductsTable";
import GsmBoxGrid from "./components/GsmBoxGrid";
import RackTable from "./components/RackTable";
import InlineDetailTable from "./components/InlineDetailTable";
import CheckoutPage from "./components/CheckoutPageold";
import DispatchPage from "./components/DispatchPage";
import Icon from "./components/icons";

import { AGE_LABEL, RECORDS } from "./data";
import { applyFilters } from "./utils/helpers";

export default function App() {
  const [page, setPage] = useState("inventory");
  const [filters, setFilters] = useState({ unit: "all", location: "all", orderType: "all", customer: "all", search: "" });
  const [view, setView] = useState({ level: "products" });
  const [statsOpen, setStatsOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [dispatched, setDispatched] = useState([]);
  const [checkedOutKeys, setCheckedOutKeys] = useState(() => new Set());

  const openAgeSegment = (bucket, rows) => {
    setDetail({ kind: "age", bucket, rows });
  };

  const handleCheckout = (row) => {
    setDispatched((d) => [...d, { ...row, dispatchedAt: new Date().toISOString() }]);
    setCheckedOutKeys((s) => {
      const next = new Set(s);
      next.add(row.orderNo + row.rack);
      return next;
    });
  };

  const handleCheckoutOrder = (rowsToCheckout) => {
    const now = new Date().toISOString();
    setDispatched((d) => [...d, ...rowsToCheckout.map((r) => ({ ...r, dispatchedAt: now }))]);
    setCheckedOutKeys((s) => {
      const next = new Set(s);
      rowsToCheckout.forEach((r) => next.add(r.orderNo + r.rack));
      return next;
    });
  };

  const filteredAll = useMemo(
    () => applyFilters(RECORDS, filters).filter((r) => !checkedOutKeys.has(r.orderNo + r.rack)),
    [filters, checkedOutKeys]
  );

  // Independent of the inventory filter bar  used by the dedicated Checkout page.
  const pendingCheckoutRows = useMemo(
    () => RECORDS.filter((r) => !checkedOutKeys.has(r.orderNo + r.rack)),
    [checkedOutKeys]
  );

  const isCustomerFilterActive = filters.customer !== "all";
  const isDetailActive = !!detail || isCustomerFilterActive;

  React.useEffect(() => {
    const q = filters.search.trim().toLowerCase();

    if (!q) {
      setDetail((d) => (d?.kind === "order" ? null : d));
      return;
    }

    const matchingOrderNos = [...new Set(
      RECORDS.filter((r) => r.orderNo && r.orderNo.toLowerCase().includes(q)).map((r) => r.orderNo)
    )];

    if (matchingOrderNos.length === 1) {
      const rows = RECORDS.filter(
        (r) => r.orderNo === matchingOrderNos[0] && !checkedOutKeys.has(r.orderNo + r.rack)
      );
      setDetail({ kind: "order", orderNo: matchingOrderNos[0], rows });
    }
  }, [filters.search, checkedOutKeys]);

  const scopedRecords = useMemo(() => {
    if (view.level === "products") return filteredAll;
    if (view.level === "gsm") return filteredAll.filter((r) => r.product === view.product);
    return filteredAll.filter((r) => r.product === view.product && r.gsm === view.gsm && r.bucket === view.bucket);
  }, [filteredAll, view]);

  const activeDetail = useMemo(() => {
    if (detail) return detail;

    if (isCustomerFilterActive) {
      return {
        kind: "customer",
        customer: filters.customer,
        rows: filteredAll,
      };
    }

    return null;
  }, [detail, isCustomerFilterActive, filters.customer, filteredAll]);

  const panelSub = activeDetail
    ? activeDetail.kind === "age"
      ? `${AGE_LABEL[activeDetail.bucket]}  customer-wise stock`
      : activeDetail.kind === "order"
        ? `Order ${activeDetail.orderNo}  location & customer`
        : `${filters.customer}  products & locations`
    : view.level === "products"
      ? "Click a row to open its GSM & ageing breakdown · click an ageing bar segment for customer detail"
      : view.level === "gsm"
        ? "Click a tile for its rack list, or Shift+Click a tile for customer-wise detail"
        : "Exact rack locations & customer  ready for dispatch pick-list";

  const rowsCountLabel =
    view.level === "products"
      ? `${scopedRecords.length ? new Set(scopedRecords.map((r) => r.product)).size : 0} products`
      : view.level === "gsm"
        ? `${new Set(RECORDS.filter((r) => r.product === view.product).map((r) => r.gsm)).size} GSM line(s)`
        : `${scopedRecords.length} rack record(s)`;

  const handleBack = () => {
    if (detail?.kind === "order") {
      setDetail(null);
      setFilters((f) => ({ ...f, search: "" }));
      return;
    }

    if (detail?.kind === "age") {
      setDetail(null);
      return;
    }

    if (isCustomerFilterActive) {
      setFilters((f) => ({ ...f, customer: "all" }));
      setView({ level: "products" });
      return;
    }

    setView(
      view.level === "racks"
        ? { level: "gsm", product: view.product }
        : { level: "products" }
    );
  };

  return (
    <div className={styles.appShellWithSidebar}>
      {/* <Sidebar
        page={page}
        setPage={setPage}
        checkoutCount={pendingCheckoutRows.length}
        dispatchCount={dispatched.length}
      /> */}

      <div className={styles.shell}>
        <div className={styles.masthead}>
          <div className={styles.brand}>
            {/* Inventory breadcrumb isn't needed on the Checkout and
                Dispatch pages  only shown for Inventory. */}
            {/* {page === "inventory" && <HeadingCrumbs view={view} setView={setView} />} */}
          </div>

          <div className={styles.mastheadActions}>
            {/* {page === "inventory" && (view.level !== "products" || isDetailActive) && (
              <button className={styles.iconBtn} title="Back" aria-label="Back" onClick={handleBack}>
                {Icon.back}
              </button>
            )} */}

            {/* {page === "inventory" && (
              <button
                className={`${styles.iconBtn} ${statsOpen ? styles.active : ""}`}
                title="Toggle stat cards"
                aria-pressed={statsOpen}
                onClick={() => setStatsOpen((s) => !s)}
              >
                {Icon.stats}
              </button>
            )} */}
          </div>
        </div>

        {page === "inventory" && (
          <>
            <SummaryCards open={statsOpen} records={activeDetail ? activeDetail.rows : scopedRecords} />
            <FilterBar filters={filters} setFilters={setFilters} />
          </>
        )}

        <div className={styles.panel}>
          { page === "inventory" && (
            <div className={styles.panelHead}>
              <div className={styles.brand}>
                <HeadingCrumbs view={view} setView={setView} />
              </div>

              {(view.level !== "products" || isDetailActive) && (
                <button className={styles.iconBtn} title="Back" aria-label="Back" onClick={handleBack}>
                  {Icon.back}
                </button>
              )}
            </div>
          )}

          {page === "dispatch" ? (
            <DispatchPage rows={dispatched} />
          ) : page === "checkout" ? (
            <CheckoutPage rows={pendingCheckoutRows} onCheckout={handleCheckout} onCheckoutOrder={handleCheckoutOrder} />
          ) : (
            <>
              {activeDetail && <InlineDetailTable detail={activeDetail} />}

              {!activeDetail && view.level === "products" && (
                <ProductsTable filtered={filteredAll} setView={setView} onAgeSegmentClick={openAgeSegment} />
              )}
              {!activeDetail && view.level === "gsm" && (
                <GsmBoxGrid filtered={scopedRecords} view={view} setView={setView} onAgeSegmentClick={openAgeSegment} />
              )}
              {!activeDetail && view.level === "racks" && <RackTable filtered={scopedRecords} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
