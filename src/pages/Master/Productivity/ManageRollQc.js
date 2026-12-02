import React, { useState, useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import Barcode from "react-barcode";
import { FaDownload, FaPrint, FaExclamationTriangle, FaLayerGroup, FaSearch, FaTools } from "react-icons/fa";
import { alertActions } from "../../../store/alert-slice";
import RollCard from "./RollCard";
import DataTable from "./DataTable";
import classes from "./JumboCreateAndMapSearch.module.css";
import holdClasses from "./ManageHoldRolls.module.css";

const ACTIVITY = {
  MANAGE_ROLL: 269,
  MANAGE_HOLD: 270,
  REWORK_QC: 272,
};

const FiPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const FiEye = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);
const FiEyeOff = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
);
const FiEdit = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
);
const FiTrash2 = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);
const FiSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const FiCheckCircle = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const FiLayers = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
);
const FiPackage = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
);
const FiChevronRight = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
);

/* ============================================================================
   STATUS STYLING (merged from all three originals)
   ============================================================================ */
const STATUS_BADGE_STYLES = {
  Hold: { background: "#fff5f5", color: "#e03131" },
  "Re-work": { background: "#fff3bf", color: "#e8590c" },
  Prime: { background: "#e6fcf5", color: "#0ca678" },
  "Prime OK": { background: "#e6fcf5", color: "#0ca678" },
  NCP: { background: "#fff5f5", color: "#e03131" },
  Mix: { background: "#e7f5ff", color: "#1971c2" },
};

const STATUS_HIGHLIGHT = {
  New: { bg: "#fff4e0", color: "#e8590c", border: "#ffd8a8", dot: "#f76707", pulse: true },
  Prime: { bg: "#e6fcf5", color: "#0ca678", border: "#c3fae8", dot: "#0ca678", pulse: false },
  "Prime OK": { bg: "#e6fcf5", color: "#0ca678", border: "#c3fae8", dot: "#0ca678", pulse: false },
  "Re-work": { bg: "#fff3bf", color: "#e8590c", border: "#ffec99", dot: "#e8590c", pulse: true },
  NCP: { bg: "#fff0f6", color: "#c2255c", border: "#fcc2d7", dot: "#c2255c", pulse: true },
  Hold: { bg: "#fff9db", color: "#e67700", border: "#ffec99", dot: "#e67700", pulse: true },
  Rejected: { bg: "#fff5f5", color: "#e03131", border: "#ffc9c9", dot: "#e03131", pulse: false },
};
const getStatusStyle = (status) =>
  STATUS_HIGHLIGHT[status] || { bg: "#f1f3f5", color: "#495057", border: "#e9ecef", dot: "#868e96", pulse: false };

/* ============================================================================
   SHARED PRODUCT / GSM HOVER TOOLTIP
   ============================================================================ */
