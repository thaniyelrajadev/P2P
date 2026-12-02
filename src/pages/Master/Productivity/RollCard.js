import React, { useEffect, useState } from "react";
import classes from "./RollCard.module.css";
import {
  FaArrowLeft,
  FaArrowRight,
  FaPrint,
  FaTimes,
  FaCheckCircle,
} from "react-icons/fa";
import useFetch from "use-http";
import api from "../../../Api";
import DataTable from "./DataTable";

const fmt = (val) => {
  if (val === undefined || val === null || val === "") return "-";

  const num = Number(val);

  if (Number.isNaN(num)) return val;

  return num.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const FieldPairRows = ({ fields }) => {
  const rows = [];
  let buffer = [];

  const flushBuffer = () => {
    if (buffer.length === 0) return;
    rows.push(buffer);
    buffer = [];
  };

  fields.forEach((field) => {
    if (field.full) {
      flushBuffer();
      rows.push([field]);
    } else {
      buffer.push(field);
      if (buffer.length === 3) {
        flushBuffer();
      }
    }
  });

  flushBuffer();

  return rows.map((row, rowIdx) => (
    <tr key={rowIdx} className={classes["rc-field-row"]}>
      {row.map((field, colIdx) => {
        const isDeckleInstruction = field.label === "D.COM";

        return (
          <React.Fragment key={colIdx}>
            <td
              className={`${classes["rc-field-th"]} ${
                isDeckleInstruction ? classes["rc-dcom-label"] : ""
              }`}
            >
              {field.label}
            </td>
            <td
              className={`${classes["rc-field-td"]} ${
                isDeckleInstruction ? classes["rc-dcom-value"] : ""
              }`}
            >
              {field.value ?? "-"}
            </td>
          </React.Fragment>
        );
      })}

      {row.length < 3 &&
        Array.from({ length: 3 - row.length }).map((_, index) => (
          <React.Fragment key={`pad-${index}`}>
            <td className={classes["rc-field-th"]} />
            <td className={classes["rc-field-td"]} />
          </React.Fragment>
        ))}
    </tr>
  ));
};

const SetSummaryTable = ({ set, data }) => {
  const columns = [
    {
      key: "setNo",
      label: "Set No.",
      render: () => <span className={classes["rc-data-value"]}>{set?.setNo ?? "-"}</span>,
    },
    {
      key: "fromLength",
      label: "From (m)",
      render: () => <span className={classes["rc-data-value"]}>{data?.fromLength ?? "-"}</span>,
    },
    {
      key: "toLength",
      label: "To (m)",
      render: () => <span className={classes["rc-data-value"]}>{data?.toLength ?? "-"}</span>,
    },
  /*   {
      key: "lengthSetPoint",
      label: "Length Set Point (MT)",
      render: () => <span className={classes["rc-data-value"]}>{fmt(set?.lengthSetPoint)}</span>,
    }, */
    {
      key: "weight",
      label: "Weight (KG)",
      render: () => <span className={classes["rc-data-value"]}>{fmt(set?.weight)}</span>,
    },
    {
      key: "rewoundWeight",
      label: "Rewound Wt.",
      render: () => <span className={classes["rc-data-value"]}>{fmt(data?.rewoundWeight)}</span>,
    },
    {
      key: "trimWeight",
      label: "Trim Wt.",
      render: () => <span className={classes["rc-data-value"]}>{fmt(data?.trimWeight)}</span>,
    },
    {
      key: "repulpWeight",
      label: "Repulp Wt.",
      render: () => <span className={classes["rc-data-value"]}>{fmt(data?.repulpWeight)}</span>,
    },
    {
      key: "totalWeight",
      label: "Total Wt.",
      render: () => <span className={classes["rc-data-value"]}>{fmt(data?.totalWeight)}</span>,
    },
  ];

  return (
    <div className={classes["rc-set-table-wrap"]}>
      <DataTable
        columns={columns}
        data={[{ _rowKey: "summary" }]}
        rowKey={(row) => row._rowKey}
        compact
      />
    </div>
  );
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
  onPrevRollCard,
  onNextRollCard,
  activityId,       
  onCompleteRewind  
}) => {
  const { post } = useFetch(api);

  const [items, setItems] = useState([]);
  const [qcNote, setQcNote] = useState("");
  const [selectedStatusId, setSelectedStatusId] = useState("");
  const [statusOptions, setStatusOptions] = useState([]);
  const [loadingStatuses, setLoadingStatuses] = useState(false);

  useEffect(() => {
    const fetchStatusOptions = async () => {
      try {
        setLoadingStatuses(true);
        const res = await post("/statusMaster/loadOptionsActive", {
          statusType: "JumboRoll",
          statusSubTypeList: ["QC"],
        });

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

  // Handle standard roll data mapping
  useEffect(() => {
    const sourceItems = Array.isArray(data?.items)
      ? data.items
      : Array.isArray(data?.itemDetails)
      ? data.itemDetails
      : Array.isArray(data?.products)
      ? data.products
      : Array.isArray(data?.set?.items)
      ? data.set.items
      : [];

    const nextItems = sourceItems.map((item) => ({ ...item }));
    setItems(nextItems);
    setQcNote(data?.qcRemarks || "");
  }, [data]);

  // Handle Dropdown Status Synchronization
  useEffect(() => {
    const currentQcId = data?.qcStatusId;
    const initialId =
      currentQcId !== undefined && currentQcId !== null && String(currentQcId).trim() !== ""
        ? String(currentQcId)
        : "";

    if (statusOptions.length > 0) {
      if (initialId === "") {
        setSelectedStatusId(""); // Keep empty so user sees "Select status..."
      } else {
        const isValidOption = statusOptions.some(
          (opt) => String(opt.value) === initialId
        );

        if (isValidOption) {
          setSelectedStatusId(initialId);
        } else {
          // ID exists (like 21) but isn't in dropdown. Default to the first available option.
          setSelectedStatusId(String(statusOptions[0].value));
        }
      }
    } else {
      setSelectedStatusId(initialId);
    }
  }, [data?.qcStatusId, statusOptions]);

  const handleSaveQc = () => {
    if (readOnly || !selectedStatusId) return;

    const matchedStatus = statusOptions.find(
      (option) => String(option.value) === String(selectedStatusId)
    );

    if (onSaveQc) {
      onSaveQc({
        qcStatusId: Number(selectedStatusId),
        status: matchedStatus ? matchedStatus.label : "",
        qcRemarks: qcNote.trim(),
        items,
        jumboItemId: data?.jumboItemId,
        jumboId: data?.jumboId,
        itemMapId: data?.itemMapId,
        setNo: data?.set?.setNo,
      });
    }
  };

  const handleSelectStatus = (value) => {
    if (readOnly) return;
    setSelectedStatusId(value);
  };

  const set = data?.set || {};
  const showQcFooter = qcMode && !readOnly;

  const itemRows = items.map((item, idx) => ({
    ...item,
    _rowKey: item.itemCode || item.itemId || item.id || item.productName || item.name || `item-${idx}`,
    _productName: item.productName ?? item.itemCode ?? item.itemName ?? item.product ?? item.name ?? item.productCode ?? "-",
    _cuttingNumber: item.cuttingNumber ?? data?.cuttingNumber ?? "-",
    _gsm: item.gsm ?? item.GSM ?? item.productGsm ?? data?.gsm ?? "-",
    _sizeA: item.sizeA ?? item.size1 ?? item.widthA ?? item.width ?? item.size ?? "-",
    _sizeB: item.sizeB ?? item.size2 ?? item.widthB ?? item.length ?? "-",
    _customerName: item.customerName ?? item.customer ?? item.customer_name ?? item.clientName ?? "-",
    _purpose: item.purpose ?? item.orderPurpose ?? item.useFor ?? item.application ?? "-",
  }));

  const itemColumns = [
    { key: "productName", label: "Product Name", render: (row) => <span className={classes["rc-mono"]}>{row._productName}</span> },
    { key: "cuttingNumber", label: "Cut No", render: (row) => row._cuttingNumber },
    { key: "gsm", label: "GSM", render: (row) => row._gsm },
    { key: "sizeA", label: "Size A", render: (row) => fmt(row._sizeA) },
    { key: "sizeB", label: "Size B", render: (row) => fmt(row._sizeB) },
    { key: "customerName", label: "Customer Name", render: (row) => row._customerName },
    { key: "purpose", label: "Purpose", render: (row) => row._purpose },
  ];

  // ============================================================
  // DEFECTS DATA PREPARATION
  // ============================================================
  const defectRows = Array.isArray(data?.defects) ? data.defects.map((defect, idx) => ({
    ...defect,
    _rowKey: defect.mapDefectId || `defect-${idx}`,
  })) : [];

  const defectColumns = [
    { key: "mapDefectId", label: "Defect Map ID", render: (row) => row.mapDefectId },
    { key: "defectLengthId", label: "Defect Length ID", render: (row) => row.defectLengthId },
    { key: "defectFromLength", label: "From Length (m)", render: (row) => fmt(row.defectFromLength) },
    { key: "defectToLength", label: "To Length (m)", render: (row) => fmt(row.defectToLength) },
  ];

  const cardContent = (
    <>
      <div className={classes["rc-header"]}>
        <div className={classes["rc-header-titlegroup"]}>
          {embedded && (
            <button type="button" className={classes["rc-back"]} onClick={onClose} title="Back to MA Summary">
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
          {/* ========================================= */}
          {/* COMPLETE REWIND BUTTON (ACTIVITY 229 & MAP_STATUS 100) */}
          {/* ========================================= */}
          {Number(activityId) === 229 && Number(data?.mapStatusId) === 100 && (
            <button 
              type="button" 
              className={classes["rc-print"]} 
              style={{ backgroundColor: "#16a34a", color: "#fff", borderColor: "#15803d" }}
              onClick={() => {
                if(window.confirm("Are you sure you want to complete the rewind process for this mapping?")) {
                  onCompleteRewind(data.itemMapId);
                }
              }}
              title="Complete Rewind"
            >
              <FaCheckCircle style={{ marginRight: '5px' }} /> Complete
            </button>
          )}

          {onPrevRollCard && (
            <button type="button" onClick={onPrevRollCard} title="Previous Roll Card" className={classes["rc-next"]}>
              <FaArrowLeft size={16} color="blue" />
            </button>
          )}
          {onNextRollCard && (
            <button type="button" onClick={onNextRollCard} title="Next Roll Card" className={classes["rc-next"]}>
              <FaArrowRight size={16} color="blue" />
            </button>
          )}
          <button className={classes["rc-print"]} onClick={() => window.print()} title="Print Roll Card">
            <FaPrint color="blue" /> Print
          </button>
          {!embedded && (
            <button className={classes["rc-close"]} onClick={onClose} title="Close">
              <FaTimes color="blue" />
            </button>
          )}
        </div>
      </div>

      <div className={classes["rc-body"]}>
        <table className={classes["rc-field-table"]}>
          <tbody>
            <FieldPairRows
              fields={[
                { label: "MA No.", value: data?.maNo },
                { label: "Shift", value: data?.shift },
                { label: "Lot No.", value: data?.lotNo },
                { label: "GSM", value: data?.gsm },
                { label: "Quality", value: data?.quality },
                { label: "D.COM", value: data?.dCom },
                { label: "Deckle Width", value: data?.rate !== undefined ? fmt(data.rate) : "-" },
                { label: "ID / OD", value: data?.idOd },
                { label: "Remarks", value: data?.remarks },
                { label: "Roll QC Remarks", value: data?.jumboQcRemarks },
                { label: "RollCard Remarks", value: data?.qcRemarks },
              ]}
            />
          </tbody>
        </table>

        <SetSummaryTable set={set} data={data} />

        <div className={classes["rc-section-title"]}>Items</div>
        <div className={classes["rc-items-wrap"]}>
          <DataTable columns={itemColumns} data={itemRows} rowKey={(row) => row._rowKey} emptyMessage="No items linked to this roll." />
        </div>

        {/* ============================================================ */}
        {/* DEFECTS SECTION RENDERED HERE */}
        {/* ============================================================ */}
        {defectRows.length > 0 && (
          <>
            <div className={classes["rc-section-title"]} style={{ marginTop: '16px' }}>Defects</div>
            <div className={classes["rc-items-wrap"]}>
              <DataTable 
                columns={defectColumns} 
                data={defectRows} 
                rowKey={(row) => row._rowKey} 
                emptyMessage="No defects recorded." 
              />
            </div>
          </>
        )}

        {showQcFooter && (
          <div className={classes["rc-qc-section"]}>
            <div className={classes["rc-qc-row"]}>
              <div className={classes["rc-qc-col-remarks"]}>
                <div className={classes["rc-section-title"]}>QC Remarks</div>
                <textarea
                  className={classes["rc-qc-textarea"]}
                  placeholder="Enter overall QC observations for this roll..."
                  value={qcNote}
                  onChange={(e) => setQcNote(e.target.value)}
                  rows={3}
                />
              </div>

              <div className={classes["rc-qc-col-status"]}>
                <div className={classes["rc-section-title"]}>Set Roll Status</div>
                <select
                  className={classes["rc-status-select"]}
                  value={selectedStatusId || ""}
                  onChange={(e) => handleSelectStatus(e.target.value)}
                  disabled={loadingStatuses}
                >
                  <option value="" disabled>
                    {loadingStatuses ? "Loading statuses..." : "Select status..."}
                  </option>
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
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
                title={!selectedStatusId ? "Select a status before saving" : "Save QC decision"}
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
    </>
  );

  if (embedded) {
    if (!open) return null;
    return <div className={classes["roll-card-embedded"]}>{cardContent}</div>;
  }

  return (
    <div className={`${classes["rc-backdrop"]} ${open ? classes["rc-backdrop-open"] : ""}`} onClick={onClose}>
      <div className={`${classes["roll-card"]} ${open ? classes["open"] : ""}`} onClick={(e) => e.stopPropagation()}>
        {cardContent}
      </div>
    </div>
  );
};

export default RollCard;