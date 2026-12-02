import React, { useEffect, useState } from "react";
import classes from "./RollQCDetails.module.css";

// SVG Icons (kept local so this stays a fully standalone component)
const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const FiClipboard = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>
);

const QcRollCard = ({ data, open, onClose, onSave }) => {
  const [qcStatus, setQcStatus] = useState("Pending");
  const [qcRemarks, setQcRemarks] = useState("");

  // Re-sync local fields whenever a different record is loaded into the card
  useEffect(() => {
    if (data) {
      setQcStatus(data.qcStatus || "Pending");
      setQcRemarks(data.qcRemarks || "");
    }
  }, [data]);

  if (!data) return null;

  const handleSave = () => {
    if (onSave) onSave({ qcStatus, qcRemarks });
    onClose();
  };

  const items = data.items || [];
  const set = data.set || {};

  return (
    <>
      {/* Backdrop: dims the page behind the drawer, click to dismiss.
          Kept transparent/inert when closed so it never blocks clicks. */}
      <div
        className={`${classes["qc-backdrop"]} ${open ? classes.open : ""}`}
        onClick={onClose}
      />

      <div className={`${classes["qc-drawer"]} ${open ? classes.open : ""}`}>
        <div className={classes["qc-header"]}>
          <div>
            <h3>Roll Card</h3>
            <p className={classes["qc-subtitle"]}>
              Parent Roll: <strong>{data.parentRollNo}</strong> &nbsp;&nbsp; MA No: <strong>{data.maNo}</strong>
            </p>
          </div>
          <button className={classes["qc-close-btn"]} onClick={onClose} title="Close">
            <FiX />
          </button>
        </div>

        <div className={classes["qc-body"]}>
          {/* Header / meta details */}
          <div className={classes["qc-meta-grid"]}>
            <div className={classes["qc-meta-item"]}><span>Date</span><strong>{data.date}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Shift</span><strong>{data.shift}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Lot No</span><strong>{data.lotNo}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Quality</span><strong>{data.quality}</strong></div>
            <div className={classes["qc-meta-item"]}><span>GSM</span><strong>{data.gsm}</strong></div>
            <div className={classes["qc-meta-item"]}><span>D.COM</span><strong>{data.dCom}</strong></div>
            <div className={classes["qc-meta-item"]}><span>ID/OD</span><strong>{data.idOd}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Rate</span><strong>{data.rate}</strong></div>
          </div>

          {/* Weight / set summary */}
          <div className={classes["qc-section-title"]}>Set &amp; Weight Summary</div>
          <div className={classes["qc-meta-grid"]}>
            <div className={classes["qc-meta-item"]}><span>Set No</span><strong>{set.setNo}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Length</span><strong>{set.lengthSetPoint}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Set Weight</span><strong>{set.weight}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Rewound Wt</span><strong>{data.rewoundWeight}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Trim Wt</span><strong>{data.trimWeight}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Repulp Wt</span><strong>{data.repulpWeight}</strong></div>
            <div className={classes["qc-meta-item"]}><span>Total Wt</span><strong>{data.totalWeight}</strong></div>
          </div>

          {/* Item / customer breakdown */}
          <div className={classes["qc-section-title"]}>Item Breakdown</div>
          <div className={classes["qc-items-table-wrapper"]}>
            <table className={classes["qc-items-table"]}>
              <thead>
                <tr>
                  <th>Item Code</th>
                  <th>GSM</th>
                  <th>Size A</th>
                  <th>Size B</th>
                  <th>Customer</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan="5" className={classes["qc-no-data"]}>No items found.</td></tr>
                ) : (
                  items.map((it, idx) => (
                    <tr key={idx}>
                      <td>{it.itemCode}</td>
                      <td>{it.gsm}</td>
                      <td>{it.sizeA}</td>
                      <td>{it.sizeB}</td>
                      <td>{it.customerName}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* QC-specific fields: Status + Remarks */}
          <div className={classes["qc-section-title"]}>
            <FiClipboard /> QC Assessment
          </div>
          <div className={classes["qc-form-grid"]}>
            <div className={classes["qc-form-group"]}>
              <label>Status</label>
              <select value={qcStatus} onChange={(e) => setQcStatus(e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div className={`${classes["qc-form-group"]} ${classes["qc-full-width"]}`}>
              <label>Remarks</label>
              <textarea
                rows={3}
                placeholder="Enter QC remarks / observations..."
                value={qcRemarks}
                onChange={(e) => setQcRemarks(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className={classes["qc-footer"]}>
          <button className={classes["qc-btn-secondary"]} onClick={onClose}>Close</button>
          <button className={classes["qc-btn-save"]} onClick={handleSave}>Save QC Result</button>
        </div>
      </div>
    </>
  );
};

export default QcRollCard;
