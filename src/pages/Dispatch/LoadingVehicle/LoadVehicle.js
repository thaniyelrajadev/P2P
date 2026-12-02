import React, { useMemo, useState } from "react";
import * as FaIcons from "react-icons/fa";
import NTable from "../ScheduleDispatch/NTable";
import { STATIC_INVOICES, POSITIONS, emptyLoadingRecord } from "./vehicleLoadingData";
import classes from "./VehicleLoading.module.css";

const VehicleLoading = () => {
  const [selectedInvoiceId, setSelectedInvoiceId] = useState(null);

  // productId -> { reel:{front,middle,back}, bundle:{...}, reams:{...} }  (cumulative loaded so far)
  const [loadings, setLoadings] = useState({});

  // productId -> which position (front/middle/back) the row is currently loading into
  const [draftPosition, setDraftPosition] = useState({});

  // productId -> { reel, bundle, reams } text values currently typed in the three qty boxes
  const [draftQty, setDraftQty] = useState({});

  const selectedInvoice = useMemo(
    () => STATIC_INVOICES.find((inv) => inv.id === selectedInvoiceId) || null,
    [selectedInvoiceId]
  );

  const getLoaded = (productId) => loadings[productId] || emptyLoadingRecord();

  const getLoadedTotal = (productId, type) => {
    const rec = getLoaded(productId)[type];
    return rec.front + rec.middle + rec.back;
  };

  const getBalance = (product, type) =>
    Math.max(product[type].available - getLoadedTotal(product.id, type), 0);

  const getDraftPosition = (productId) => draftPosition[productId] || "front";

  const getDraftQty = (productId) => draftQty[productId] || { reel: "", bundle: "", reams: "" };

  const handlePositionChange = (productId, position) => {
    setDraftPosition((prev) => ({ ...prev, [productId]: position }));
  };

  const handleQtyChange = (productId, type, value) => {
    setDraftQty((prev) => ({
      ...prev,
      [productId]: { ...getDraftQty(productId), [type]: value },
    }));
  };

  const handleLoad = (product) => {
    const position = getDraftPosition(product.id);
    const entry = getDraftQty(product.id);

    const reelQty = parseInt(entry.reel, 10) || 0;
    const bundleQty = parseInt(entry.bundle, 10) || 0;
    const reamsQty = parseInt(entry.reams, 10) || 0;

    if (reelQty <= 0 && bundleQty <= 0 && reamsQty <= 0) return;

    if (
      reelQty > getBalance(product, "reel") ||
      bundleQty > getBalance(product, "bundle") ||
      reamsQty > getBalance(product, "reams")
    ) {
      return; // one of the values exceeds its available balance
    }

    setLoadings((prev) => {
      const current = prev[product.id] || emptyLoadingRecord();
      return {
        ...prev,
        [product.id]: {
          reel: { ...current.reel, [position]: current.reel[position] + reelQty },
          bundle: { ...current.bundle, [position]: current.bundle[position] + bundleQty },
          reams: { ...current.reams, [position]: current.reams[position] + reamsQty },
        },
      };
    });

    setDraftQty((prev) => ({ ...prev, [product.id]: { reel: "", bundle: "", reams: "" } }));
  };

  const handlePrint = () => window.print();
  const handleBack = () => setSelectedInvoiceId(null);

  /* ------------------------------ invoice table ------------------------------ */

  const invoiceCols = useMemo(
    () => [
      { title: "Invoice Name", val: "invoiceName", render: (item) => item.invoiceName },
      {
        title: "Assigned Vehicle",
        val: "vehicleNo",
        render: (item) => (
          <button
            type="button"
            className={classes.vehicleLink}
            onClick={() => setSelectedInvoiceId(item.id)}
          >
            <FaIcons.FaTruck className={classes.truckIcon} /> {item.vehicleNo}
          </button>
        ),
      },
      { title: "Driver", val: "driver", render: (item) => item.driver },
      {
        title: "Action",
        render: (item) => (
          <button type="button" className={classes.viewBtn} onClick={() => setSelectedInvoiceId(item.id)}>
            Add Load
          </button>
        ),
      },
    ],
    []
  );

  /* ------------------------------ product table ------------------------------ */

  const productCols = useMemo(() => {
    if (!selectedInvoice) return [];

    const qtyCol = (type, label) => ({
      title: label,
      render: (p) => {
        const balance = getBalance(p, type);
        return (
          <div className={classes.noPrint}>
            <input
              type="number"
              min="0"
              max={balance}
              className={classes.qtyInput}
              value={getDraftQty(p.id)[type]}
              placeholder="0"
              disabled={balance === 0}
              onChange={(e) => handleQtyChange(p.id, type, e.target.value)}
            />
          </div>
        );
      },
    });

    return [
      { title: "Product Name", val: "name", render: (p) => p.name },

      { title: "Avail. Reel", render: (p) => p.reel.available },
      { title: "Avail. Bundle", render: (p) => p.bundle.available },
      { title: "Avail. Reams", render: (p) => p.reams.available },

      {
        title: "Balance Reel",
        render: (p) => (
          <span className={getBalance(p, "reel") === 0 && p.reel.available > 0 ? classes.balanceZero : ""}>
            {getBalance(p, "reel")}
          </span>
        ),
      },
      {
        title: "Balance Bundle",
        render: (p) => (
          <span className={getBalance(p, "bundle") === 0 && p.bundle.available > 0 ? classes.balanceZero : ""}>
            {getBalance(p, "bundle")}
          </span>
        ),
      },
      {
        title: "Balance Reams",
        render: (p) => (
          <span className={getBalance(p, "reams") === 0 && p.reams.available > 0 ? classes.balanceZero : ""}>
            {getBalance(p, "reams")}
          </span>
        ),
      },

      {
        title: "Load Type",
        render: (p) => (
          <div className={classes.noPrint}>
            <select
              className={classes.select}
              value={getDraftPosition(p.id)}
              onChange={(e) => handlePositionChange(p.id, e.target.value)}
            >
              {POSITIONS.map((pos) => (
                <option key={pos.value} value={pos.value}>
                  {pos.label}
                </option>
              ))}
            </select>
          </div>
        ),
      },

      qtyCol("reel", "Reel Qty"),
      qtyCol("bundle", "Bundle Qty"),
      qtyCol("reams", "Reams Qty"),

      {
        title: "Action",
        render: (p) => {
          const entry = getDraftQty(p.id);
          const reelQty = parseInt(entry.reel, 10) || 0;
          const bundleQty = parseInt(entry.bundle, 10) || 0;
          const reamsQty = parseInt(entry.reams, 10) || 0;

          const exceeds =
            reelQty > getBalance(p, "reel") ||
            bundleQty > getBalance(p, "bundle") ||
            reamsQty > getBalance(p, "reams");
          const empty = reelQty <= 0 && bundleQty <= 0 && reamsQty <= 0;

          return (
            <div className={classes.noPrint}>
              <button
                type="button"
                className={classes.loadBtn}
                disabled={empty || exceeds}
                onClick={() => handleLoad(p)}
              >
                Load
              </button>
              {exceeds && <div className={classes.warnText}>Exceeds balance</div>}
            </div>
          );
        },
      },

      {
        title: "Loaded (F / M / B)",
        render: (p) => {
          const loaded = getLoaded(p.id);
          return (
            <div className={classes.loadedBreakdown}>
              {["reel", "bundle", "reams"].map((type) => {
                const rec = loaded[type];
                const has = rec.front || rec.middle || rec.back;
                return (
                  <div key={type} className={has ? classes.loadedLine : classes.loadedLineMuted}>
                    <strong>{type[0].toUpperCase() + type.slice(1)}:</strong> F{rec.front} / M{rec.middle} / B
                    {rec.back}
                  </div>
                );
              })}
            </div>
          );
        },
      },
    ];
  }, [selectedInvoice, loadings, draftPosition, draftQty]);

  /* ------------------------------ render ------------------------------ */

  return (
    <div className={classes.wrapper}>
      {!selectedInvoice && (
        <NTable
          title="Invoices & Assigned Vehicles"
          cols={invoiceCols}
          data={STATIC_INVOICES}
          rows={5}
        />
      )}

      {selectedInvoice && (
        <div className={classes.productSection}>
          <div className={classes.headerBar}>
            <button type="button" className={classes.iconButton} onClick={handleBack} title="Back to invoices">
              <FaIcons.FaArrowLeft color="blue" />
            </button>
            <div>
              <h4 className={classes.title}>{selectedInvoice.invoiceName}</h4>
              <div className={classes.subTitle}>
                <FaIcons.FaTruck className={classes.truckIconSmall} /> {selectedInvoice.vehicleNo} &middot; Driver:{" "}
                {selectedInvoice.driver}
              </div>
            </div>
          </div>

          <NTable
            title="Product Loading Status"
            cols={productCols}
            data={selectedInvoice.products}
            rows={10}
            showPrintIcon
            onPrintClick={handlePrint}
          />

          <div className={classes.printFooter}>
            Printed loading status for vehicle {selectedInvoice.vehicleNo}  {selectedInvoice.invoiceName}
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleLoading;
