import React, { useState, useEffect } from "react";
import classes from "./JumboCreateAndMapSearch.module.css";
import { useSelector, useDispatch } from "react-redux";
import useFetch from "use-http";
import Barcode from "react-barcode";
import { FaDownload, FaPrint, FaSpinner } from "react-icons/fa";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import RollCard from "./RollCard";
import DataTable from "./DataTable";

const FiPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const FiEye = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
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

const ACTIVITY = {
  MANAGE_ROLL: 224,
  ASSIGN_MA: 227,
  QC_ROLL: 228,
};

// Status -> highlight styling map so it's obvious at a glance which rolls
// still need a decision/update. Purely presentational, no behavior change.
const STATUS_HIGHLIGHT = {
  New: { bg: "#fff4e0", color: "#e8590c", border: "#ffd8a8", dot: "#f76707", pulse: true },
  Prime: { bg: "#e6fcf5", color: "#0ca678", border: "#c3fae8", dot: "#0ca678", pulse: false },
  "Prime OK": { bg: "#e6fcf5", color: "#0ca678", border: "#c3fae8", dot: "#0ca678", pulse: false },
  NCP: { bg: "#fff0f6", color: "#c2255c", border: "#fcc2d7", dot: "#c2255c", pulse: true },
  Hold: { bg: "#fff9db", color: "#e67700", border: "#ffec99", dot: "#e67700", pulse: true },
  Rejected: { bg: "#fff5f5", color: "#e03131", border: "#ffc9c9", dot: "#e03131", pulse: false },
};

const getStatusStyle = (status) =>
  STATUS_HIGHLIGHT[status] || { bg: "#f1f3f5", color: "#495057", border: "#e9ecef", dot: "#868e96", pulse: false };

