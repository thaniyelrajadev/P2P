import React, { useMemo, useState } from "react";
import classes from "./ManageHoldRolls.module.css";
import RollCard from "./RollCard";
import { FaExclamationTriangle, FaLayerGroup, FaSearch, FaTools } from "react-icons/fa";
import DataTable from "./DataTable";

const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const FiChevronRight = ({ size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor" 
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);
const ProductGsmTooltip = ({ products }) => {
  const [open, setOpen] = useState(false);

  if (!products || products.length === 0) {
    return (
      <span style={{ color: "#adb5bd", fontSize: "13px" }}>
        -
      </span>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
      }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Product count */}
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
          padding: "4px 10px",
          borderRadius: "12px",
          background: "#edf2ff",
          color: "#3b5bdb",
          border: "1px solid #dbe4ff",
          fontSize: "12px",
          fontWeight: 600,
          cursor: "pointer",
          whiteSpace: "nowrap",
        }}
      >
        <FaLayerGroup />
        {products.length} Product{products.length > 1 ? "s" : ""}
      </span>

      {/* Tooltip */}
      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            minWidth: "300px",
            maxWidth: "380px",
            maxHeight: "250px",
            overflowY: "auto",
            background: "#fff",
            border: "1px solid #e9ecef",
            borderRadius: "8px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            padding: "8px",
          }}
        >
          {/* Tooltip heading */}
          <div
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: "#868e96",
              textTransform: "uppercase",
              padding: "3px 5px 7px",
              borderBottom: "1px solid #e9ecef",
            }}
          >
            Product / GSM
          </div>

          {/* Product details */}
          {products.map((p, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                padding: "7px 5px",
                borderTop:
                  idx === 0
                    ? "none"
                    : "1px solid #f1f3f5",
              }}
            >
              {/* Product Name */}
              <span
                style={{
                  fontSize: "12px",
                  color: "#212529",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: "210px",
                }}
                title={p.name}
              >
                {p.name || "-"}
              </span>

              {/* GSM */}
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#3b5bdb",
                  background: "#edf2ff",
                  padding: "2px 7px",
                  borderRadius: "6px",
                  flexShrink: 0,
                }}
              >
                GSM {p.gsm ?? "-"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const MOCK_HOLD_RECORDS = [
  {
    id: 1,
    rollNo: "202607001",
    maNumber: "MA001",
    gsm: "80",
    currentSet: "1",
    speed: "450",
    theoreticalDraw: "12",
    shift: "A",
    parentRollNo: "20072607A",
    lotNo: "26072002",
    quality: "GLD",
    dCom: "62+65+89+62",
    idOd: "3/100",
    rate: 278.0,
    endTime: "08:30",
    deckleWidth: 100.0,
    set: { setNo: 1, lengthSetPoint: 2800.0, weight: 1946.0 },
    rewoundWeight: 1946.0,
    trimWeight: 49.0,
    repulpWeight: 0.0,
    totalWeight: 1946.0,
    remarks: "Production Booking",
    date: "04/07/2026",
    time: "08:00",
    qcStatus: "Hold",
    qcNote: "",
    items: [
      { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD250BDL06500800P", gsm: 250, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
      { itemCode: "GLD250REL08900000P", gsm: 250, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 2,
    rollNo: "202607001",
    maNumber: "MA002",
    gsm: "100",
    currentSet: "2",
    speed: "420",
    theoreticalDraw: "11",
    shift: "A",
    parentRollNo: "20072607A",
    lotNo: "26072003",
    endTime: "08:45",
    deckleWidth: 95.0,
    quality: "GLD",
    dCom: "70+95",
    idOd: "3/100",
    rate: 265.0,
    set: { setNo: 2, lengthSetPoint: 2600.0, weight: 1780.0 },
    rewoundWeight: 1780.0,
    trimWeight: 40.0,
    repulpWeight: 0.0,
    totalWeight: 1780.0,
    remarks: "Production Booking",
    date: "04/07/2026",
    time: "08:15",
    qcStatus: "Re-work",
    qcNote: "Item edge cut off-tolerance, re-check before dispatch.",
    items: [
      { itemCode: "GLD100REL07000000P", gsm: 100, sizeA: 70.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD100REL09500000P", gsm: 100, sizeA: 95.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 3,
    rollNo: "202607002",
    maNumber: "MA003",
    gsm: "120",
    currentSet: "3",
    speed: "430",
    theoreticalDraw: "13",
    shift: "B",
    parentRollNo: "20072607B",
    endTime: "09:15",
    deckleWidth: 90.0,
    lotNo: "26072004",
    quality: "GLD",
    dCom: "62+65+89",
    idOd: "3/100",
    rate: 270.0,
    set: { setNo: 3, lengthSetPoint: 2700.0, weight: 1890.0 },
    rewoundWeight: 1890.0,
    trimWeight: 45.0,
    repulpWeight: 0.0,
    totalWeight: 1890.0,
    remarks: "Production Booking",
    date: "04/07/2026",
    time: "09:00",
    qcStatus: "Hold",
    qcNote: "",
    items: [
      { itemCode: "GLD120REL06200000P", gsm: 120, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD120BDL06500800P", gsm: 120, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
      { itemCode: "GLD120REL08900000P", gsm: 120, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 4,
    rollNo: "202607003",
    maNumber: "MA004",
    gsm: "140",
    currentSet: "4",
    speed: "410",
    theoreticalDraw: "10",
    shift: "C",
    parentRollNo: "20072607C",
    endTime: "09:45",
    deckleWidth: 85.0,
    lotNo: "26072005",
    quality: "GLD",
    dCom: "62+89",
    idOd: "3/100",
    rate: 280.0,
    set: { setNo: 4, lengthSetPoint: 2900.0, weight: 2010.0 },
    rewoundWeight: 2010.0,
    trimWeight: 52.0,
    repulpWeight: 0.0,
    totalWeight: 2010.0,
    remarks: "Production Booking",
    date: "04/07/2026",
    time: "09:30",
    qcStatus: "Hold",
    qcNote: "",
    items: [
      { itemCode: "GLD140REL06200000P", gsm: 140, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD140REL08900000P", gsm: 140, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
];

const STATUS_BADGE_STYLES = {
  Hold: { background: "#fff5f5", color: "#e03131" },
  "Re-work": { background: "#fff3bf", color: "#e8590c" },
  Prime: { background: "#e6fcf5", color: "#0ca678" },
  NCP: { background: "#fff5f5", color: "#e03131" },
  Mix: { background: "#e7f5ff", color: "#1971c2" },
};

const buildRollCardData = (rec) => ({
  parentRollNo: rec.parentRollNo,
  date: rec.date,
  time: rec.time,
  shift: rec.shift,
  gsm: rec.gsm,
  dCom: rec.dCom,
  idOd: rec.idOd,
  remarks: rec.remarks,
  maNo: rec.maNumber,
  lotNo: rec.lotNo,
  quality: rec.quality,
  rate: rec.rate,
  set: rec.set,
  rewoundWeight: rec.rewoundWeight,
  trimWeight: rec.trimWeight,
  repulpWeight: rec.repulpWeight,
  totalWeight: rec.totalWeight,
  items: rec.items || [],
  qcStatus: rec.qcStatus,
  qcNote: rec.qcNote,
});

const ManageHoldRolls = ({ initialRecords = MOCK_HOLD_RECORDS }) => {
  const [records, setRecords] = useState(initialRecords);
  const [searchTerm, setSearchTerm] = useState("");
  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);
  const [activeRecordId, setActiveRecordId] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [editingStatus, setEditingStatus] = useState(null);

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedRollNo, setSelectedRollNo] = useState(null);

  // NEW: toggle to narrow the MA Summary panel down to Re-work rows only.
  const [showReworkOnlyInPanel, setShowReworkOnlyInPanel] = useState(false);

  const holdRecords = useMemo(() => records.filter((rec) => rec.qcStatus === "Hold"), [records]);
  const clearedRecords = useMemo(() => records.filter((rec) => rec.qcStatus !== "Hold"), [records]);

  const filteredHoldRecords = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return holdRecords;
    return holdRecords.filter(
      (rec) => rec.rollNo.toLowerCase().includes(term) || rec.maNumber.toLowerCase().includes(term)
    );
  }, [holdRecords, searchTerm]);

  const currentRollMaRecords = useMemo(() => {
    if (!selectedRollNo) return [];
    return records.filter((rec) => rec.rollNo === selectedRollNo);
  }, [selectedRollNo, records]);

  // NEW: same list, but narrowed to Re-work only when the toggle is on.
  const visibleRollMaRecords = useMemo(() => {
    if (!showReworkOnlyInPanel) return currentRollMaRecords;
    return currentRollMaRecords.filter((rec) => rec.qcStatus === "Re-work");
  }, [currentRollMaRecords, showReworkOnlyInPanel]);

  const handleOpenMaSummary = (rec) => {
    setSelectedRollNo(rec.rollNo);
    setShowReworkOnlyInPanel(false);
    setIsPanelOpen(true);
  };

  const handleCloseMaSummary = () => {
    setIsPanelOpen(false);
    setSelectedRollNo(null);
    setShowReworkOnlyInPanel(false);
  };
  const handleViewRollCard = (rec) => {
    setActiveRecordId(rec.id);
    setRollCardData(buildRollCardData(rec));
    setRollCardOpen(true);
  };

  const handleNextRollCard = () => {
    if (!currentRollMaRecords.length) return;

    const currentIndex = currentRollMaRecords.findIndex(
      (rec) => rec.id === activeRecordId
    );

    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + 1) % currentRollMaRecords.length;

    const nextRecord = currentRollMaRecords[nextIndex];

    setActiveRecordId(nextRecord.id);
    setRollCardData(buildRollCardData(nextRecord));
    setRollCardOpen(true);
  };

  const handleItemsChange = (updatedItems) => {
    if (!activeRecordId) return;
    setRecords((prev) =>
      prev.map((rec) => (rec.id === activeRecordId ? { ...rec, items: updatedItems } : rec))
    );
    setRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
  };

  const handleSaveQc = ({ status, qcNote, items }) => {
    if (!activeRecordId) return;
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === activeRecordId ? { ...rec, qcStatus: status, qcNote, items } : rec
      )
    );
    setRollCardOpen(false);
    setActiveRecordId(null);
    setRollCardData(null);
  };

  const getRollProductInfo = (rollNo) => {
    const recs = records.filter(
      (rec) => rec.rollNo === rollNo
    );

    const products = [];

    recs.forEach((rec) => {
      (rec.items || []).forEach((item) => {
        products.push({
          name:
            item.productName ||
            item.product ||
            item.customerName ||
            "-",
          gsm: item.gsm ?? rec.gsm ?? "-",
        });
      });
    });

    return products;
  };

  const holdColumns = [
    {
      key: "rollNo",
      label: "Roll No",
      render: (rec) => (
        <span className={classes["roll-badge"]}>
          {rec.rollNo}
        </span>
      ),
    },
    {
      key: "date",
      label: "Date",
      render: (rec) => {
        if (!rec.date) return "-";

        const parts = rec.date.split("/");

        if (parts.length === 3) {
          return `${parts[2]}-${parts[1]}-${parts[0]}`;
        }

        return rec.date;
      },
    },
    {
      key: "shift",
      label: "Shift",
      render: (rec) => <strong>{rec.shift}</strong>,
    },
    {
      key: "startTime",
      label: "Start Time",
      render: (rec) => rec.startTime || rec.time || "-",
    },
    {
      key: "endTime",
      label: "End Time",
      render: (rec) => rec.endTime || "-",
    },
    {
      key: "cWeight",
      label: "C.Weight",
      render: (rec) =>
        rec.cWeight ?? rec.totalWeight ?? "-",
    },
    {
      key: "aWeight",
      label: "A.Weight",
      render: (rec) =>
        rec.aWeight ?? rec.rewoundWeight ?? "-",
    },
    {
      key: "deckleWidth",
      label: "Deckle Width",
      render: (rec) =>
        rec.deckleWidth ?? "-",
    },

    // Product / GSM Tooltip
    {
      key: "productGsm",
      label: "Product / GSM",
      render: (rec) => (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "inline-block",
          }}
        >
          <ProductGsmTooltip
            products={getRollProductInfo(rec.rollNo)}
          />
        </div>
      ),
    },

    // STATUS - unchanged
    {
      key: "qcStatus",
      label: "QC Status",
      render: (rec) =>
        editingStatus === rec.id ? (
          <select
            autoFocus
            className={classes.statusSelect}
            value={rec.qcStatus}
            onChange={(e) => {
              const value = e.target.value;

              setRecords((prev) =>
                prev.map((row) =>
                  row.id === rec.id
                    ? { ...row, qcStatus: value }
                    : row
                )
              );

              setEditingStatus(null);
            }}
            onBlur={() => setEditingStatus(null)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                setEditingStatus(null);
              }
            }}
          >
            <option value="Hold">Hold</option>
            <option value="Prime">Prime</option>
            <option value="NCP">NCP</option>
            <option value="Mix">Mix</option>
          </select>
        ) : (
          <span
            className={classes.statusBadge}
            style={STATUS_BADGE_STYLES[rec.qcStatus]}
            onClick={() => setEditingStatus(rec.id)}
          >
            {rec.qcStatus}
          </span>
        ),
    },

    // ACTION - unchanged
    {
      key: "action",
      label: "Action",
      width: "1%",
      nowrap: true,
      render: (rec) => (
        <button
          type="button"
          className={classes["btn-review"]}
          title="View MA Summary"
          onClick={() => handleOpenMaSummary(rec)}
        >
          <FaLayerGroup color="blue" /> Review
        </button>
      ),
    },
  ];

  const historyColumns = [
    {
      key: "rollNo",
      label: "Roll No",
      render: (rec) => <span className={classes["roll-badge"]}>{rec.rollNo}</span>,
    },
    {
      key: "maNumber",
      label: "MA No",
      render: (rec) => <span className={classes["ma-tag"]}>{rec.maNumber}</span>,
    },
    {
      key: "qcStatus",
      label: "QC Status",
      render: (rec) => (
        <span className={classes["status-badge"]} style={STATUS_BADGE_STYLES[rec.qcStatus] || {}}>
          {rec.qcStatus}
        </span>
      ),
    },
    {
      key: "qcNote",
      label: "QC Remarks",
      render: (rec) => rec.qcNote || "-",
    },
  ];
  return (
    <div className={classes["mhr-screen"]}>
      {/* Master: Hold rolls table */}
      <div
        className={classes["master-panel"]}
        style={{ display: isPanelOpen || rollCardOpen ? "none" : "flex" }} /* CHANGED: also hide when Roll Card is open */
      >
        <div className={classes["mhr-header"]}>
          <div>
            <h2>
              <FaExclamationTriangle color="blue" className={classes["mhr-header-icon"]} /> Manage Hold Rolls
            </h2>
            <p className={classes.subtitle}>QC Handling &middot; {holdRecords.length} on Hold</p>
          </div>

          <div className={classes["search-box"]}>
            <FaSearch />
            <input
              type="text"
              placeholder="Search Roll No / MA No..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <DataTable
          columns={holdColumns}
          data={filteredHoldRecords}
          rowKey={(rec) => rec.id}
          rowClassName={() => classes["mhr-row"]}
          emptyMessage={
            holdRecords.length === 0
              ? "No rolls are currently on Hold."
              : `No Hold rolls match "${searchTerm}".`
          }
        />
        {clearedRecords.length > 0 && (
          <div className={classes["mhr-history"]}>
            <button
              type="button"
              className={classes["btn-toggle-history"]}
              onClick={() => setShowHistory((prev) => !prev)}
            >
              {showHistory ? "Hide" : "Show"} Cleared This Session ({clearedRecords.length})
            </button>

            {showHistory && (
              <DataTable
                columns={historyColumns}
                data={clearedRecords}
                rowKey={(rec) => rec.id}
                rowClassName={() => classes["mhr-row"]}
                onRowClick={(rec) => handleViewRollCard(rec)}
              />
            )}
          </div>
        )}
      </div>

      {/* Slide-in: MA Summary panel */}
      <div className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`}>
        <div className={`${classes["panel-header"]} ${classes["border-bottom"]}`}>
          <h3>MA Summary &mdash; Roll {selectedRollNo}</h3>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* NEW: filter the MA Summary table down to Re-work rows only */}
            <button
              type="button"
              className={classes["btn-close"]}
              title={showReworkOnlyInPanel ? "Show all MA rows" : "View Re-work QC status only"}
              onClick={() => setShowReworkOnlyInPanel((prev) => !prev)}
              style={
                showReworkOnlyInPanel
                  ? { background: "#fff3bf", color: "#e8590c", borderRadius: "6px" }
                  : undefined
              }
            >
              <FaTools />
            </button>
            <button type="button" className={classes["btn-close"]} onClick={handleCloseMaSummary}>
              <FiX />
            </button>
          </div>
        </div>

        <div className={classes["ma-summary-body"]}>
          <h4 className={classes["ma-col-heading"]}>
            {showReworkOnlyInPanel ? "Re-work QC Status Only" : "Assigned MA Summary"}
          </h4>
          <div className={classes["mini-table-wrapper"]}>
            <table className={classes["mini-table"]}>
              <thead>
                <tr>
                  <th>MA Num</th>
                  <th>GSM</th>
                  <th>Ass Set</th>
                  <th>Speed</th>
                  <th>Draw</th>
                  <th>Shift</th>
                  <th>QC Status</th>
                  <th style={{ textAlign: "center" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleRollMaRecords.length === 0 ? (
                  <tr>
                    <td colSpan={8} className={classes["no-data"]}>
                      {showReworkOnlyInPanel
                        ? "No Re-work MA rows for this roll."
                        : "No MA numbers assigned for this roll."}
                    </td>
                  </tr>
                ) : (
                  visibleRollMaRecords.map((rec) => (
                    <tr
                      key={rec.id}
                      className={classes["ma-summary-row"]}
                      onClick={() => handleViewRollCard(rec)}
                      title="Click to open Roll Card"
                    >
                      <td>
                        <span className={classes["ma-tag"]}>{rec.maNumber}</span>
                      </td>
                      <td>{rec.gsm}</td>
                      <td>{rec.currentSet}</td>
                      <td>{rec.speed}</td>
                      <td>{rec.theoreticalDraw}</td>
                      <td>
                        <strong>{rec.shift}</strong>
                      </td>
                      <td>
                        <span
                          className={classes["status-badge"]}
                          style={STATUS_BADGE_STYLES[rec.qcStatus] || {}}
                        >
                          {rec.qcStatus}
                        </span>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <button
                          type="button"
                          className={classes["btn-mini-view"]}
                          title="Open Roll Card"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewRollCard(rec);
                          }}
                        >
                          <FaLayerGroup color="blue" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className={classes["ma-summary-hint"]}>
            Click any MA row to open the Roll Card for QC review.
          </p>
        </div>
      </div>

      {rollCardOpen && (
        <>
          {/* Next Roll Card navigation */}
          {currentRollMaRecords.length > 1 && (
            <button
              type="button"
              onClick={handleNextRollCard}
              title="Next Roll Card"
              style={{
                position: "fixed",
                left: "18px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10001,
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                border: "1px solid #dee2e6",
                background: "#ffffff",
                color: "#343a40",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              <FiChevronRight size={22} />
            </button>
          )}

          <RollCard
            data={rollCardData}
            open={rollCardOpen}
            onClose={() => {
              setRollCardOpen(false);
              setActiveRecordId(null);
              setRollCardData(null);
            }}
            onItemsChange={handleItemsChange}
            qcMode
            onSaveQc={handleSaveQc}
            hidePrint
          />
        </>
      )}
    </div>
  );
};

export default ManageHoldRolls;
