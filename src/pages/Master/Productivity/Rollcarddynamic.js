import React, { useEffect, useState } from "react";
import classes from "./RollCard.module.css";
import { FaArrowLeft, FaPrint, FaTimes } from "react-icons/fa";
import useFetch from "use-http";
import api from "../../../Api";

const fmt = (val) => {
  if (val === undefined || val === null || val === "") return "-";
  const num = Number(val);
  if (Number.isNaN(num)) return val;
  return num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const RollCard = ({
  data,
  open,
  onClose,
  onItemsChange,
  readOnly = false,
  qcMode = false,
  onSaveQc,
  embedded = false,
}) => {
  const { post } = useFetch(api);

  const [items, setItems] = useState([]);
  const [qcNote, setQcNote] = useState("");
  const [selectedStatusId, setSelectedStatusId] = useState("");
  const [statusOptions, setStatusOptions] = useState([]);
  const [loadingStatuses, setLoadingStatuses] = useState(false);

  // Fetch status dropdown list where statusType = "RollQc"
  useEffect(() => {
    const fetchStatusOptions = async () => {
      try {
        setLoadingStatuses(true);
        const res = await post("/statusMaster/loadOptionsActive", {
          statusType: "RollQc",
        });
        console.log("res ====>", res)
        if (Array.isArray(res)) {
          setStatusOptions(res);
        }
      } catch (err) {
        console.error("Failed to load RollQc status options:", err);
      } finally {
        setLoadingStatuses(false);
      }
    };

    if (open) {
      fetchStatusOptions();
    }
  }, [open]);

  // Sync state when data changes
  useEffect(() => {
    const nextItems = data?.items ? data.items.map((it) => ({ ...it })) : [];
    setItems(nextItems);
    setQcNote(data?.qcNote || data?.qcRemarks || "");
    setSelectedStatusId(data?.statusId || data?.qcStatusId || "");
  }, [data]);

  const handleSaveQc = () => {
    if (readOnly || !selectedStatusId) return;

    const matchedStatus = statusOptions.find(
      (opt) => String(opt.value) === String(selectedStatusId)
    );

    onSaveQc &&
      onSaveQc({
        statusId: Number(selectedStatusId),
        status: matchedStatus ? matchedStatus.label : "",
        qcRemarks: qcNote.trim(),
        items,
        jumboItemId: data?.jumboItemId,
        jumboId: data?.jumboId,
        itemMapId: data?.itemMapId,
        setNo: data?.set?.setNo,
      });
  };

  const set = data?.set || {};
  const showQcFooter = qcMode && !readOnly;

  const cardContent = (
    <>
      <div className={classes["rc-header"]}>
        <div className={classes["rc-header-titlegroup"]}>
          {embedded && (
            <button
              type="button"
              className={classes["rc-back"]}
              onClick={onClose}
              title="Back to MA Summary"
            >
              <FaArrowLeft color="blue" />
            </button>
          )}
          <div>
            <p className={classes["rc-eyebrow"]}>
              {readOnly ? "Roll Card (View Only)" : showQcFooter ? "Roll Card - QC Handling" : "Roll Card"}
            </p>
            <h3 className={classes["rc-title"]}>
              Parent Roll No. <span>{data?.parentRollNo || "-"}</span>
            </h3>
          </div>
        </div>
        <div className={classes["rc-header-actions"]}>
          <button className={classes["rc-print"]} onClick={() => window.print()} title="Print Roll Card">
            <FaPrint /> Print
          </button>
          {!embedded && (
            <button className={classes["rc-close"]} onClick={onClose} title="Close">
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      <div className={classes["rc-body"]}>
        {/* Section 1: Header / Parent Roll Details */}
        <table className={classes["rc-details-table"]}>
          <tbody>
            <tr>
              <th>Date</th>
              <td>{data?.date || "-"} {data?.time ? `- ${data.time}` : ""}</td>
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
              <th>Deckle Width</th>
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

        {/* Section 2: Set Metrics */}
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

        {/* Section 3: Items */}
        <div className={classes["rc-section-title"]}>Items</div>
        <table className={classes["rc-items-table"]}>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>GSM</th>
              <th>Size A</th>
              <th>Size B</th>
              <th>Customer Name</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={6} className={classes["rc-empty-row"]}>
                  No items linked to this roll.
                </td>
              </tr>
            ) : (
              items.map((item, idx) => (
                <tr key={`${item.itemCode || idx}-${idx}`}>
                  <td className={classes["rc-mono"]}>{item.itemCode}</td>
                  <td>{item.gsm ?? data?.gsm ?? "-"}</td>
                  <td>{fmt(item.sizeA)}</td>
                  <td>{fmt(item.sizeB)}</td>
                  <td>{item.customerName || "-"}</td>
                  <td>{item.purpose || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Downside QC Remarks, Status Dropdown & Submit Action */}
        {showQcFooter && (
          <div className={classes["rc-qc-section"]}>
            <div className={classes["rc-qc-row"]}>
              <div className={classes["rc-qc-col-remarks"]}>
                <div className={classes["rc-section-title"]}>QC Remarks</div>
                <textarea
                  className={classes["rc-qc-textarea"]}
                  placeholder="Enter QC remarks / observations for this set..."
                  value={qcNote}
                  onChange={(e) => setQcNote(e.target.value)}
                  rows={3}
                />
              </div>

              <div className={classes["rc-qc-col-status"]}>
                <div className={classes["rc-section-title"]}>QC Status</div>
                <select
                  className={classes["rc-status-select"]}
                  value={selectedStatusId}
                  onChange={(e) => setSelectedStatusId(e.target.value)}
                  disabled={loadingStatuses}
                >
                  <option value="" disabled>
                    {loadingStatuses ? "Loading statuses..." : "Select status..."}
                  </option>
                  {statusOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className={classes["rc-qc-hint"]}>
                  Submitting will update Item Map status, Jumbo Item status, and the main Jumbo status.
                </p>
              </div>
            </div>

            <div className={classes["rc-footer-actions"]}>
              <button type="button" className={classes["rc-btn-cancel"]} onClick={onClose}>
                Cancel
              </button>
              <button
                type="button"
                className={classes["rc-btn-save"]}
                disabled={!selectedStatusId}
                onClick={handleSaveQc}
                title={!selectedStatusId ? "Select a status before submitting" : "Submit QC decision"}
              >
                Submit QC Decision
              </button>
            </div>
          </div>
        )}
      </div>

      <div className={classes["rc-print-footer"]}>
        Roll Card generated on {new Date().toLocaleDateString("en-GB")}
      </div>
    </>
  );

  if (embedded) {
    if (!open) return null;
    return <div className={classes["roll-card-embedded"]}>{cardContent}</div>;
  }

  return (
    <div
      className={`${classes["rc-backdrop"]} ${open ? classes["rc-backdrop-open"] : ""}`}
      onClick={onClose}
    >
      <div
        className={`${classes["roll-card"]} ${open ? classes["open"] : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {cardContent}
      </div>
    </div>
  );
};

export default RollCard;