// Small self-contained hover tooltip for showing multiple Product Name + GSM
// pairs tied to a roll. Uses only inline styles so it doesn't depend on any
// CSS module classes that may not exist yet.
const ProductGsmTooltip = ({ products }) => {
  const [open, setOpen] = useState(false);

  if (!products || products.length === 0) {
    return <span style={{ color: "#adb5bd", fontSize: "13px" }}>-</span>;
  }

  return (
    <div
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
          padding: "3px 9px",
          borderRadius: "12px",
          background: "#edf2ff",
          color: "#3b5bdb",
          border: "1px solid #dbe4ff",
          fontSize: "12px",
          fontWeight: 600,
          cursor: "default",
        }}
      >
        <FiPackage />
        {products.length} Product{products.length > 1 ? "s" : ""}
      </span>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            zIndex: 50,
            minWidth: "230px",
            maxHeight: "220px",
            overflowY: "auto",
            background: "#fff",
            border: "1px solid #e9ecef",
            borderRadius: "8px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
            padding: "8px",
          }}
        >
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#868e96", textTransform: "uppercase", padding: "2px 4px 6px" }}>
            Product / GSM
          </div>
          {products.map((p, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                padding: "5px 4px",
                borderTop: idx === 0 ? "none" : "1px solid #f1f3f5",
              }}
            >
              <span style={{ fontSize: "12px", color: "#212529", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "150px" }} title={p.name}>
                {p.name || "-"}
              </span>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "#3b5bdb", background: "#edf2ff", padding: "1px 6px", borderRadius: "6px", flexShrink: 0 }}>
                GSM {p.gsm || "-"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ManageRollQc = () => {
  const dispatch = useDispatch();
  const { get, post, loading } = useFetch(api);

  const activityId = useSelector((state) => state.sideBar?.activityId);
  const numericActivityId = Number(activityId);

  const isManageScreen = numericActivityId === ACTIVITY.MANAGE_ROLL;
  const isQcScreen = numericActivityId === ACTIVITY.QC_ROLL;
  const isAssignScreen = !isManageScreen && !isQcScreen;

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  // ---- Manage Roll / Assign MA local data (client-side, non-QC screens) ----
  const [data, setData] = useState([
    { rollNo: "202607001", date: "2026-07-04", time: "08:00", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1200, aWeight: 1185, deckleWidth: 100, status: "New", rejectType: "", remarks: "" },
    { rollNo: "202607002", date: "2026-07-04", time: "08:15", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1250, aWeight: 1220, deckleWidth: 120, status: "New", rejectType: "", remarks: "" },
    { rollNo: "202607003", date: "2026-07-04", time: "09:00", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1180, aWeight: 1160, deckleWidth: 110, status: "New", rejectType: "", remarks: "" },
  ]);

  const [assignedMaRecords, setAssignedMaRecords] = useState([
    {
      id: 1, rollNo: "202607001", maNumber: "MA001", balanceSets: "5", gsm: "80", currentSet: "1", speed: "450", theoreticalDraw: "12", shift: "A",
      parentRollNo: "20072607A", lotNo: "26072002", quality: "GLD", dCom: "62+65+89+62", idOd: "3/100", rate: 278.0,
      set: { setNo: 1, lengthSetPoint: 2800.0, weight: 1946.0, oDia: "", length: "" },
      rewoundWeight: 1946.0, trimWeight: 49.0, repulpWeight: 0.0, totalWeight: 1946.0, remarks: "Production Booking", qcStatus: "", qcNote: "",
      items: [
        { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", status: "", remarks: "" },
        { itemCode: "GLD250BDL06500800P", gsm: 250, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", status: "", remarks: "" },
        { itemCode: "GLD250REL08900000P", gsm: 250, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", status: "", remarks: "" },
        { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", status: "", remarks: "" },
      ],
    },
    {
      id: 2, rollNo: "202607001", maNumber: "MA002", balanceSets: "8", gsm: "100", currentSet: "2", speed: "420", theoreticalDraw: "11", shift: "A",
      parentRollNo: "20072607A", lotNo: "26072003", quality: "GLD", dCom: "70+95", idOd: "3/100", rate: 265.0,
      set: { setNo: 2, lengthSetPoint: 2600.0, weight: 1780.0, oDia: "", length: "" },
      rewoundWeight: 1780.0, trimWeight: 40.0, repulpWeight: 0.0, totalWeight: 1780.0, remarks: "Production Booking", qcStatus: "", qcNote: "",
      items: [
        { itemCode: "GLD100REL07000000P", gsm: 100, sizeA: 70.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", status: "", remarks: "" },
        { itemCode: "GLD100REL09500000P", gsm: 100, sizeA: 95.0, sizeB: 0.0, customerName: "SUN TRADERS", status: "", remarks: "" },
      ],
    },
    {
      id: 3, rollNo: "202607001", maNumber: "MA003", balanceSets: "6", gsm: "120", currentSet: "3", speed: "430", theoreticalDraw: "13", shift: "B",
      parentRollNo: "20072607A", lotNo: "26072004", quality: "GLD", dCom: "62+65+89", idOd: "3/100", rate: 270.0,
      set: { setNo: 3, lengthSetPoint: 2700.0, weight: 1890.0, oDia: "", length: "" },
      rewoundWeight: 1890.0, trimWeight: 45.0, repulpWeight: 0.0, totalWeight: 1890.0, remarks: "Production Booking", qcStatus: "", qcNote: "",
      items: [
        { itemCode: "GLD120REL06200000P", gsm: 120, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", status: "", remarks: "" },
        { itemCode: "GLD120BDL06500800P", gsm: 120, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", status: "", remarks: "" },
        { itemCode: "GLD120REL08900000P", gsm: 120, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", status: "", remarks: "" },
      ],
    },
    {
      id: 4, rollNo: "202607001", maNumber: "MA004", balanceSets: "10", gsm: "140", currentSet: "4", speed: "410", theoreticalDraw: "10", shift: "C",
      parentRollNo: "20072607A", lotNo: "26072005", quality: "GLD", dCom: "62+89", idOd: "3/100", rate: 280.0,
      set: { setNo: 4, lengthSetPoint: 2900.0, weight: 2010.0, oDia: "", length: "" },
      rewoundWeight: 2010.0, trimWeight: 52.0, repulpWeight: 0.0, totalWeight: 2010.0, remarks: "Production Booking", qcStatus: "", qcNote: "",
      items: [
        { itemCode: "GLD140REL06200000P", gsm: 140, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", status: "", remarks: "" },
        { itemCode: "GLD140REL08900000P", gsm: 140, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", status: "", remarks: "" },
      ],
    },
  ]);

  // ---- QC screen dynamic data (fetched from backend) ----
  const [qcSetList, setQcSetList] = useState([]);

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

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production");
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [productionFormData, setProductionFormData] = useState(initialProductionForm);
  const [editingStatus, setEditingStatus] = useState(null);
  const [rejectType, setRejectType] = useState("");
  const [rejectRemarks, setRejectRemarks] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [savedRollInfo, setSavedRollInfo] = useState(null);
  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);
  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);

  // Modal Roll Card state for the dynamic QC screen
  const [selectedItemMapId, setSelectedItemMapId] = useState(null);

  // Fetch dynamic set-wise list from backend (QC screen)
  const fetchQcSetList = async () => {
    try {
      const res = await get("/jumboSchedule/qc/set-wise-list");
      if (Array.isArray(res)) {
        setQcSetList(res);
      } else if (res?.data && Array.isArray(res.data)) {
        setQcSetList(res.data);
      }
    } catch (err) {
      console.error("Failed to load QC sets:", err);
      showAlert("Error loading QC set data", "danger");
    }
  };

  useEffect(() => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setRollCardOpen(false);
    setSelectedMaRecordId(null);

    if (isQcScreen) {
      fetchQcSetList();
    }
  }, [activityId]);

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
    if (item.status === "Rejected") return;
    setSelectedRoll(item.rollNo);
    setDrawerMode("assignMA");
    setIsPanelOpen(true);
  };

  const handleRejectClick = (e, item) => {
    e.stopPropagation();
    setSelectedRoll(item.rollNo);
    setRejectType(item.rejectType || "GSM Variation");
    setRejectRemarks(item.remarks || "");
    setDrawerMode("rejectMode");
    setIsPanelOpen(true);
  };

  const handleRejectSubmit = (e) => {
    e.preventDefault();
    setData((prev) =>
      prev.map((row) =>
        row.rollNo === selectedRoll
          ? { ...row, status: "Rejected", rejectType, remarks: rejectRemarks }
          : row
      )
    );
    setIsPanelOpen(false);
    setSelectedRoll(null);
  };

  const handlePrimeOkClick = (e, item) => {
    e.stopPropagation();
    setData((prev) =>
      prev.map((row) =>
        row.rollNo === item.rollNo
          ? { ...row, status: "Prime OK", rejectType: "", remarks: "" }
          : row
      )
    );
  };
  const currentRollMaRecords = assignedMaRecords.filter(
    (rec) => rec.rollNo === selectedRoll
  );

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
      qcStatus: rec.qcStatus || "",
      qcNote: rec.qcNote || "",
    });

    setRollCardOpen(true);
  };

  const handleNextRollCard = () => {
    if (!currentRollMaRecords.length) return;

    const currentIndex = currentRollMaRecords.findIndex(
      (rec) => rec.id === selectedMaRecordId
    );

    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + 1) % currentRollMaRecords.length;

    const nextRecord = currentRollMaRecords[nextIndex];

    handleViewRollCard(nextRecord);
  };

  const handleRollCardItemsChange = (updatedItems) => {
    if (!selectedMaRecordId) return;
    setAssignedMaRecords((prev) =>
      prev.map((rec) => (rec.id === selectedMaRecordId ? { ...rec, items: updatedItems } : rec))
    );
  };

  const handleSaveQcDecision = ({ status, qcNote, items }) => {
    if (!selectedMaRecordId) return;

    let affectedRollNo = null;

    setAssignedMaRecords((prev) =>
      prev.map((rec) => {
        if (rec.id === selectedMaRecordId) {
          affectedRollNo = rec.rollNo;
          return { ...rec, qcStatus: status, qcNote, items };
        }
        return rec;
      })
    );

    if (affectedRollNo) {
      setData((prev) =>
        prev.map((row) =>
          row.rollNo === affectedRollNo
            ? { ...row, status: status, remarks: qcNote }
            : row
        )
      );
    }

    setRollCardOpen(false);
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
        prev.map((item) =>
          item.rollNo === selectedRoll ? { ...item, ...productionFormData, rollNo: selectedRoll } : item
        )
      );
      setSavedRollInfo({ rollNo: selectedRoll, qty: productionFormData.aWeight });
    } else {
      const generatedRollNo =
        productionFormData.rollNo?.trim() || generateNextRollNo(productionFormData.date);
      const now = new Date();
      const currentTime = now.toTimeString().split(" ")[0].substring(0, 5);
      const newRecord = {
        time: currentTime,
        status: "New",
        rejectType: "",
        remarks: "",
        ...productionFormData,
        rollNo: generatedRollNo,
      };
      setData((prev) => [newRecord, ...prev]);
      setSavedRollInfo({ rollNo: generatedRollNo, qty: productionFormData.aWeight });
    }
    setDrawerMode("barcodeView");
  };

  const generateJumboBarcodeValue = (item) =>
    `Roll:${item.rollNo}|Dt:${item.date}|Tm:${item.time}|Sf:${item.shift}|ST:${item.startTime}|ET:${item.endTime}|CWt:${item.cWeight}|AWt:${item.aWeight}|Dk:${item.deckleWidth}`;

  const downloadJumboBarcode = (e, rollNo) => {
    e.stopPropagation();
    const svgElement = document.getElementById(`barcode-jumbo-${rollNo}`);
    if (!svgElement) return;
    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const blobURL = (window.URL || window.webkitURL).createObjectURL(svgBlob);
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
      <html><head><title>Print Barcode Sticker - ${rollNo}</title>
      <style>
        @page { size: auto; margin: 4mm; }
        body { font-family: sans-serif; margin: 0; padding: 12px; display:flex; align-items:center; justify-content:center; }
        .sticker { border: 1px dashed #333; padding: 10px 14px; width: 260px; text-align: center; }
        .sticker .roll-no { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
        .sticker .qty { font-size: 13px; font-weight: 600; margin-bottom: 8px; }
        .sticker svg { width: 100%; height: auto; }
      </style></head><body>
        <div class="sticker">
          <div class="roll-no">${rollNo}</div>
          <div class="qty">Qty: ${qty !== undefined && qty !== "" ? qty : "-"}</div>
          ${svgString}
        </div>
        <script>window.onload=function(){window.focus();window.print();};window.onafterprint=function(){window.close();};</script>
      </body></html>
    `);
    printWindow.document.close();
  };

  const handleCloseBarcodeView = () => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
  };

  const handleRowClick = (e, item) => {
    if (isManageScreen) handleEditProductionClick(e, item);
    else if (isAssignScreen) handleViewMaClick(e, item);
  };

  // Collects Product Name + GSM pairs for a given roll number, pulled from
  // the MA records already assigned to that roll. Used by the tooltip column.
  const getRollProductInfo = (rollNo) => {
    const recs = assignedMaRecords.filter((rec) => rec.rollNo === rollNo);
    const products = [];
    recs.forEach((rec) => {
      (rec.items || []).forEach((it) => {
        products.push({
          name: it.customerName,
          gsm: it.gsm ?? rec.gsm,
        });
      });
    });
    return products;
  };

  const filteredData = data.filter((item) =>
    item.rollNo.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const columns = [
    {
      key: "rollNo",
      label: "Roll No",
      render: (item) => <span className={classes["roll-badge"]}>{item.rollNo}</span>,
    },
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
    {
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
                  setData((prev) =>
                    prev.map((row) =>
                      row.rollNo === item.rollNo ? { ...row, status: e.target.value } : row
                    )
                  );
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
                className={classes.statusText}
                onClick={() => setEditingStatus(item.rollNo)}
                title="Click to update status"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "4px 10px",
                  borderRadius: "999px",
                  background: style.bg,
                  color: style.color,
                  border: `1px solid ${style.border}`,
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: style.dot,
                    animation: style.pulse ? "roll-status-pulse 1.4s ease-in-out infinite" : "none",
                    flexShrink: 0,
                  }}
                />
                {item.status}
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: "actions",
      label: "Actions",
      width: "1%",
      nowrap: true,
      render: (item) => {
        const isRejected = item.status === "Rejected";
        return (
          <div className={classes["actions-cell-wrapper"]} onClick={(e) => e.stopPropagation()}>
            {isManageScreen && (
              <button
                className={classes["btn-action"]}
                title="Edit Production Log"
                onClick={(e) => handleEditProductionClick(e, item)}
              >
                <FiEdit size={13} /> Edit
              </button>
            )}
            {isAssignScreen && (
              <button
                className={classes["btn-action"]}
                title="View Assigned MA Numbers"
                disabled={isRejected}
                onClick={(e) => handleViewMaClick(e, item)}
              >
                <FiEye /> View
              </button>
            )}
            {isQcScreen && (
              !isRejected ? (
                <>
                  <button
                    className={classes["btn-action"]}
                    style={{ backgroundColor: "#e6fcf5", color: "#0ca678", borderColor: "#c3fae8" }}
                    onClick={(e) => handlePrimeOkClick(e, item)}
                  >
                    Prime OK
                  </button>
                  <button
                    className={`${classes["btn-action"]} ${classes["btn-reject"]}`}
                    onClick={(e) => handleRejectClick(e, item)}
                  >
                    <FiTrash2 /> Reject
                  </button>
                </>
              ) : (
                <button
                  className={classes["btn-action"]}
                  style={{ backgroundColor: "#e6fcf5", color: "#0ca678", borderColor: "#c3fae8" }}
                  onClick={(e) => { e.stopPropagation(); handleEditProductionClick(e, item); }}
                >
                  View Defect
                </button>
              )
            )}
          </div>
        );
      },
    },
  ];

  if (isManageScreen) {
    columns.push({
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
            <button className={classes["download-btn"]} onClick={(e) => downloadJumboBarcode(e, item.rollNo)}>
              <FaDownload />
            </button>
            <button
              className={classes["print-btn"]}
              onClick={(e) => handlePrintBarcodeSticker(e, item.rollNo, item.aWeight, `barcode-jumbo-${item.rollNo}`)}
            >
              <FaPrint />
            </button>
          </div>
        );
      },
    });
  }

  // ---- Dynamic QC screen (API-driven) ----
  const handleOpenRollCard = (row) => {
    setSelectedItemMapId(row.itemMapId);

    setRollCardData({
      jumboId: row.jumboId,
      jumboItemId: row.jumboItemId,
      itemMapId: row.itemMapId,

      // Section 1: Header
      parentRollNo: row.rollNo || `ROLL-${row.jumboId || ""}`,
      date: row.date || new Date().toISOString().split("T")[0],
      time: row.time || "",
      shift: row.shift || "A",
      maNo: row.maNo,
      lotNo: row.lotNo || "-",
      gsm: row.gsm,
      quality: row.quality || "GLD",
      dCom: row.dCom || "-",
      deckleWidth: row.deckleWidth || "-",
      rate: row.deckleWidth,
      idOd: row.idOd || "3/100",
      remarks: row.remarks || "Production Booking",

      // Section 2: Set metrics
      set: {
        setNo: row.setNo,
        lengthSetPoint: row.lengthSetPoint || 2800.0,
        weight: row.weight || 0,
      },
      rewoundWeight: row.rewoundWeight || 0,
      trimWeight: row.trimWeight || 0,
      repulpWeight: row.repulpWeight || 0,
      totalWeight: row.totalWeight || 0,

      // Section 3: Items
      items: row.items || [],

      // QC Details
      qcStatus: row.status || row.qcStatus || "",
      qcRemarks: row.qcRemarks || row.qcNote || "",
      statusId: row.statusId || row.qcStatusId || "",
    });

    setRollCardOpen(true);
  };

  const handleSaveQcDecisionApi = async ({
    statusId,
    status,
    qcRemarks,
    jumboItemId,
    jumboId,
    itemMapId,
  }) => {
    try {
      const payload = {
        itemMapId: selectedItemMapId || itemMapId,
        jumboId,
        jumboItemId,
        statusId,
        qcStatus: status,
        qcRemarks: qcRemarks,
      };

      const res = await post("/jumboSchedule/qc/save-decision", payload);

      if (res) {
        showAlert(`Set status updated to ${status}`);
        fetchQcSetList();
        setRollCardOpen(false);
      }
    } catch (err) {
      console.error("Failed to save QC decision:", err);
      showAlert("Failed to save QC decision", "danger");
    }
  };

  const handlePrimeOkClickApi = async (e, row) => {
    e.stopPropagation();
    try {
      await post("/jumboSchedule/qc/quick-status", {
        itemMapId: row.itemMapId,
        status: "Prime",
      });
      showAlert(`Set ${row.setNo} of ${row.maNo} marked as Prime OK`);
      fetchQcSetList();
    } catch (err) {
      console.error(err);
      showAlert("Error updating status", "danger");
    }
  };

  const filteredQcData = qcSetList.filter((item) => {
    const term = searchTerm.trim().toLowerCase();
    return (
      (item.rollNo || "").toLowerCase().includes(term) ||
      (item.maNo || "").toLowerCase().includes(term) ||
      String(item.setNo || "").includes(term)
    );
  });

  if (isQcScreen) {
    return (
      <div className={classes["jumbo-dashboard"]}>
        <div className={classes["master-panel"]} style={{ width: "100%" }}>
          <div className={classes["panel-header"]}>
            <div>
              <h2>QC Set-Wise Production Review</h2>
              <p className={classes.subtitle}>
                Total Sets Pending / Processed: {filteredQcData.length}
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div className={classes["search-box"]}>
                <FiSearch />
                <input
                  type="text"
                  placeholder="Search Roll, MA No, Set..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {loading && <FaSpinner className="fa-spin" color="#0284c7" />}
            </div>
          </div>

          <div className={classes["table-responsive"]}>
            <table className={classes["production-table"]}>
              <thead>
                <tr>
                  <th style={{ width: "60px" }}>SI NO</th>
                  <th>Roll No</th>
                  <th>MA No</th>
                  <th>Set No</th>
                  <th>Date</th>
                  <th>Shift</th>
                  <th>GSM</th>
                  <th>Lot / Batch</th>
                  <th>Total Wt (KG)</th>
                  <th>Status</th>
                  <th style={{ textAlign: "center", width: "180px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredQcData.map((row, index) => {
                  const isPrime = row.status === "Prime" || row.status === "Prime OK";
                  const isRejected = row.status === "Rejected" || row.status === "Re-work";

                  return (
                    <tr
                      key={row.itemMapId || index}
                      onClick={() => handleOpenRollCard(row)}
                      style={{ cursor: "pointer" }}
                    >
                      <td>{index + 1}</td>
                      <td>
                        <span className={classes["roll-badge"]}>{row.rollNo || "-"}</span>
                      </td>
                      <td>
                        <strong style={{ color: "#0284c7" }}>{row.maNo}</strong>
                      </td>
                      <td>
                        <span
                          style={{
                            background: "#e0f2fe",
                            color: "#0369a1",
                            padding: "2px 8px",
                            borderRadius: "4px",
                            fontWeight: "700",
                            fontSize: "12px",
                          }}
                        >
                          Set {row.setNo || row.setNumberStr}
                        </span>
                      </td>
                      <td>{row.date || "-"}</td>
                      <td><strong>{row.shift || "A"}</strong></td>
                      <td>{row.gsm || "-"}</td>
                      <td>{row.lotNo || "-"}</td>
                      <td>{Number(row.totalWeight || 0).toFixed(2)}</td>
                      <td>
                        <span
                          className={`${classes["status-tag"]} ${isRejected
                              ? classes["status-rejected"]
                              : isPrime
                                ? classes["status-active"]
                                : ""
                            }`}
                          style={{
                            background: isPrime
                              ? "#dcfce7"
                              : isRejected
                                ? "#fee2e2"
                                : "#f1f5f9",
                            color: isPrime
                              ? "#166534"
                              : isRejected
                                ? "#991b1b"
                                : "#475569",
                          }}
                        >
                          {row.status || "PENDING"}
                        </span>
                      </td>
                      <td onClick={(e) => e.stopPropagation()} style={{ textAlign: "center" }}>
                        <div style={{ display: "inline-flex", gap: "6px" }}>
                          <button
                            type="button"
                            className={classes["btn-action"]}
                            title="View Roll Card Breakdown"
                            onClick={() => handleOpenRollCard(row)}
                          >
                            <FiLayers /> View
                          </button>

                          <>
                            <button
                              type="button"
                              className={classes["btn-action"]}
                              style={{
                                backgroundColor: "#e6fcf5",
                                color: "#0ca678",
                                borderColor: "#c3fae8",
                              }}
                              onClick={(e) => handlePrimeOkClickApi(e, row)}
                            >
                              Prime OK
                            </button>
                            <button
                              type="button"
                              className={`${classes["btn-action"]} ${classes["btn-reject"]}`}
                              onClick={() => handleOpenRollCard(row)}
                            >
                              <FiTrash2 /> Reject
                            </button>
                          </>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredQcData.length === 0 && (
                  <tr>
                    <td colSpan="11" className={classes["no-data"]} style={{ textAlign: "center", padding: "32px" }}>
                      No set-wise production rows found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Roll Card Modal showing the 3 dynamic sections */}
        <RollCard
          data={rollCardData}
          open={rollCardOpen}
          onClose={() => setRollCardOpen(false)}
          readOnly={!isQcScreen}
          qcMode={isQcScreen}
          onSaveQc={handleSaveQcDecisionApi}
        />
      </div>
    );
  }

  // ---- Manage Roll / Assign MA screens ----
  return (
    <div className={classes["jumbo-dashboard"]}>
      {/* keyframes for the status "needs attention" pulse dot */}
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
            <h2>
              {isManageScreen ? "Manage Roll" : "Manage Roll QC"}
            </h2>
            <p className={classes.subtitle}>Total Records: {filteredData.length}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div className={classes["search-box"]}>
              <FiSearch />
              <input
                type="text"
                placeholder="Search Roll No..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {isManageScreen && (
              <button className={classes["btn-primary"]} onClick={handleOpenAddForm}>
                <FiPlus /> Create New Roll
              </button>
            )}
          </div>
        </div>

        <DataTable
          columns={columns}
          data={filteredData}
          rowKey={(item) => item.rollNo}
          onRowClick={(item, e) => handleRowClick(e, item)}
          rowClassName={(item) =>
            `${selectedRoll === item.rollNo ? classes["row-selected"] : ""} ${item.status === "Rejected" ? classes["row-rejected-style"] : ""
            }`
          }
          emptyMessage={`No rolls match "${searchTerm}".`}
        />
      </div>

      <div className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`} style={{ width: isPanelOpen ? "100%" : "40%" }}>
        <div className={`${classes["panel-header"]} ${classes["border-bottom"]}`}>
          <h3>
            {drawerMode === "production" && (selectedRoll ? `Edit Log: ${selectedRoll}` : "Create Roll")}
            {drawerMode === "assignMA" && `Assigned MA Numbers: ${selectedRoll}`}
            {drawerMode === "rejectMode" && `Reject Action Config: ${selectedRoll}`}
            {drawerMode === "barcodeView" && `Roll Saved: ${savedRollInfo?.rollNo || ""}`}
          </h3>
          <button
            className={classes["btn-close"]}
            onClick={() => (drawerMode === "barcodeView" ? handleCloseBarcodeView() : setIsPanelOpen(false))}
          >
            <FiX />
          </button>
        </div>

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
                <input type="number" name="cWeight" value={productionFormData.cWeight} onChange={handleInputChange} required />
              </div>
              <div className={classes["form-group"]}>
                <label>A.Weight</label>
                <input type="number" name="aWeight" value={productionFormData.aWeight} onChange={handleInputChange} required />
              </div>
              <div className={classes["form-group"]}>
                <label>Deckle Width</label>
                <input type="number" name="deckleWidth" value={productionFormData.deckleWidth} onChange={handleInputChange} required />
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

        {drawerMode === "rejectMode" && (
          <form onSubmit={handleRejectSubmit} className={classes["production-form"]}>
            <div className={classes["form-grid"]} style={{ gridTemplateColumns: "1fr" }}>
              <div className={classes["form-group"]}>
                <label style={{ color: "#e03131", fontWeight: "bold" }}>Reject Type</label>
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
                <input type="text" value={rejectRemarks} onChange={(e) => setRejectRemarks(e.target.value)} required />
              </div>
            </div>
            <div className={classes["form-actions"]}>
              <button type="button" className={classes["btn-secondary"]} onClick={() => setIsPanelOpen(false)}>Cancel</button>
              <button type="submit" style={{ backgroundColor: "#e03131", color: "white", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer" }}>
                Save Reject Info
              </button>
            </div>
          </form>
        )}

        {drawerMode === "assignMA" && (
          <div className={classes["ma-container"]}>
            <div className={classes["ma-split"]}>
              <div className={`${classes["ma-table-col"]} ${classes.expanded}`}>
                <h4 className={classes["ma-col-heading"]}>Assigned MA Summary</h4>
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
                        <th style={{ textAlign: "center" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentRollMaRecords.length === 0 ? (
                        <tr>
                          <td colSpan={7} className={classes["no-data"]}>No MA numbers assigned yet.</td>
                        </tr>
                      ) : (
                        currentRollMaRecords.map((rec) => (
                          <tr
                            key={rec.id}
                            onClick={() => handleViewRollCard(rec)}
                            style={{ cursor: "pointer" }}
                            title="Click to view Roll Card breakdown"
                          >
                            <td><span className={classes["ma-tag"]}>{rec.maNumber}</span></td>
                            <td>{rec.gsm}</td>
                            <td>{rec.currentSet}</td>
                            <td>{rec.speed}</td>
                            <td>{rec.theoreticalDraw}</td>
                            <td><strong>{rec.shift}</strong></td>
                            <td style={{ textAlign: "center" }}>
                              <button
                                type="button"
                                className={classes["btn-mini-edit"]}
                                onClick={(e) => { e.stopPropagation(); handleViewRollCard(rec); }}
                              >
                                <FiLayers />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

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
            onClose={() => setRollCardOpen(false)}
            onItemsChange={handleRollCardItemsChange}
            onNextRollCard={
              currentRollMaRecords.length > 1
                ? handleNextRollCard
                : null
            }
            qcMode
            onSaveQc={handleSaveQcDecision}
          />
        </>
      )}
    </div>
  );
};

export default ManageRollQc;
