import React, { useState, useMemo } from "react";
import styles from "./PrepareDC.module.css";
import {
  STEPS,
  WEIGHT_TOLERANCE_PCT,
  THEORETICAL_WT_PER_UNIT,
  emptyOrderForm,
  SEED_ORDERS,
  SEED_INVOICES,
  SEED_INVOICE_PRODUCTS,
} from "./PrepareDCdata";
import { FaCheck } from "react-icons/fa";

export default function PrepareDC() {
  const [currentStep, setCurrentStep] = useState(0);

  // ---- Step 1 : Order Details ----
  const [orderForm, setOrderForm] = useState(emptyOrderForm);
  const [savedOrders, setSavedOrders] = useState(SEED_ORDERS);

  // ---- Step 2 : Invoice List ----
  const [invoices] = useState(SEED_INVOICES);
  const [selectedInvoiceIds, setSelectedInvoiceIds] = useState([1, 3]);

  // ---- Step 3 : Invoice Details ----
  // rows keyed by `${invoiceId}-${productName}` -> { vehicleTypeNo, reelBdleRemark, assign }
  const [detailMeta, setDetailMeta] = useState({});

  // ---- Step 4 : Approve ----
  const [capturedWt, setCapturedWt] = useState({}); // productName -> captured wt
  const [approved, setApproved] = useState({}); // productName -> true/false

  const progressPct = (currentStep / (STEPS.length - 1)) * 100;

  /* ---------------- Step 1 handlers ---------------- */
  const handleOrderChange = (field, value) =>
    setOrderForm((prev) => ({ ...prev, [field]: value }));

  const handleSaveOrder = () => {
    if (!orderForm.poNumber || !orderForm.customerName) return;
    setSavedOrders((prev) => [...prev, orderForm]);
    setOrderForm(emptyOrderForm);
  };

  /* ---------------- Step 2 handlers ---------------- */
  const toggleInvoiceSelect = (id) => {
    setSelectedInvoiceIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  /* ---------------- Step 3 derived rows ---------------- */
  const invoiceDetailRows = useMemo(() => {
    const rows = [];
    selectedInvoiceIds.forEach((invId) => {
      const invoice = invoices.find((i) => i.id === invId);
      const products = SEED_INVOICE_PRODUCTS[invId] || [];
      products.forEach((p) => {
        const key = `${invId}-${p.productName}`;
        rows.push({
          key,
          invoiceId: invId,
          dnName: invoice?.dnName,
          productName: p.productName,
          qty: p.qty,
          gst: p.gst,
          vehicleTypeNo: detailMeta[key]?.vehicleTypeNo || "",
          noOfBundle: detailMeta[key]?.noOfBundle || "",
          noOfReams: detailMeta[key]?.noOfReams || "",
          noOfReels: detailMeta[key]?.noOfReels || "",
        });
      });
    });
    return rows;
  }, [selectedInvoiceIds, invoices, detailMeta]);

  const totalQtyStep3 = invoiceDetailRows.reduce((sum, r) => sum + Number(r.qty || 0), 0);

  const updateDetailMeta = (key, field, value) => {
    setDetailMeta((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: value },
    }));
  };

  /* ---------------- Step 4 derived totals (grouped by product) ---------------- */
  const approveRows = useMemo(() => {
    const grouped = {};
    invoiceDetailRows.forEach((r) => {
      if (!grouped[r.productName]) {
        grouped[r.productName] = { productName: r.productName, totalQty: 0, totalGst: 0, count: 0 };
      }
      grouped[r.productName].totalQty += Number(r.qty || 0);
      grouped[r.productName].totalGst += Number(r.gst || 0);
      grouped[r.productName].count += 1;
    });
    return Object.values(grouped).map((g) => {
      const theoreticalWt = g.totalQty * THEORETICAL_WT_PER_UNIT;
      const capturedActualWt = Number(capturedWt[g.productName] ?? theoreticalWt);
      const afterSubTotalWt = theoreticalWt - capturedActualWt;
      const diffPct = theoreticalWt ? (Math.abs(afterSubTotalWt) / theoreticalWt) * 100 : 0;
      const overTolerance = diffPct > WEIGHT_TOLERANCE_PCT;
      const isApproved = !!approved[g.productName];
      return {
        productName: g.productName,
        totalQty: g.totalQty,
        totalGst: (g.totalGst / g.count).toFixed(0),
        capturedActualWt,
        theoreticalWt,
        afterSubTotalWt,
        overTolerance,
        isApproved,
      };
    });
  }, [invoiceDetailRows, capturedWt, approved]);

  const handleCapturedWtChange = (productName, value) =>
    setCapturedWt((prev) => ({ ...prev, [productName]: value }));

  const handleApprove = (productName) =>
    setApproved((prev) => ({ ...prev, [productName]: true }));

  /* ---------------- Navigation ----------------
     Steps are always clickable  the user can jump to any
     step directly without needing to fill the current one. */
  const goNext = () => currentStep < STEPS.length - 1 && setCurrentStep((s) => s + 1);
  const goBack = () => currentStep > 0 && setCurrentStep((s) => s - 1);
  const goToStep = (idx) => setCurrentStep(idx);

  /* ---------------- Render ---------------- */
  return (
    <div className={styles.wizardContainer}>
      <div className={styles.wizardCard}>
        <div className={styles.greenHeader}>Prepare DC</div>

        <div className={styles.stepperWrap}>
          <div className={styles.stepper}>
            <div className={styles.stepLineTrack} />
            <div className={styles.stepLineOverlay} style={{ width: `${progressPct}%` }} />
            {STEPS.map((label, idx) => {
              const isActive = idx === currentStep;
              return (
                <div key={label} className={styles.stepItem} onClick={() => goToStep(idx)}>
                  <div className={`${styles.stepIcon} ${isActive ? styles.activeIcon : ""}`}>
                    {idx + 1}
                  </div>
                  <div className={`${styles.stepLabel} ${isActive ? styles.activeLabel : ""}`}>
                    {label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.stepContent}>
          {currentStep === 0 && (
            <OrderDetailsStep
              form={orderForm}
              onChange={handleOrderChange}
              onSave={handleSaveOrder}
              savedOrders={savedOrders}
            />
          )}
          {currentStep === 1 && (
            <InvoiceListStep
              invoices={invoices}
              selectedIds={selectedInvoiceIds}
              onToggle={toggleInvoiceSelect}
            />
          )}
          {currentStep === 2 && (
            <InvoiceDetailsStep
              rows={invoiceDetailRows}
              totalQty={totalQtyStep3}
              onUpdateMeta={updateDetailMeta}
            />
          )}
          {currentStep === 3 && (
            <ApproveStep
              rows={approveRows}
              onCapturedWtChange={handleCapturedWtChange}
              onApprove={handleApprove}
            />
          )}
        </div>

        <div className={styles.stepButtons}>
          <button onClick={goBack} disabled={currentStep === 0}>
            Back
          </button>
          <button onClick={goNext} disabled={currentStep === STEPS.length - 1}>
            {currentStep === STEPS.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Step 1  Order Details
============================================================ */
function OrderDetailsStep({ form, onChange, onSave, savedOrders }) {
  return (
    <div>
      <h3>Order Details</h3>
      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label>PO Number</label>
          <input
            value={form.poNumber}
            onChange={(e) => onChange("poNumber", e.target.value)}
            placeholder="Enter PO number"
          />
        </div>
        <div className={styles.field}>
          <label>PO Date</label>
          <input type="date" value={form.poDate} onChange={(e) => onChange("poDate", e.target.value)} />
        </div>
        <div className={styles.field}>
          <label>Customer Name</label>
          <input
            value={form.customerName}
            onChange={(e) => onChange("customerName", e.target.value)}
            placeholder="Enter customer name"
          />
        </div>
        <div className={styles.field}>
          <label>GST No</label>
          <input
            value={form.gstNo}
            onChange={(e) => onChange("gstNo", e.target.value)}
            placeholder="Enter GST number"
          />
        </div>
        <div className={styles.field} style={{ gridColumn: "1 / -1" }}>
          <label>Delivery Address</label>
          <textarea
            rows={2}
            value={form.deliveryAddress}
            onChange={(e) => onChange("deliveryAddress", e.target.value)}
            placeholder="Enter delivery address"
          />
        </div>
      </div>

      <div className={styles.saveRow}>
        <button onClick={onSave}>Save</button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>PO Number</th>
              <th>PO Date</th>
              <th>Delivery Address</th>
              <th>Customer Name</th>
              <th>GST No</th>
            </tr>
          </thead>
          <tbody>
            {savedOrders.length === 0 ? (
              <tr>
                <td className={styles.emptyRow} colSpan={5}>
                  No order details saved yet
                </td>
              </tr>
            ) : (
              savedOrders.map((o, idx) => (
                <tr key={idx}>
                  <td>{o.poNumber}</td>
                  <td>{o.poDate}</td>
                  <td>{o.deliveryAddress || "Not Provided"}</td>
                  <td>{o.customerName}</td>
                  <td>{o.gstNo || "Not Provided"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================
   Step 2  Invoice List
============================================================ */
function InvoiceListStep({ invoices, selectedIds, onToggle }) {
  return (
    <div>
      <h3>Invoice List</h3>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Invoice Date</th>
              <th>DN Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices.length === 0 ? (
              <tr>
                <td className={styles.emptyRow} colSpan={4}>
                  No invoices found
                </td>
              </tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv.id}>
                  <td>{inv.custName}</td>
                  <td>{inv.invoiceDate}</td>
                  <td>{inv.dnName}</td>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(inv.id)}
                      onChange={() => onToggle(inv.id)}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================
   Step 3  Invoice Details (selected invoices from step 2)
============================================================ */
function InvoiceDetailsStep({ rows, totalQty, onUpdateMeta }) {
  return (
    <div>
      <h3>Invoice Details</h3>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Qty</th>
              <th>Vehicle Type / No</th>
              <th>No of Bundle</th>
              <th>No of Reams</th>
              <th>No of Reels</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className={styles.emptyRow} colSpan={6}>
                  Select invoices in the previous step
                </td>
              </tr>
            ) : (
              <>
                {rows.map((r) => (
                  <tr key={r.key}>
                    <td>{r.productName}</td>
                    <td>{r.qty}</td>
                    <td>
                      <input
                        className={styles.assignInput}
                        value={r.vehicleTypeNo}
                        onChange={(e) => onUpdateMeta(r.key, "vehicleTypeNo", e.target.value)}
                        placeholder="e.g. Truck / KA01AB1234"
                      />
                    </td>
                    <td>
                      <input
                        className={styles.assignInput}
                        style={{ width: 70 }}
                        type="number"
                        value={r.noOfBundle}
                        onChange={(e) => onUpdateMeta(r.key, "noOfBundle", e.target.value)}
                        placeholder="0"
                      />
                    </td>
                    <td>
                      <input
                        className={styles.assignInput}
                        style={{ width: 70 }}
                        type="number"
                        value={r.noOfReams}
                        onChange={(e) => onUpdateMeta(r.key, "noOfReams", e.target.value)}
                        placeholder="0"
                      />
                    </td>
                    <td>
                      <input
                        className={styles.assignInput}
                        style={{ width: 70 }}
                        type="number"
                        value={r.noOfReels}
                        onChange={(e) => onUpdateMeta(r.key, "noOfReels", e.target.value)}
                        placeholder="0"
                      />
                    </td>
                  </tr>
                ))}
                <tr className={styles.totalRow}>
                  <td>Total</td>
                  <td>{totalQty}</td>
                  <td colSpan={4}></td>
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================
   Step 4  Approve
============================================================ */
function ApproveStep({ rows, onCapturedWtChange, onApprove }) {
  return (
    <div>
      <h3>Approve</h3>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Total Qty</th>
              <th>Total GST %</th>
              <th>Capture Actual Wt</th>
              <th>Theoretical Wt</th>
              <th> Total Wt</th>
              <th>Approve</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className={styles.emptyRow} colSpan={7}>
                  No products to approve yet
                </td>
              </tr>
            ) : (
              rows.map((r) => {
                // red only while weight variance exceeds tolerance and hasn't been approved yet
                const isRed = r.overTolerance && !r.isApproved;
                return (
                  <tr key={r.productName}>
                    <td>{r.productName}</td>
                    <td>{r.totalQty}</td>
                    <td>{r.totalGst}%</td>
                    <td>
                      <input
                        className={styles.assignInput}
                        type="number"
                        value={r.capturedActualWt}
                        onChange={(e) => onCapturedWtChange(r.productName, e.target.value)}
                      />
                    </td>
                    <td>{r.theoreticalWt}</td>
                    <td
                      style={{
                        color: isRed ? "#d92d2d" : r.isApproved ? "#1e9e4c" : "inherit",
                        fontWeight: isRed || r.isApproved ? 700 : 400,
                      }}
                    >
                      {r.afterSubTotalWt}
                    </td>
                    <td>
                      <button
                        className={`${styles.approveIcon} ${
                          isRed ? styles.approveIconRed : styles.approveIconGreen
                        }`}
                        onClick={() => isRed && onApprove(r.productName)}
                        title={isRed ? "Weight variance exceeds 10%  click to approve" : "Approved"}
                      >
                        <FaCheck/>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