const ProductGsmTooltip = ({ products }) => {
  const [open, setOpen] = useState(false);

  if (!products || products.length === 0) {
    return <span style={{ color: "#adb5bd", fontSize: "13px" }}>-</span>;
  }

  return (
    <div style={{ position: "relative", display: "inline-block" }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <span
        style={{
          display: "inline-flex", alignItems: "center", gap: "5px", padding: "4px 10px", borderRadius: "12px",
          background: "#edf2ff", color: "#3b5bdb", border: "1px solid #dbe4ff", fontSize: "12px", fontWeight: 600,
          cursor: "pointer", whiteSpace: "nowrap",
        }}
      >
        <FiPackage />
        {products.length} Product{products.length > 1 ? "s" : ""}
      </span>

      {open && (
        <div
          style={{
            position: "absolute", top: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)", zIndex: 9999,
            minWidth: "280px", maxWidth: "380px", maxHeight: "250px", overflowY: "auto", background: "#fff",
            border: "1px solid #e9ecef", borderRadius: "8px", boxShadow: "0 8px 20px rgba(0,0,0,0.15)", padding: "8px",
          }}
        >
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#868e96", textTransform: "uppercase", padding: "3px 5px 7px", borderBottom: "1px solid #e9ecef" }}>
            Product / GSM
          </div>
          {products.map((p, idx) => (
            <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", padding: "7px 5px", borderTop: idx === 0 ? "none" : "1px solid #f1f3f5" }}>
              <span style={{ fontSize: "12px", color: "#212529", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "210px" }} title={p.name}>
                {p.name || "-"}
              </span>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "#3b5bdb", background: "#edf2ff", padding: "2px 7px", borderRadius: "6px", flexShrink: 0 }}>
                GSM {p.gsm ?? "-"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   MOCK DATA (swap for API calls the same way the original QC screen did;
   see the `TODO: dynamic` comments below for the exact hook points)
   ============================================================================ */

// 269 - Manage Roll: production log rows
const MOCK_PRODUCTION_DATA = [
  { rollNo: "202607001", date: "2026-07-04", time: "08:00", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1200, aWeight: 1185, deckleWidth: 100, status: "New", rejectType: "", remarks: "" },
  { rollNo: "202607002", date: "2026-07-04", time: "08:15", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1250, aWeight: 1220, deckleWidth: 120, status: "New", rejectType: "", remarks: "" },
  { rollNo: "202607003", date: "2026-07-04", time: "09:00", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1180, aWeight: 1160, deckleWidth: 110, status: "New", rejectType: "", remarks: "" },
];

// Shared shape for MA numbers assigned to a roll. Used by BOTH the 269
// "Assign MA" mini-drawer and the 272 Rework QC screen. Every record's
// `status` defaults to "Re-work" so the rework queue is consistent end to end.
const MOCK_ASSIGNED_MA_RECORDS = [
  {
    id: 1, rollNo: "202607001", maNumber: "MA001", status: "Re-work", balanceSets: "5", gsm: "80", currentSet: "1", speed: "450",
    theoreticalDraw: "12", shift: "A", parentRollNo: "20072607A", lotNo: "26072002", orderNo: "ORD001", quality: "GLD",
    dCom: "62+65+89+62", idOd: "3/100", rate: 278.0,
    set: { setNo: 1, lengthSetPoint: 2800.0, weight: 1946.0, oDia: "", length: "" },
    rewoundWeight: 1946.0, trimWeight: 49.0, repulpWeight: 0.0, totalWeight: 1946.0, remarks: "Production Booking",
    items: [
      { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD250BDL06500800P", gsm: 250, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
      { itemCode: "GLD250REL08900000P", gsm: 250, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 2, rollNo: "202607001", maNumber: "MA002", status: "Re-work", balanceSets: "8", gsm: "100", currentSet: "2", speed: "420",
    theoreticalDraw: "11", shift: "A", parentRollNo: "20072607A", lotNo: "26072003", orderNo: "ORD002", quality: "GLD",
    dCom: "70+95", idOd: "3/100", rate: 265.0,
    set: { setNo: 2, lengthSetPoint: 2600.0, weight: 1780.0, oDia: "", length: "" },
    rewoundWeight: 1780.0, trimWeight: 40.0, repulpWeight: 0.0, totalWeight: 1780.0, remarks: "Production Booking",
    items: [
      { itemCode: "GLD100REL07000000P", gsm: 100, sizeA: 70.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD100REL09500000P", gsm: 100, sizeA: 95.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 3, rollNo: "202607002", maNumber: "MA003", status: "Re-work", balanceSets: "6", gsm: "120", currentSet: "3", speed: "430",
    theoreticalDraw: "13", shift: "B", parentRollNo: "20072607B", lotNo: "26072004", orderNo: "ORD003", quality: "GLD",
    dCom: "62+65+89", idOd: "3/100", rate: 270.0,
    set: { setNo: 3, lengthSetPoint: 2700.0, weight: 1890.0, oDia: "", length: "" },
    rewoundWeight: 1890.0, trimWeight: 45.0, repulpWeight: 0.0, totalWeight: 1890.0, remarks: "Production Booking",
    items: [
      { itemCode: "GLD120REL06200000P", gsm: 120, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD120BDL06500800P", gsm: 120, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
      { itemCode: "GLD120REL08900000P", gsm: 120, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 4, rollNo: "202607003", maNumber: "MA004", status: "Re-work", balanceSets: "10", gsm: "140", currentSet: "4", speed: "410",
    theoreticalDraw: "10", shift: "C", parentRollNo: "20072607C", lotNo: "26072005", orderNo: "ORD004", quality: "GLD",
    dCom: "62+89", idOd: "3/100", rate: 280.0,
    set: { setNo: 4, lengthSetPoint: 2900.0, weight: 2010.0, oDia: "", length: "" },
    rewoundWeight: 2010.0, trimWeight: 52.0, repulpWeight: 0.0, totalWeight: 2010.0, remarks: "Production Booking",
    items: [
      { itemCode: "GLD140REL06200000P", gsm: 140, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD140REL08900000P", gsm: 140, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
];

// 270 - Manage Hold Rolls: full roll+MA records (one row per roll/MA pair)
const MOCK_HOLD_RECORDS = [
  {
    id: 1, rollNo: "202607001", maNumber: "MA001", gsm: "80", currentSet: "1", speed: "450", theoreticalDraw: "12", shift: "A",
    parentRollNo: "20072607A", lotNo: "26072002", quality: "GLD", dCom: "62+65+89+62", idOd: "3/100", rate: 278.0,
    endTime: "08:30", deckleWidth: 100.0,
    set: { setNo: 1, lengthSetPoint: 2800.0, weight: 1946.0 },
    rewoundWeight: 1946.0, trimWeight: 49.0, repulpWeight: 0.0, totalWeight: 1946.0, remarks: "Production Booking",
    date: "04/07/2026", time: "08:00", qcStatus: "Hold", qcNote: "",
    items: [
      { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD250BDL06500800P", gsm: 250, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
      { itemCode: "GLD250REL08900000P", gsm: 250, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 2, rollNo: "202607001", maNumber: "MA002", gsm: "100", currentSet: "2", speed: "420", theoreticalDraw: "11", shift: "A",
    parentRollNo: "20072607A", lotNo: "26072003", endTime: "08:45", deckleWidth: 95.0, quality: "GLD", dCom: "70+95", idOd: "3/100", rate: 265.0,
    set: { setNo: 2, lengthSetPoint: 2600.0, weight: 1780.0 },
    rewoundWeight: 1780.0, trimWeight: 40.0, repulpWeight: 0.0, totalWeight: 1780.0, remarks: "Production Booking",
    date: "04/07/2026", time: "08:15", qcStatus: "Re-work", qcNote: "Item edge cut off-tolerance, re-check before dispatch.",
    items: [
      { itemCode: "GLD100REL07000000P", gsm: 100, sizeA: 70.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD100REL09500000P", gsm: 100, sizeA: 95.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 3, rollNo: "202607002", maNumber: "MA003", gsm: "120", currentSet: "3", speed: "430", theoreticalDraw: "13", shift: "B",
    parentRollNo: "20072607B", endTime: "09:15", deckleWidth: 90.0, lotNo: "26072004", quality: "GLD", dCom: "62+65+89", idOd: "3/100", rate: 270.0,
    set: { setNo: 3, lengthSetPoint: 2700.0, weight: 1890.0 },
    rewoundWeight: 1890.0, trimWeight: 45.0, repulpWeight: 0.0, totalWeight: 1890.0, remarks: "Production Booking",
    date: "04/07/2026", time: "09:00", qcStatus: "Hold", qcNote: "",
    items: [
      { itemCode: "GLD120REL06200000P", gsm: 120, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD120BDL06500800P", gsm: 120, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
      { itemCode: "GLD120REL08900000P", gsm: 120, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
  {
    id: 4, rollNo: "202607003", maNumber: "MA004", gsm: "140", currentSet: "4", speed: "410", theoreticalDraw: "10", shift: "C",
    parentRollNo: "20072607C", endTime: "09:45", deckleWidth: 85.0, lotNo: "26072005", quality: "GLD", dCom: "62+89", idOd: "3/100", rate: 280.0,
    set: { setNo: 4, lengthSetPoint: 2900.0, weight: 2010.0 },
    rewoundWeight: 2010.0, trimWeight: 52.0, repulpWeight: 0.0, totalWeight: 2010.0, remarks: "Production Booking",
    date: "04/07/2026", time: "09:30", qcStatus: "Hold", qcNote: "",
    items: [
      { itemCode: "GLD140REL06200000P", gsm: 140, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      { itemCode: "GLD140REL08900000P", gsm: 140, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
    ],
  },
];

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
  qcStatus: rec.qcStatus || rec.status,
  qcNote: rec.qcNote,
});

/* ============================================================================
   MAIN COMPONENT
   ============================================================================ */
const RollManagementCenter = () => {
  const dispatch = useDispatch();
  const activityId = useSelector((state) => state.sideBar?.activityId);
  const numericActivityId = Number(activityId);

  const isManageScreen = numericActivityId === ACTIVITY.MANAGE_ROLL;   // 269
  const isHoldScreen = numericActivityId === ACTIVITY.MANAGE_HOLD;     // 270
  const isReworkScreen = !isManageScreen && !isHoldScreen;             // 272 (and safe fallback)

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  /* ---------------------------------------------------------------------
     269 / 272 shared state  production rows + assigned MA numbers.
     TODO: dynamic  swap these useState seeds for a `useFetch`/`useEffect`
     call the same way the original QC screen fetched `/jumboSchedule/qc/...`
     if/when a backend endpoint exists for these two activities.
  --------------------------------------------------------------------- */
  const [data, setData] = useState(MOCK_PRODUCTION_DATA);
  const [assignedMaRecords, setAssignedMaRecords] = useState(MOCK_ASSIGNED_MA_RECORDS);

  const initialProductionForm = {
    rollNo: "",
    date: new Date().toISOString().split("T")[0],
    shift: "A",
    startTime: "",
    endTime: "",
    cWeight: "",
    aWeight: "",
    deckleWidth: "",
  };
  const initialMaForm = {
    maType: "Prime",
    maNumber: "MAP001",
    balanceSets: "10",
    gsm: "120",
    orderNo: "",
    currentSet: "",
    speed: "",
    theoreticalDraw: "",
    shift: "A",
  };

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production"); // production | assignMA | rejectMode | barcodeView
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [showMaForm, setShowMaForm] = useState(false);
  const [selectedMaId, setSelectedMaId] = useState(null);
  const [productionFormData, setProductionFormData] = useState(initialProductionForm);
  const [maFormData, setMaFormData] = useState(initialMaForm);
  const [maType, setMaType] = useState("Prime");
  const [rejectType, setRejectType] = useState("");
  const [rejectRemarks, setRejectRemarks] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [savedRollInfo, setSavedRollInfo] = useState(null);
  const [editingStatus, setEditingStatus] = useState(null);

  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);
  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);

  /* ---------------------------------------------------------------------
     270 - Manage Hold Rolls state (kept fully self-contained, matching
     the standalone ManageHoldRolls screen 1:1).
  --------------------------------------------------------------------- */
  const [holdRecords, setHoldRecords] = useState(MOCK_HOLD_RECORDS);
  const [holdSearchTerm, setHoldSearchTerm] = useState("");
  const [holdRollCardData, setHoldRollCardData] = useState(null);
  const [holdRollCardOpen, setHoldRollCardOpen] = useState(false);
  const [holdActiveRecordId, setHoldActiveRecordId] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [editingHoldStatus, setEditingHoldStatus] = useState(null);
  const [isHoldPanelOpen, setIsHoldPanelOpen] = useState(false);
  const [selectedHoldRollNo, setSelectedHoldRollNo] = useState(null);
  const [showReworkOnlyInPanel, setShowReworkOnlyInPanel] = useState(false);

  /* Reset all transient UI state whenever the active screen changes */
  useEffect(() => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setShowMaForm(false);
    setSelectedMaId(null);
    setRollCardOpen(false);
    setSelectedMaRecordId(null);

    setIsHoldPanelOpen(false);
    setSelectedHoldRollNo(null);
    setShowReworkOnlyInPanel(false);
    setHoldRollCardOpen(false);
    setHoldActiveRecordId(null);
  }, [activityId]);

  /* ======================================================================
     269 / 272  helpers
     ====================================================================== */

  // Aggregates Product Name + GSM pairs for a roll from its assigned MA items.
  const getRollProductInfo = (rollNo) => {
    const recs = assignedMaRecords.filter((rec) => rec.rollNo === rollNo);
    const products = [];
    recs.forEach((rec) => {
      (rec.items || []).forEach((item) => {
        products.push({ name: item.customerName, gsm: item.gsm ?? rec.gsm });
      });
    });
    return products;
  };

  // Rolls up a single display status for a roll from its assigned MA records.
  // Defaults to "Re-work" so the Rework QC master table always shows the
  // rework state at a glance, as requested.
  const getRollRolledUpStatus = (rollNo) => {
    const recs = assignedMaRecords.filter((rec) => rec.rollNo === rollNo);
    if (recs.length === 0) return "Re-work";
    if (recs.some((r) => r.status === "Re-work")) return "Re-work";
    return recs[0].status || "Re-work";
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductionFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOpenAddForm = () => {
    setProductionFormData(initialProductionForm);
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setDrawerMode("production");
    setIsPanelOpen(true);
  };

  const handleEditProductionClick = (e, item) => {
    if (e) e.stopPropagation();
    setSelectedRoll(item.rollNo);
    setSavedRollInfo(null);

    if (item.status === "Rejected") {
      setRejectType(item.rejectType || "");
      setRejectRemarks(item.remarks || "");
      setDrawerMode("rejectMode");
    } else {
      setProductionFormData({
        rollNo: item.rollNo,
        date: item.date,
        shift: item.shift,
        startTime: item.startTime,
        endTime: item.endTime,
        cWeight: item.cWeight,
        aWeight: item.aWeight,
        deckleWidth: item.deckleWidth,
      });
      setDrawerMode("production");
    }
    setIsPanelOpen(true);
  };

  const handleViewMaClick = (e, item) => {
    e.stopPropagation();
    setSelectedRoll(item.rollNo);
    setMaFormData(initialMaForm);
    setSelectedMaId(null);
    setShowMaForm(false);
    setDrawerMode("assignMA");
    setIsPanelOpen(true);
  };

  const handleRejectSubmit = (e) => {
    e.preventDefault();
    setData((prev) =>
      prev.map((row) =>
        row.rollNo === selectedRoll ? { ...row, status: "Rejected", rejectType, remarks: rejectRemarks } : row
      )
    );
    setIsPanelOpen(false);
    setSelectedRoll(null);
  };

  const generateNextRollNo = (dateStr) => {
    const selectedDate = new Date(dateStr);
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const prefix = `${year}${month}`;
    const currentMonthRolls = data.map((item) => item.rollNo).filter((roll) => roll.startsWith(prefix));
    let nextSequence = 1;
    if (currentMonthRolls.length > 0) {
      const sequences = currentMonthRolls.map((roll) => parseInt(roll.substring(6), 10));
      nextSequence = Math.max(...sequences) + 1;
    }
    return `${prefix}${String(nextSequence).padStart(3, "0")}`;
  };

  const handleProductionSubmit = (e) => {
    e.preventDefault();
    if (selectedRoll) {
      setData((prev) =>
        prev.map((item) => (item.rollNo === selectedRoll ? { ...item, ...productionFormData, rollNo: selectedRoll } : item))
      );
      setSavedRollInfo({ rollNo: selectedRoll, qty: productionFormData.aWeight });
    } else {
      const generatedRollNo = productionFormData.rollNo?.trim() || generateNextRollNo(productionFormData.date);
      const now = new Date();
      const currentTime = now.toTimeString().split(" ")[0].substring(0, 5);
      const newRecord = { time: currentTime, status: "New", rejectType: "", remarks: "", ...productionFormData, rollNo: generatedRollNo };
      setData((prev) => [newRecord, ...prev]);
      setSavedRollInfo({ rollNo: generatedRollNo, qty: productionFormData.aWeight });
    }
    setDrawerMode("barcodeView");
    showAlert("Roll saved successfully");
  };

  const handleMaSubmit = (e) => {
    e.preventDefault();
    if (selectedMaId) {
      setAssignedMaRecords((prev) => prev.map((rec) => (rec.id === selectedMaId ? { ...rec, ...maFormData } : rec)));
      setSelectedMaId(null);
      showAlert("MA entry updated");
    } else {
      const newMaEntry = {
        id: Date.now(),
        rollNo: selectedRoll,
        maType,
        status: "Re-work",
        items: [],
        ...maFormData,
      };
      setAssignedMaRecords((prev) => [...prev, newMaEntry]);
      showAlert("MA entry added");
    }
    setMaFormData(initialMaForm);
  };

  const handleViewRollCard = (rec) => {
    setSelectedMaRecordId(rec.id);
    setRollCardData({
      parentRollNo: rec.parentRollNo,
      date: new Date().toLocaleDateString("en-GB"),
      time: "",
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
      qcStatus: rec.status || "Re-work",
      qcNote: rec.remarks || "",
    });
    setRollCardOpen(true);
  };

  const currentRollMaRecords = assignedMaRecords.filter((rec) => rec.rollNo === selectedRoll);

  const handleNextRollCard = () => {
    if (!currentRollMaRecords.length) return;
    const currentIndex = currentRollMaRecords.findIndex((rec) => rec.id === selectedMaRecordId);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % currentRollMaRecords.length;
    handleViewRollCard(currentRollMaRecords[nextIndex]);
  };

  const handleSaveQc = ({ status, qcNote, items }) => {
    if (!selectedMaRecordId) return;
    setAssignedMaRecords((prev) =>
      prev.map((rec) =>
        rec.id === selectedMaRecordId
          ? { ...rec, status, remarks: qcNote, items: (items || rec.items || []).map((item) => ({ ...item, status, remarks: qcNote })) }
          : rec
      )
    );
    showAlert(`MA ${assignedMaRecords.find((r) => r.id === selectedMaRecordId)?.maNumber || ""} marked as ${status}`);
    setRollCardOpen(false);
    setSelectedMaRecordId(null);
    setRollCardData(null);
  };

  const generateJumboBarcodeValue = (item) =>
    `Roll:${item.rollNo}|Dt:${item.date}|Tm:${item.time}|Sf:${item.shift}|ST:${item.startTime}|ET:${item.endTime}|CWt:${item.cWeight}|AWt:${item.aWeight}|Dk:${item.deckleWidth}`;

  const downloadJumboBarcode = (e, rollNo) => {
    e.stopPropagation();
    const svgElement = document.getElementById(`barcode-jumbo-${rollNo}`);
    if (!svgElement) return;
    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const URLObj = window.URL || window.webkitURL || window;
    const blobURL = URLObj.createObjectURL(svgBlob);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      canvas.getContext("2d").drawImage(image, 0, 0);
      const downloadLink = document.createElement("a");
      downloadLink.href = canvas.toDataURL("image/png");
      downloadLink.download = `Barcode_Jumbo_Roll_${rollNo}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    image.src = blobURL;
  };

  const handlePrintBarcodeSticker = (e, rollNo, qty, svgElementId) => {
    if (e) e.stopPropagation();
    const svgElement = document.getElementById(svgElementId);
    if (!svgElement) return;
    const svgString = new XMLSerializer().serializeToString(svgElement);
    const printWindow = window.open("", "_blank", "width=420,height=380");
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Barcode Sticker - ${rollNo}</title>
          <style>
            @page { size: auto; margin: 4mm; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 0; padding: 12px; display:flex; align-items:center; justify-content:center; }
            .sticker { border: 1px dashed #333; padding: 10px 14px; width: 260px; text-align: center; }
            .sticker .roll-no { font-size: 20px; font-weight: 700; letter-spacing: 1px; margin-bottom: 4px; }
            .sticker .qty { font-size: 13px; font-weight: 600; color: #333; margin-bottom: 8px; }
            .sticker svg { width: 100%; height: auto; }
          </style>
        </head>
        <body>
          <div class="sticker">
            <div class="roll-no">${rollNo}</div>
            <div class="qty">Qty: ${qty !== undefined && qty !== "" ? qty : "-"}</div>
            ${svgString}
          </div>
          <script>
            window.onload = function () { window.focus(); window.print(); };
            window.onafterprint = function () { window.close(); };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleCloseBarcodeView = () => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
  };

  const filteredData = data.filter((item) => item.rollNo.toLowerCase().includes(searchTerm.trim().toLowerCase()));

  /* ======================================================================
     269 / 272  master table columns
     Both screens share the same base columns (roll / timing / weights).
     272 (Rework QC) additionally gets Product/GSM + Status, matching the
     Manage Hold Rolls table, with status rolled up to "Re-work".
     269 (Manage Roll) keeps its own editable, pulsing Status badge plus
     barcode download/print actions.
     ====================================================================== */
  const baseColumns = [
    { key: "rollNo", label: "Roll No", render: (item) => <span className={classes["roll-badge"]}>{item.rollNo}</span> },
    { key: "date", label: "Date" },
    { key: "shift", label: "Shift", render: (item) => <strong>{item.shift}</strong> },
    { key: "startTime", label: "Start Time" },
    { key: "endTime", label: "End Time" },
    { key: "cWeight", label: "C.Weight" },
    { key: "aWeight", label: "A.Weight" },
    { key: "deckleWidth", label: "Deckle Width" },
    {
      key: "productGsm",
      label: "Product / GSM",
      render: (item) => (
        <div onClick={(e) => e.stopPropagation()}>
          <ProductGsmTooltip products={getRollProductInfo(item.rollNo)} />
        </div>
      ),
    },
  ];

  const manageStatusColumn = {
    key: "status",
    label: "Status",
    render: (item) => {
      const style = getStatusStyle(item.status);
      return (
        <div onClick={(e) => e.stopPropagation()}>
          {editingStatus === item.rollNo ? (
            <select
              autoFocus
              value={item.status}
              className={classes.statusSelect}
              onChange={(e) => {
                setData((prev) => prev.map((row) => (row.rollNo === item.rollNo ? { ...row, status: e.target.value } : row)));
                setEditingStatus(null);
              }}
              onBlur={() => setEditingStatus(null)}
              onKeyDown={(e) => e.key === "Enter" && setEditingStatus(null)}
            >
              <option value="New">New</option>
              <option value="Prime">Prime</option>
              <option value="NCP">NCP</option>
              <option value="Hold">Hold</option>
            </select>
          ) : (
            <span
              onClick={() => setEditingStatus(item.rollNo)}
              title="Click to update status"
              style={{
                display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "999px",
                background: style.bg, color: style.color, border: `1px solid ${style.border}`, fontWeight: 700,
                fontSize: "12px", cursor: "pointer",
              }}
            >
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: style.dot, animation: style.pulse ? "roll-status-pulse 1.4s ease-in-out infinite" : "none", flexShrink: 0 }} />
              {item.status}
            </span>
          )}
        </div>
      );
    },
  };

  const reworkStatusColumn = {
    key: "status",
    label: "Status",
    render: (item) => {
      const status = getRollRolledUpStatus(item.rollNo);
      return (
        <span className={holdClasses.statusBadge} style={STATUS_BADGE_STYLES[status] || STATUS_BADGE_STYLES["Re-work"]}>
          {status}
        </span>
      );
    },
  };

  const manageActionsColumn = {
    key: "actions",
    label: "Actions",
    width: "1%",
    nowrap: true,
    render: (item) => (
      <div className={classes["actions-cell-wrapper"]} onClick={(e) => e.stopPropagation()}>
        <button className={classes["btn-action"]} title="Edit Production Log" onClick={(e) => handleEditProductionClick(e, item)}>
          <FiEdit size={13} /> Edit
        </button>
      </div>
    ),
  };

  const barcodeColumn = {
    key: "barcodeActions",
    label: "Barcode Actions",
    width: "1%",
    nowrap: true,
    render: (item) => {
      const jumboBarcodeString = generateJumboBarcodeValue(item);
      return (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }} onClick={(e) => e.stopPropagation()}>
          <div style={{ display: "none" }}>
            <Barcode id={`barcode-jumbo-${item.rollNo}`} value={jumboBarcodeString} width={1.2} height={40} fontSize={10} />
          </div>
          <div className={classes["barcode-preview-wrapper"]}>
            <Barcode value={item.rollNo} width={1} height={25} fontSize={10} displayValue={false} />
          </div>
          <button className={classes["download-btn"]} onClick={(e) => downloadJumboBarcode(e, item.rollNo)} title="Download Jumbo Barcode">
            <FaDownload />
          </button>
          <button
            className={classes["print-btn"]}
            onClick={(e) => handlePrintBarcodeSticker(e, item.rollNo, item.aWeight, `barcode-jumbo-${item.rollNo}`)}
            title="Print Barcode Sticker"
          >
            <FaPrint />
          </button>
        </div>
      );
    },
  };

  const reworkActionsColumn = {
    key: "actions",
    label: "Actions",
    width: "1%",
    nowrap: true,
    render: (item) => (
      <div className={classes["actions-cell-wrapper"]} onClick={(e) => e.stopPropagation()}>
        <button className={classes["btn-action"]} title="View / Assign MA Numbers" onClick={(e) => handleViewMaClick(e, item)}>
          <FiEye /> View
        </button>
      </div>
    ),
  };

  const manageColumns = [...baseColumns, manageStatusColumn, manageActionsColumn, barcodeColumn];
  const reworkColumns = [...baseColumns, reworkStatusColumn, reworkActionsColumn];

  /* ======================================================================
     270  Manage Hold Rolls helpers (unchanged behaviour from the
     original standalone component)
     ====================================================================== */
  const holdOnlyRecords = useMemo(() => holdRecords.filter((rec) => rec.qcStatus === "Hold"), [holdRecords]);
  const clearedRecords = useMemo(() => holdRecords.filter((rec) => rec.qcStatus !== "Hold"), [holdRecords]);

  const filteredHoldRecords = useMemo(() => {
    const term = holdSearchTerm.trim().toLowerCase();
    if (!term) return holdOnlyRecords;
    return holdOnlyRecords.filter((rec) => rec.rollNo.toLowerCase().includes(term) || rec.maNumber.toLowerCase().includes(term));
  }, [holdOnlyRecords, holdSearchTerm]);

  const currentHoldRollMaRecords = useMemo(() => {
    if (!selectedHoldRollNo) return [];
    return holdRecords.filter((rec) => rec.rollNo === selectedHoldRollNo);
  }, [selectedHoldRollNo, holdRecords]);

  const visibleHoldRollMaRecords = useMemo(() => {
    if (!showReworkOnlyInPanel) return currentHoldRollMaRecords;
    return currentHoldRollMaRecords.filter((rec) => rec.qcStatus === "Re-work");
  }, [currentHoldRollMaRecords, showReworkOnlyInPanel]);

  const handleOpenMaSummary = (rec) => {
    setSelectedHoldRollNo(rec.rollNo);
    setShowReworkOnlyInPanel(false);
    setIsHoldPanelOpen(true);
  };

  const handleCloseMaSummary = () => {
    setIsHoldPanelOpen(false);
    setSelectedHoldRollNo(null);
    setShowReworkOnlyInPanel(false);
  };

  const handleViewHoldRollCard = (rec) => {
    setHoldActiveRecordId(rec.id);
    setHoldRollCardData(buildRollCardData(rec));
    setHoldRollCardOpen(true);
  };

  const handleNextHoldRollCard = () => {
    if (!currentHoldRollMaRecords.length) return;
    const currentIndex = currentHoldRollMaRecords.findIndex((rec) => rec.id === holdActiveRecordId);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % currentHoldRollMaRecords.length;
    const nextRecord = currentHoldRollMaRecords[nextIndex];
    setHoldActiveRecordId(nextRecord.id);
    setHoldRollCardData(buildRollCardData(nextRecord));
    setHoldRollCardOpen(true);
  };

  const handleHoldItemsChange = (updatedItems) => {
    if (!holdActiveRecordId) return;
    setHoldRecords((prev) => prev.map((rec) => (rec.id === holdActiveRecordId ? { ...rec, items: updatedItems } : rec)));
    setHoldRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
  };

  const handleSaveHoldQc = ({ status, qcNote, items }) => {
    if (!holdActiveRecordId) return;
    setHoldRecords((prev) => prev.map((rec) => (rec.id === holdActiveRecordId ? { ...rec, qcStatus: status, qcNote, items } : rec)));
    showAlert(`Roll marked as ${status}`);
    setHoldRollCardOpen(false);
    setHoldActiveRecordId(null);
    setHoldRollCardData(null);
  };

  const getHoldRollProductInfo = (rollNo) => {
    const recs = holdRecords.filter((rec) => rec.rollNo === rollNo);
    const products = [];
    recs.forEach((rec) => {
      (rec.items || []).forEach((item) => {
        products.push({ name: item.productName || item.product || item.customerName || "-", gsm: item.gsm ?? rec.gsm ?? "-" });
      });
    });
    return products;
  };

  const holdColumns = [
    { key: "rollNo", label: "Roll No", render: (rec) => <span className={holdClasses["roll-badge"]}>{rec.rollNo}</span> },
    {
      key: "date",
      label: "Date",
      render: (rec) => {
        if (!rec.date) return "-";
        const parts = rec.date.split("/");
        return parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : rec.date;
      },
    },
    { key: "shift", label: "Shift", render: (rec) => <strong>{rec.shift}</strong> },
    { key: "startTime", label: "Start Time", render: (rec) => rec.startTime || rec.time || "-" },
    { key: "endTime", label: "End Time", render: (rec) => rec.endTime || "-" },
    { key: "cWeight", label: "C.Weight", render: (rec) => rec.cWeight ?? rec.totalWeight ?? "-" },
    { key: "aWeight", label: "A.Weight", render: (rec) => rec.aWeight ?? rec.rewoundWeight ?? "-" },
    { key: "deckleWidth", label: "Deckle Width", render: (rec) => rec.deckleWidth ?? "-" },
    {
      key: "productGsm",
      label: "Product / GSM",
      render: (rec) => (
        <div onClick={(e) => e.stopPropagation()} style={{ display: "inline-block" }}>
          <ProductGsmTooltip products={getHoldRollProductInfo(rec.rollNo)} />
        </div>
      ),
    },
    {
      key: "qcStatus",
      label: "QC Status",
      render: (rec) =>
        editingHoldStatus === rec.id ? (
          <select
            autoFocus
            className={holdClasses.statusSelect}
            value={rec.qcStatus}
            onChange={(e) => {
              const value = e.target.value;
              setHoldRecords((prev) => prev.map((row) => (row.id === rec.id ? { ...row, qcStatus: value } : row)));
              setEditingHoldStatus(null);
            }}
            onBlur={() => setEditingHoldStatus(null)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), setEditingHoldStatus(null))}
          >
            <option value="Hold">Hold</option>
            <option value="Prime">Prime</option>
            <option value="NCP">NCP</option>
            <option value="Mix">Mix</option>
          </select>
        ) : (
          <span className={holdClasses.statusBadge} style={STATUS_BADGE_STYLES[rec.qcStatus]} onClick={() => setEditingHoldStatus(rec.id)}>
            {rec.qcStatus}
          </span>
        ),
    },
    {
      key: "action",
      label: "Action",
      width: "1%",
      nowrap: true,
      render: (rec) => (
        <button type="button" className={holdClasses["btn-review"]} title="View MA Summary" onClick={() => handleOpenMaSummary(rec)}>
          <FaLayerGroup color="blue" /> Review
        </button>
      ),
    },
  ];

  const historyColumns = [
    { key: "rollNo", label: "Roll No", render: (rec) => <span className={holdClasses["roll-badge"]}>{rec.rollNo}</span> },
    { key: "maNumber", label: "MA No", render: (rec) => <span className={holdClasses["ma-tag"]}>{rec.maNumber}</span> },
    {
      key: "qcStatus",
      label: "QC Status",
      render: (rec) => (
        <span className={holdClasses["status-badge"]} style={STATUS_BADGE_STYLES[rec.qcStatus] || {}}>
          {rec.qcStatus}
        </span>
      ),
    },
    { key: "qcNote", label: "QC Remarks", render: (rec) => rec.qcNote || "-" },
  ];

  /* ======================================================================
     270  RENDER: Manage Hold Rolls
     ====================================================================== */
  if (isHoldScreen) {
    return (
      <div className={holdClasses["mhr-screen"]}>
        <div className={holdClasses["master-panel"]} style={{ display: isHoldPanelOpen || holdRollCardOpen ? "none" : "flex" }}>
          <div className={holdClasses["mhr-header"]}>
            <div>
              <h2>
                <FaExclamationTriangle color="blue" className={holdClasses["mhr-header-icon"]} /> Manage Hold Rolls
              </h2>
              <p className={holdClasses.subtitle}>QC Handling &middot; {holdOnlyRecords.length} on Hold</p>
            </div>
            <div className={holdClasses["search-box"]}>
              <FaSearch />
              <input type="text" placeholder="Search Roll No / MA No..." value={holdSearchTerm} onChange={(e) => setHoldSearchTerm(e.target.value)} />
            </div>
          </div>

          <DataTable
            columns={holdColumns}
            data={filteredHoldRecords}
            rowKey={(rec) => rec.id}
            rowClassName={() => holdClasses["mhr-row"]}
            emptyMessage={holdOnlyRecords.length === 0 ? "No rolls are currently on Hold." : `No Hold rolls match "${holdSearchTerm}".`}
          />

          {clearedRecords.length > 0 && (
            <div className={holdClasses["mhr-history"]}>
              <button type="button" className={holdClasses["btn-toggle-history"]} onClick={() => setShowHistory((prev) => !prev)}>
                {showHistory ? "Hide" : "Show"} Cleared This Session ({clearedRecords.length})
              </button>
              {showHistory && (
                <DataTable
                  columns={historyColumns}
                  data={clearedRecords}
                  rowKey={(rec) => rec.id}
                  rowClassName={() => holdClasses["mhr-row"]}
                  onRowClick={(rec) => handleViewHoldRollCard(rec)}
                />
              )}
            </div>
          )}
        </div>

        <div className={`${holdClasses["detail-panel"]} ${isHoldPanelOpen ? holdClasses.open : ""}`}>
          <div className={`${holdClasses["panel-header"]} ${holdClasses["border-bottom"]}`}>
            <h3>MA Summary &mdash; Roll {selectedHoldRollNo}</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                type="button"
                className={holdClasses["btn-close"]}
                title={showReworkOnlyInPanel ? "Show all MA rows" : "View Re-work QC status only"}
                onClick={() => setShowReworkOnlyInPanel((prev) => !prev)}
                style={showReworkOnlyInPanel ? { background: "#fff3bf", color: "#e8590c", borderRadius: "6px" } : undefined}
              >
                <FaTools />
              </button>
              <button type="button" className={holdClasses["btn-close"]} onClick={handleCloseMaSummary}>
                <FiX />
              </button>
            </div>
          </div>

          <div className={holdClasses["ma-summary-body"]}>
            <h4 className={holdClasses["ma-col-heading"]}>{showReworkOnlyInPanel ? "Re-work QC Status Only" : "Assigned MA Summary"}</h4>
            <div className={holdClasses["mini-table-wrapper"]}>
              <table className={holdClasses["mini-table"]}>
                <thead>
                  <tr>
                    <th>MA Num</th><th>GSM</th><th>Ass Set</th><th>Speed</th><th>Draw</th><th>Shift</th><th>QC Status</th>
                    <th style={{ textAlign: "center" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleHoldRollMaRecords.length === 0 ? (
                    <tr>
                      <td colSpan={8} className={holdClasses["no-data"]}>
                        {showReworkOnlyInPanel ? "No Re-work MA rows for this roll." : "No MA numbers assigned for this roll."}
                      </td>
                    </tr>
                  ) : (
                    visibleHoldRollMaRecords.map((rec) => (
                      <tr key={rec.id} className={holdClasses["ma-summary-row"]} onClick={() => handleViewHoldRollCard(rec)} title="Click to open Roll Card">
                        <td><span className={holdClasses["ma-tag"]}>{rec.maNumber}</span></td>
                        <td>{rec.gsm}</td>
                        <td>{rec.currentSet}</td>
                        <td>{rec.speed}</td>
                        <td>{rec.theoreticalDraw}</td>
                        <td><strong>{rec.shift}</strong></td>
                        <td><span className={holdClasses["status-badge"]} style={STATUS_BADGE_STYLES[rec.qcStatus] || {}}>{rec.qcStatus}</span></td>
                        <td style={{ textAlign: "center" }}>
                          <button
                            type="button"
                            className={holdClasses["btn-mini-view"]}
                            title="Open Roll Card"
                            onClick={(e) => { e.stopPropagation(); handleViewHoldRollCard(rec); }}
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
            <p className={holdClasses["ma-summary-hint"]}>Click any MA row to open the Roll Card for QC review.</p>
          </div>
        </div>

        {holdRollCardOpen && (
          <>
            {currentHoldRollMaRecords.length > 1 && (
              <button
                type="button"
                onClick={handleNextHoldRollCard}
                title="Next Roll Card"
                style={{
                  position: "fixed", left: "18px", top: "50%", transform: "translateY(-50%)", zIndex: 10001,
                  width: "42px", height: "42px", borderRadius: "50%", border: "1px solid #dee2e6", background: "#ffffff",
                  color: "#343a40", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }}
              >
                <FiChevronRight size={22} />
              </button>
            )}
            <RollCard
              data={holdRollCardData}
              open={holdRollCardOpen}
              onClose={() => { setHoldRollCardOpen(false); setHoldActiveRecordId(null); setHoldRollCardData(null); }}
              onItemsChange={handleHoldItemsChange}
              qcMode
              onSaveQc={handleSaveHoldQc}
              hidePrint
            />
          </>
        )}
      </div>
    );
  }

  /* ======================================================================
     269 / 272  RENDER: Manage Roll & Rework QC (shared shell)
     ====================================================================== */
  return (
    <div className={classes["jumbo-dashboard"]}>
      <style>{`
        @keyframes roll-status-pulse {
          0% { box-shadow: 0 0 0 0 rgba(0,0,0,0.25); }
          70% { box-shadow: 0 0 0 5px rgba(0,0,0,0); }
          100% { box-shadow: 0 0 0 0 rgba(0,0,0,0); }
        }
      `}</style>

      <div className={classes["master-panel"]} style={{ display: isPanelOpen ? "none" : "flex" }}>
        <div className={classes["panel-header"]}>
          <div>
            <h2>{isManageScreen ? "Manage Roll" : "Manage RollReworkQc"}</h2>
            <p className={classes.subtitle}>Total Records: {filteredData.length}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div className={classes["search-box"]}>
              <FiSearch />
              <input type="text" placeholder="Search Roll No..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            {isManageScreen && (
              <button className={classes["btn-primary"]} onClick={handleOpenAddForm}>
                <FiPlus /> Create New Roll
              </button>
            )}
          </div>
        </div>

        <DataTable
          columns={isManageScreen ? manageColumns : reworkColumns}
          data={filteredData}
          rowKey={(item) => item.rollNo}
          onRowClick={(item, e) => (isManageScreen ? handleEditProductionClick(e, item) : handleViewMaClick(e, item))}
          rowClassName={(item) =>
            `${selectedRoll === item.rollNo ? classes["row-selected"] : ""} ${item.status === "Rejected" ? classes["row-rejected-style"] : ""}`
          }
          emptyMessage={`No rolls match "${searchTerm}".`}
        />
      </div>

      <div className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`} style={{ width: isPanelOpen ? "100%" : "40%" }}>
        <div className={`${classes["panel-header"]} ${classes["border-bottom"]}`}>
          <h3>
            {drawerMode === "production" && (selectedRoll ? `Edit Log: ${selectedRoll}` : "Create Roll")}
            {drawerMode === "assignMA" && `Assign / Review MA Numbers: ${selectedRoll}`}
            {drawerMode === "rejectMode" && `Reject Action Config: ${selectedRoll}`}
            {drawerMode === "barcodeView" && `Roll Saved: ${savedRollInfo ? savedRollInfo.rollNo : ""}`}
          </h3>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {drawerMode === "assignMA" && (
              <button type="button" className={classes["btn-toggle-form"]} onClick={() => setShowMaForm(!showMaForm)}>
                {showMaForm ? <FiEyeOff /> : <FiEye />} {showMaForm ? "Hide Form" : "Show Form"}
              </button>
            )}
            <button className={classes["btn-close"]} onClick={() => (drawerMode === "barcodeView" ? handleCloseBarcodeView() : setIsPanelOpen(false))}>
              <FiX />
            </button>
          </div>
        </div>

        {/* --- Production form (269 only, reachable via row Edit) --- */}
        {drawerMode === "production" && (
          <form onSubmit={handleProductionSubmit} className={classes["production-form"]}>
            <div className={classes["form-grid"]}>
              <div className={classes["form-group"]}>
                <label>Production Date</label>
                <input type="date" name="date" value={productionFormData.date} onChange={handleInputChange} required />
              </div>
              <div className={classes["form-group"]}>
                <label>Roll No</label>
                <input type="text" name="rollNo" value={productionFormData.rollNo} onChange={handleInputChange} placeholder="Auto-generated if left blank" disabled={!!selectedRoll} />
              </div>
              <div className={classes["form-group"]}>
                <label>Start Time</label>
                <input type="time" name="startTime" value={productionFormData.startTime} onChange={handleInputChange} required />
              </div>
              <div className={classes["form-group"]}>
                <label>End Time</label>
                <input type="time" name="endTime" value={productionFormData.endTime} onChange={handleInputChange} required />
              </div>
              <div className={classes["form-group"]}>
                <label>C.Weight</label>
                <input type="number" name="cWeight" value={productionFormData.cWeight} onChange={handleInputChange} required placeholder="Calculated Weight" />
              </div>
              <div className={classes["form-group"]}>
                <label>A.Weight</label>
                <input type="number" name="aWeight" value={productionFormData.aWeight} onChange={handleInputChange} required placeholder="Actual Weight" />
              </div>
              <div className={classes["form-group"]}>
                <label>Deckle Width</label>
                <input type="number" name="deckleWidth" value={productionFormData.deckleWidth} onChange={handleInputChange} required placeholder="Deckle Width" />
              </div>
              <div className={classes["form-group"]}>
                <label>Shift</label>
                <select name="shift" value={productionFormData.shift} onChange={handleInputChange}>
                  <option value="A">Shift A</option>
                  <option value="B">Shift B</option>
                  <option value="C">Shift C</option>
                </select>
              </div>
            </div>
            <div className={classes["form-actions"]}>
              <button type="button" className={classes["btn-secondary"]} onClick={() => setIsPanelOpen(false)}>Cancel</button>
              <button type="submit" className={classes["btn-save"]}>{selectedRoll ? "Save Changes" : "Create Record"}</button>
            </div>
          </form>
        )}

        {/* --- Reject reason capture (reachable when a logged roll is Rejected) --- */}
        {drawerMode === "rejectMode" && (
          <form onSubmit={handleRejectSubmit} className={classes["production-form"]}>
            <div className={classes["form-grid"]} style={{ gridTemplateColumns: "1fr" }}>
              <div className={classes["form-group"]}>
                <label style={{ color: "#e03131", fontWeight: "bold" }}>Reject Type Category Dropdown</label>
                <select value={rejectType} onChange={(e) => setRejectType(e.target.value)} required>
                  <option value="GSM Variation">GSM Variation</option>
                  <option value="Wrinkles Defect">Wrinkles Defect</option>
                  <option value="Joint Roll Issue">Joint Roll Issue</option>
                  <option value="Tearing / Moisture Failure">Tearing / Moisture Failure</option>
                  <option value="Other Reasons">Other Reasons</option>
                </select>
              </div>
              <div className={classes["form-group"]}>
                <label>Remarks / Notes</label>
                <input type="text" value={rejectRemarks} onChange={(e) => setRejectRemarks(e.target.value)} placeholder="Enter rejection root cause reasoning..." required />
              </div>
            </div>
            <div className={classes["form-actions"]} style={{ justifyContent: "flex-end", marginTop: "auto" }}>
              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" className={classes["btn-secondary"]} onClick={() => setIsPanelOpen(false)}>Cancel</button>
                <button type="submit" style={{ backgroundColor: "#e03131", color: "white", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer", fontWeight: "500" }}>
                  Save Reject Info
                </button>
              </div>
            </div>
          </form>
        )}

        {/* --- Assign / Review MA numbers (272 primary flow, also reachable from 269) --- */}
        {drawerMode === "assignMA" && (
          <div className={classes["ma-container"]}>
            <div className={classes["ma-split"]}>
              <div className={`${classes["ma-table-col"]} ${!showMaForm ? classes["expanded"] : ""}`}>
                <h4 className={classes["ma-col-heading"]}>Assigned MA Summary</h4>
                <div className={classes["mini-table-wrapper"]}>
                  <table className={classes["mini-table"]}>
                    <thead>
                      <tr>
                        <th>MA Num</th><th>GSM</th><th>Customer Name</th><th>Order No</th><th>Deckle Combo</th><th>Status</th>
                        <th style={{ textAlign: "center" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentRollMaRecords.length === 0 ? (
                        <tr><td colSpan="7" className={classes["no-data"]}>No MA numbers assigned yet.</td></tr>
                      ) : (
                        currentRollMaRecords.map((rec) => {
                          const customerNames = [...new Set((rec.items || []).map((item) => item.customerName).filter(Boolean))];
                          const deckleCombo = (rec.items || [])
                            .map((item) => item.sizeA)
                            .filter((size, index, arr) => size !== undefined && size !== null && size !== "" && arr.indexOf(size) === index)
                            .join("+");

                          return (
                            <tr
                              key={rec.id}
                              className={selectedMaId === rec.id ? classes["sub-row-editing"] : ""}
                              onClick={() => handleViewRollCard(rec)}
                              style={{ cursor: "pointer" }}
                              title="Click to view Roll Card breakdown"
                            >
                              <td><span className={classes["ma-tag"]}>{rec.maNumber}</span></td>
                              <td>{rec.gsm}</td>
                              <td>
                                <div style={{ maxWidth: "220px", whiteSpace: "normal", lineHeight: "1.4" }}>
                                  {customerNames.length > 0 ? customerNames.map((customer, index) => <div key={index}>{customer}</div>) : "-"}
                                </div>
                              </td>
                              <td><span style={{ fontWeight: 600, color: "#495057" }}>{rec.orderNo || "-"}</span></td>
                              <td>
                                <span style={{ display: "inline-block", padding: "4px 8px", borderRadius: "5px", background: "#f1f3f5", fontWeight: 600, color: "#343a40", whiteSpace: "nowrap" }}>
                                  {deckleCombo || "-"}
                                </span>
                              </td>
                              <td>
                                <span
                                  style={{
                                    padding: "3px 8px", borderRadius: "4px", fontWeight: 600,
                                    background: (STATUS_BADGE_STYLES[rec.status] || {}).background || "#e9ecef",
                                    color: (STATUS_BADGE_STYLES[rec.status] || {}).color || "#495057",
                                  }}
                                >
                                  {rec.status || "Re-work"}
                                </span>
                              </td>
                              <td style={{ textAlign: "center" }}>
                                <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
                                  <button type="button" className={classes["btn-mini-edit"]} title="View Roll Card" onClick={(e) => { e.stopPropagation(); handleViewRollCard(rec); }}>
                                    <FiLayers />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {showMaForm && (
                <div className={classes["ma-form-col"]}>
                  <form onSubmit={handleMaSubmit} className={classes["ma-inline-form"]}>
                    <h5 className={classes["form-status-indicator"]}>{selectedMaId ? "Mode: Editing Entry" : "Mode: Adding New Entry"}</h5>
                    <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                      <button type="button" className={classes["btn-add-ma"]} style={{ flex: 1, background: maType === "Prime" ? "#198754" : "#6c757d" }} onClick={() => setMaType("Prime")}>
                        Prime
                      </button>
                      <button type="button" className={classes["btn-add-ma"]} style={{ flex: 1, background: maType === "Mix" ? "#3f709bff" : "#6c757d" }} onClick={() => setMaType("Mix")}>
                        Mix
                      </button>
                    </div>
                    <div className={classes["form-group"]}>
                      <label>Scan Roll</label>
                      <input type="text" placeholder="Scan Barcode" value={selectedRoll || ""} readOnly />
                    </div>
                    <div className={classes["form-grid"]}>
                      <div className={classes["form-group"]}>
                        <label>{maType === "Prime" ? "MA Prime Number" : "MA Mix Number"}</label>
                        <select name="maNumber" value={maFormData.maNumber} onChange={(e) => setMaFormData({ ...maFormData, maNumber: e.target.value })}>
                          {maType === "Prime" ? (
                            <>
                              <option value="MAP001">MAP001</option>
                              <option value="MAP002">MAP002</option>
                              <option value="MAP003">MAP003</option>
                            </>
                          ) : (
                            <>
                              <option value="MAM001">MAM001</option>
                              <option value="MAM002">MAM002</option>
                              <option value="MAM003">MAM003</option>
                            </>
                          )}
                        </select>
                      </div>
                      <div className={classes["form-group"]}>
                        <label>Balance Sets</label>
                        <input type="text" name="balanceSets" value={maFormData.balanceSets} disabled />
                      </div>
                      <div className={classes["form-group"]}>
                        <label>GSM</label>
                        <input type="text" name="gsm" value={maFormData.gsm} disabled />
                      </div>
                      <div className={classes["form-group"]}>
                        <label>Assigned Set</label>
                        <input type="text" name="currentSet" value={maFormData.currentSet} onChange={(e) => setMaFormData({ ...maFormData, currentSet: e.target.value })} required />
                      </div>
                      <div className={classes["form-group"]}>
                        <label>Speed</label>
                        <input type="text" name="speed" value={maFormData.speed} onChange={(e) => setMaFormData({ ...maFormData, speed: e.target.value })} required />
                      </div>
                      <div className={classes["form-group"]}>
                        <label>Theoretical Draw</label>
                        <input type="text" name="theoreticalDraw" value={maFormData.theoreticalDraw} onChange={(e) => setMaFormData({ ...maFormData, theoreticalDraw: e.target.value })} required />
                      </div>
                      <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                        <label>Shift</label>
                        <select name="shift" value={maFormData.shift} onChange={(e) => setMaFormData({ ...maFormData, shift: e.target.value })}>
                          <option value="A">Shift A</option>
                          <option value="B">Shift B</option>
                          <option value="C">Shift C</option>
                        </select>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
                      <button type="submit" className={classes["btn-add-ma"]}>{selectedMaId ? "Save MA Updates" : "Add MA Entry"}</button>
                      {selectedMaId && (
                        <button type="button" className={classes["btn-cancel-mini"]} onClick={() => { setSelectedMaId(null); setMaFormData(initialMaForm); }}>
                          Cancel Edit
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- Barcode / print view after a roll is created or updated (269) --- */}
        {drawerMode === "barcodeView" && savedRollInfo && (
          <div className={classes["barcode-view"]}>
            <div className={classes["barcode-success"]}>
              <FiCheckCircle />
              <p>Roll <strong>{savedRollInfo.rollNo}</strong> saved successfully.</p>
            </div>
            <div className={classes["sticker-preview"]}>
              <div className={classes["sticker-roll-no"]}>{savedRollInfo.rollNo}</div>
              <div className={classes["sticker-qty"]}>Qty: {savedRollInfo.qty || "-"}</div>
              <div className={classes["sticker-barcode"]}>
                <Barcode id={`barcode-print-${savedRollInfo.rollNo}`} value={savedRollInfo.rollNo} width={1.4} height={55} fontSize={12} />
              </div>
            </div>
            <div className={classes["form-actions"]}>
              <button type="button" className={classes["btn-secondary"]} onClick={handleCloseBarcodeView}>Close</button>
              <button
                type="button"
                className={classes["btn-save"]}
                onClick={(e) => handlePrintBarcodeSticker(e, savedRollInfo.rollNo, savedRollInfo.qty, `barcode-print-${savedRollInfo.rollNo}`)}
              >
                <FaPrint /> Print Barcode
              </button>
            </div>
          </div>
        )}
      </div>

      {rollCardOpen && (
        <>
          {currentRollMaRecords.length > 1 && (
            <button
              type="button"
              onClick={handleNextRollCard}
              title="Next Roll Card"
              style={{
                position: "fixed", left: "18px", top: "50%", transform: "translateY(-50%)", zIndex: 10001,
                width: "42px", height: "42px", borderRadius: "50%", border: "1px solid #dee2e6", background: "#ffffff",
                color: "#343a40", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              <FiChevronRight size={22} />
            </button>
          )}
          <RollCard
            data={rollCardData}
            open={rollCardOpen}
            onClose={() => { setRollCardOpen(false); setSelectedMaRecordId(null); setRollCardData(null); }}
            onItemsChange={(updatedItems) => {
              if (!selectedMaRecordId) return;
              setAssignedMaRecords((prev) => prev.map((rec) => (rec.id === selectedMaRecordId ? { ...rec, items: updatedItems } : rec)));
              setRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
            }}
            qcMode
            onSaveQc={handleSaveQc}
          />
        </>
      )}
    </div>
  );
};

export default RollManagementCenter;
