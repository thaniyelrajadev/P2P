import React, { useEffect, useState } from "react";
import classes from "./RollCard.module.css";
import { FaEdit, FaPrint, FaTimes, FaTrash } from "react-icons/fa";
import QcRollCard from "./RollQCDetails";


const DEFAULT_QC_STATUS_OPTIONS = ["Re-work", "Prime", "NCP", "Mix"];

const DEFAULT_ITEM_STATUS_OPTIONS = ["Re-work", "Prime", "NCP", "Mix"];

const fmt = (val) => {
  if (val === undefined || val === null || val === "") return "-";
  const num = Number(val);
  if (Number.isNaN(num)) return val;
  return num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const RollCardQc = ({
  data,
  open,
  onClose,
  onItemsChange,
  readOnly = false,
  qcMode = false,
  qcStatusOptions = DEFAULT_QC_STATUS_OPTIONS,
  itemStatusOptions = DEFAULT_ITEM_STATUS_OPTIONS,
  onSaveQc,
}) => {
  const [items, setItems] = useState([]);
  const [remarkDrafts, setRemarkDrafts] = useState({});
  const [editingRemarkIdx, setEditingRemarkIdx] = useState(null);

  // QC-mode-only state: the overall QC note and the final roll status the
  // user is about to commit. Both reset whenever a different roll card is
  // opened, and both seed from whatever the record already carries (so
  // re-opening a partially-reviewed roll doesn't lose progress).
  const [qcNote, setQcNote] = useState("");
  const [selectedStatus, setSelectedStatus] = useState(null);

  useEffect(() => {
    // Each item now also carries its own `status` (defaults to "" i.e.
    // "not yet set") alongside its `remarks`, seeded from whatever the
    // record already has so re-opening a partially-reviewed roll keeps
    // previously entered item-level status/remarks.
    const nextItems = data?.items
      ? data.items.map((it) => ({ status: "", remarks: "", ...it }))
      : [];

    setItems(nextItems);
    setRemarkDrafts(
      nextItems.reduce((drafts, item, idx) => {
        drafts[idx] = item.remarks || "";
        return drafts;
      }, {})
    );
    setEditingRemarkIdx(null);
    setQcNote(data?.qcNote || "");
    setSelectedStatus(data?.qcStatus && data.qcStatus !== "Hold" ? data.qcStatus : null);
  }, [data]);

  const updateItems = (updater) => {
    if (readOnly) return;
    setItems((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      onItemsChange && onItemsChange(next);
      return next;
    });
  };

  const handleItemStatusChange = (idx, status) => {
    if (readOnly) return;
    updateItems((prev) => prev.map((it, i) => (i === idx ? { ...it, status } : it)));
  };

  const handleRemarkDraftChange = (idx, value) => {
    if (readOnly) return;
    setRemarkDrafts((prev) => ({ ...prev, [idx]: value }));
  };

  const commitRemark = (idx) => {
    if (readOnly) return;
    const remark = (remarkDrafts[idx] || "").trim();
    if (!remark) return;

    updateItems((prev) => prev.map((it, i) => (i === idx ? { ...it, remarks: remark } : it)));
    setRemarkDrafts((prev) => ({ ...prev, [idx]: remark }));
    setEditingRemarkIdx(null);
  };

  const deleteRemark = (idx) => {
    if (readOnly) return;
    updateItems((prev) => prev.map((it, i) => (i === idx ? { ...it, remarks: "" } : it)));
    setRemarkDrafts((prev) => ({ ...prev, [idx]: "" }));
    setEditingRemarkIdx(null);
  };

  const startEditRemark = (idx, remarks) => {
    if (readOnly) return;
    setRemarkDrafts((prev) => ({ ...prev, [idx]: remarks || "" }));
    setEditingRemarkIdx(idx);
  };

  const handleRemarkKeyDown = (e, idx) => {
    if (readOnly) return;
    if (e.key === "Enter") {
      e.preventDefault();
      commitRemark(idx);
    }
  };

  const handleSelectStatus = (status) => {
    if (readOnly) return;
    setSelectedStatus(status);
  };

  const handleSaveQc = () => {
    if (readOnly || !selectedStatus) return;
    onSaveQc &&
      onSaveQc({
        status: selectedStatus,
        qcNote: qcNote.trim(),
        items,
      });
  };

  const set = data?.set || {};
  const showQcFooter = qcMode && !readOnly;
  const itemsColSpan = readOnly ? 7 : 8;

  return (
    <div
      className={`${classes["rc-backdrop"]} ${open ? classes["rc-backdrop-open"] : ""}`}
      onClick={onClose}
    >
      <div
        className={`${classes["roll-card"]} ${open ? classes["open"] : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={classes["rc-header"]}>
          <div>
            <p className={classes["rc-eyebrow"]}>
              {readOnly ? "Roll Card (View Only)" : showQcFooter ? "Roll Card - QC Handling" : "Roll Card"}
            </p>
            <h3 className={classes["rc-title"]}>
              Parent Roll No. <span>{data?.parentRollNo || "-"}</span>
            </h3>
          </div>
          <div className={classes["rc-header-actions"]}>
            <button className={classes["rc-print"]} onClick={() => window.print()} title="Print Roll Card">
              <FaPrint /> Print
            </button>
            <button className={classes["rc-close"]} onClick={onClose} title="Close">
              <FaTimes color="blue" />
            </button>
          </div>
        </div>

        <div className={classes["rc-body"]}>
          <table className={classes["rc-details-table"]}>
            <tbody>
              <tr>
                <th>Date</th>
                <td>
                  {data?.date || "-"} {data?.time ? `- ${data.time}` : ""}
                </td>
                <th>MA No.</th>
                <td>{data?.maNo || "-"}</td>
              </tr>
              <tr>
                <th>Shift</th>
                <td>{data?.shift || "-"}</td>
                <th>Lot No.</th>
                <td>{data?.lotNo || "-"}</td>
              </tr>
              <tr>
                <th>GSM</th>
                <td>{data?.gsm || "-"}</td>
                <th>Quality</th>
                <td>{data?.quality || "-"}</td>
              </tr>
              <tr>
                <th>D.COM</th>
                <td className={classes["rc-mono"]}>{data?.dCom || "-"}</td>
                <th>Rate</th>
                <td>{data?.rate !== undefined ? fmt(data.rate) : "-"}</td>
              </tr>
              <tr>
                <th>ID / OD</th>
                <td>{data?.idOd || "-"}</td>
                <th>Remarks</th>
                <td>{data?.remarks || "-"}</td>
              </tr>
            </tbody>
          </table>

          <table className={classes["rc-set-table"]}>
            <thead>
              <tr>
                <th>Set No.</th>
                <th>Length Set Point (MT)</th>
                <th>Weight (KG)</th>
                <th>Rewound Wt.</th>
                <th>Trim Wt.</th>
                <th>Repulp Wt.</th>
                <th>Total Wt.</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{set.setNo ?? "-"}</td>
                <td>{fmt(set.lengthSetPoint)}</td>
                <td>{fmt(set.weight)}</td>
                <td>{fmt(data?.rewoundWeight)}</td>
                <td>{fmt(data?.trimWeight)}</td>
                <td>{fmt(data?.repulpWeight)}</td>
                <td className={classes["rc-total-cell"]}>{fmt(data?.totalWeight)}</td>
              </tr>
            </tbody>
          </table>

          <div className={classes["rc-section-title"]}>Items</div>
          <table className={classes["rc-items-table"]}>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>GSM</th>
                <th>Size A</th>
                <th>Size B</th>
                <th>Customer Name</th>
                <th>Status</th>
                <th>Remarks</th>
                {!readOnly && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={itemsColSpan} className={classes["rc-empty-row"]}>
                    No items linked to this roll.
                  </td>
                </tr>
              ) : (
                items.map((item, idx) => (
                  <tr key={`${item.itemCode}-${idx}`}>
                    <td className={classes["rc-mono"]}>{item.itemCode}</td>
                    <td>{item.gsm ?? data?.gsm ?? "-"}</td>
                    <td>{fmt(item.sizeA)}</td>
                    <td>{fmt(item.sizeB)}</td>
                    <td>{item.customerName || "-"}</td>

                    {/* Per-item Status */}
                    <td>
                      {readOnly ? (
                        <span
                          style={{
                            display: "inline-block",
                            padding: "2px 8px",
                            borderRadius: "4px",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            backgroundColor: item.status ? "#e7f5ff" : "#f1f3f5",
                            color: item.status ? "#1971c2" : "#adb5bd",
                          }}
                        >
                          {item.status || "-"}
                        </span>
                      ) : (
                        <select
                          value={item.status || ""}
                          onChange={(e) => handleItemStatusChange(idx, e.target.value)}
                          style={{
                            padding: "5px 8px",
                            borderRadius: "4px",
                            border: "1px solid #ced4da",
                            fontSize: "0.8rem",
                            minWidth: "92px",
                          }}
                        >
                          <option value="">Select</option>
                          {itemStatusOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>

                    {/* Per-item Remarks, with inline edit / delete like before */}
                    <td>
                      {readOnly ? (
                        <p className={classes["rc-inline-remark"]}>{item.remarks || "-"}</p>
                      ) : (
                        <div className={classes["rc-item-remarks"]}>
                          {editingRemarkIdx === idx || !item.remarks ? (
                            <input
                              type="text"
                              className={classes["rc-remarks-input"]}
                              placeholder="Type remarks and press Enter"
                              value={remarkDrafts[idx] || ""}
                              onChange={(e) => handleRemarkDraftChange(idx, e.target.value)}
                              onKeyDown={(e) => handleRemarkKeyDown(e, idx)}
                              onBlur={() => commitRemark(idx)}
                              autoFocus={editingRemarkIdx === idx}
                            />
                          ) : (
                            <p className={classes["rc-inline-remark"]}>{item.remarks}</p>
                          )}
                        </div>
                      )}
                    </td>

                    {!readOnly && (
                      <td>
                        {item.remarks ? (
                          <div className={classes["rc-remark-actions"]}>
                            <button
                              type="button"
                              onClick={() => startEditRemark(idx, item.remarks)}
                              title="Edit remark"
                            >
                              <FaEdit color="blue" />
                            </button>
                            <button type="button" onClick={() => deleteRemark(idx)} title="Delete remark">
                              <FaTrash color="blue" />
                            </button>
                          </div>
                        ) : (
                          <span className={classes["rc-no-action"]}>-</span>
                        )}
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {showQcFooter && (
            <div className={classes["rc-qc-section"]}>
              <div className={classes["rc-section-title"]}>QC Remarks</div>
              <textarea
                className={classes["rc-qc-textarea"]}
                placeholder="Enter overall QC observations for this roll..."
                value={qcNote}
                onChange={(e) => setQcNote(e.target.value)}
                rows={3}
              />

              <div className={classes["rc-section-title"]}>Set Roll Status</div>
              <p className={classes["rc-qc-hint"]}>
                Review the item remarks above, then choose the outcome of this QC check.
              </p>
              <div className={classes["rc-status-grid"]}>
                {qcStatusOptions.map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`${classes["rc-status-btn"]} ${
                      selectedStatus === status ? classes["rc-status-btn-active"] : ""
                    }`}
                    onClick={() => handleSelectStatus(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className={classes["rc-footer-actions"]}>
                <button type="button" className={classes["rc-btn-cancel"]} onClick={onClose}>
                  Cancel
                </button>
                <button
                  type="button"
                  className={classes["rc-btn-save"]}
                  disabled={!selectedStatus}
                  onClick={handleSaveQc}
                  title={!selectedStatus ? "Select a status before saving" : "Save QC decision"}
                >
                  Save QC Decision
                </button>
              </div>
            </div>
          )}
        </div>

        <div className={classes["rc-print-footer"]}>
          Roll Card generated on {new Date().toLocaleDateString("en-GB")}
        </div>
      </div>
    </div>
  );
};

export default RollCardQc;
