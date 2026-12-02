import React, { useState, useEffect, useMemo } from "react";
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
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const FiFileText = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const FiEye = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const FiEyeOff = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="1" x2="23" y2="23"></line>
  </svg>
);

const FiEdit = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const FiSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const FiCheckCircle = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const FiLayers = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 17 12 22 22 17"></polyline>
    <polyline points="2 12 12 17 22 12"></polyline>
  </svg>
);

const FiRollCard = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="3" width="16" height="18" rx="2"></rect>
    <line x1="8" y1="8" x2="16" y2="8"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
    <line x1="8" y1="16" x2="12" y2="16"></line>
  </svg>
);

const FiPackageIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16.5 9.4 7.55 4.24"></path>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
    <line x1="12" y1="22.08" x2="12" y2="12"></line>
  </svg>
);
// activity Id's
const ACTIVITY = {
  MANAGE_ROLL: "224",
  MANAGE_ROLL_QC: "269",
  MANAGE_HOLD_ROLLS: "270",
  MANAGE_ROLL_REWORK: "272",
};


const STATUS_HIGHLIGHT = {
  New: { bg: "#fff4e0", color: "#e8590c", border: "#ffd8a8", dot: "#f76707", pulse: true },
  Prime: { bg: "#e6fcf5", color: "#0ca678", border: "#c3fae8", dot: "#0ca678", pulse: false },
  NCP: { bg: "#fff0f6", color: "#c2255c", border: "#fcc2d7", dot: "#c2255c", pulse: true },
  Hold: { bg: "#fff9db", color: "#e67700", border: "#ffec99", dot: "#e67700", pulse: true },
  "Re-work": { bg: "#fff0f6", color: "#c2255c", border: "#fcc2d7", dot: "#c2255c", pulse: true },
};

const getStatusStyle = (status) => {
  return (
    STATUS_HIGHLIGHT[status] || {
      bg: "#f8f9fa",
      color: "#495057",
      border: "#dee2e6",
      dot: "#868e96",
      pulse: false,
    }
  );
};
// product tooltip component
const ProductGsmTooltip = ({ products = [] }) => {
  const [open, setOpen] = useState(false);

  if (!products.length) {
    return <span style={{ color: "#868e96" }}>-</span>;
  }

  return (
    <div
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 9px",
          borderRadius: "14px",
          background: "#eef6ff",
          color: "#1971c2",
          border: "1px solid #d0e7ff",
          fontSize: "12px",
          fontWeight: 600,
          cursor: "pointer",
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <FiPackageIcon />
        </span>
        {products.length} Product{products.length !== 1 ? "s" : ""}
      </div>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 7px)",
            left: "50%",
            transform: "translateX(-50%)",
            width: "310px",
            background: "#ffffff",
            border: "1px solid #dee2e6",
            borderRadius: "8px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 80px",
              gap: "8px",
              padding: "9px 12px",
              background: "#f8f9fa",
              borderBottom: "1px solid #e9ecef",
              fontSize: "11px",
              fontWeight: 700,
              color: "#495057",
            }}
          >
            <span>Product</span>
            <span style={{ textAlign: "right" }}>GSM</span>
          </div>

          <div style={{ maxHeight: "220px", overflowY: "auto" }}>
            {products.map((product, index) => (
              <div
                key={`${product.name}-${product.gsm}-${index}`}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 80px",
                  gap: "8px",
                  alignItems: "center",
                  padding: "9px 12px",
                  borderBottom: index === products.length - 1 ? "none" : "1px solid #f1f3f5",
                  fontSize: "12px",
                }}
              >
                <span style={{ color: "#343a40", fontWeight: 500, wordBreak: "break-word" }}>
                  {product.name}
                </span>
                <span
                  style={{
                    justifySelf: "end",
                    padding: "3px 7px",
                    borderRadius: "10px",
                    background: "#e7f5ff",
                    color: "#1971c2",
                    fontWeight: 700,
                    fontSize: "11px",
                    whiteSpace: "nowrap",
                  }}
                >
                  GSM {product.gsm}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


const JbSearch = () => {
  const activityId = useSelector((state) => state.sideBar?.activityId);
  const dispatch = useDispatch();
  const { get, post, loading } = useFetch(api);

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  const normalizedActivityId = String(activityId ?? "").trim();

// activity flages
  const isManageScreen = normalizedActivityId === ACTIVITY.MANAGE_ROLL;
  const isManageRollQcScreen = normalizedActivityId === ACTIVITY.MANAGE_ROLL_QC;
  const isHoldRollScreen = normalizedActivityId === ACTIVITY.MANAGE_HOLD_ROLLS;
  const isReworkRollScreen = normalizedActivityId === ACTIVITY.MANAGE_ROLL_REWORK;

  const isStatusScreen = isManageRollQcScreen || isHoldRollScreen || isReworkRollScreen;

  const [data, setData] = useState([]);

  const [editingStatus, setEditingStatus] = useState(null);

  const [scanValue, setScanValue] = useState("");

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
    currentSet: "",
    speed: "",
    theoreticalDraw: "",
    shift: "A",
  };

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production");
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [showMaForm, setShowMaForm] = useState(true);
  const [selectedMaId, setSelectedMaId] = useState(null);

  const [productionFormData, setProductionFormData] = useState(initialProductionForm);
  const [maFormData, setMaFormData] = useState(initialMaForm);
  const [maType, setMaType] = useState("Prime");

  const [searchTerm, setSearchTerm] = useState("");

  const [savedRollInfo, setSavedRollInfo] = useState(null);

  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);

  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);
  const [selectedChildReelMaId, setSelectedChildReelMaId] = useState(null);
  const [childReelOpen, setChildReelOpen] = useState(false);
  const [selectedChildReelMa, setSelectedChildReelMa] = useState(null);

  useEffect(() => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setShowMaForm(true);
    setSelectedMaId(null);
    setRollCardOpen(false);
    setSelectedMaRecordId(null);
    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);
    setChildReelOpen(false);
    setSearchTerm("");
  }, [activityId]);

  const normalizeStatus = (status = "") => {
    const value = String(status).trim().toLowerCase();

    if (value === "new") return "New";
    if (value === "hold") return "Hold";
    if (value === "rework") return "Re-work";
    if (value === "re-work") return "Re-work";
    if (value === "r-work") return "Re-work";
    if (value === "prime") return "Prime";
    if (value === "prime ok") return "Prime OK";
    if (value === "ncp") return "NCP";
    if (value === "mix") return "Mix";
    if (value === "rejected") return "Rejected";

    return status || "-";
  };

  const getActivityStatus = (row) => {
    if (!row) return "-";
    return normalizeStatus(row.qcStatus || row.status || "New");
  };

  const fetchScheduleList = async () => {
    try {
      const res = await get("/jumboSchedule/qc/set-wise-list");
      const list = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];

      const mapped = list.map((item) => ({
        id: item.itemMapId,
        itemMapId: item.itemMapId,
        jumboId: item.jumboId,
        jumboItemId: item.jumboItemId,
        rollNo: item.rollNo || `ROLL-${item.jumboId || ""}`,
        maNumber: item.maNo,
        date: item.date || "",
        time: item.time || "",
        shift: item.shift || "A",
        startTime: item.startTime || "",
        endTime: item.endTime || "",
        cWeight: item.cWeight || 0,
        aWeight: item.aWeight || item.totalWeight || 0,
        deckleWidth: item.deckleWidth || "-",
        status: item.status || item.qcStatus || "New",
        qcStatus: item.status || item.qcStatus || "New",

        // MA-table fields
        setNo: item.setNo,
        currentSet: item.setNo,
        gsm: item.gsm,
        lotNo: item.lotNo,
        quality: item.quality || "GLD",
        dCom: item.dCom || "-",
        idOd: item.idOd || "3/100",
        rate: item.rate || item.deckleWidth,
        speed: item.speed || "-",
        theoreticalDraw: item.theoreticalDraw || "-",
        balanceSets: item.balanceSets || "-",

        set: {
          setNo: item.setNo,
          lengthSetPoint: item.lengthSetPoint || 2800.0,
          weight: item.totalWeight || 0,
        },
        rewoundWeight: item.rewoundWeight || item.totalWeight || 0,
        trimWeight: item.trimWeight || 0,
        repulpWeight: item.repulpWeight || 0,
        totalWeight: item.totalWeight || 0,

        // Child items / child reels come from the API row itself
        items: item.items || [],
        childReels: item.childReels || [],

        remarks: item.remarks || "",
      }));

      setData(mapped);
    } catch (err) {
      console.error("Failed to load set-wise list:", err);
      showAlert("Error loading production data", "danger");
    }
  };

  useEffect(() => {
    if (isStatusScreen) {
      fetchScheduleList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedActivityId]);

  const handlePrimeOkClick = async (e, row) => {
    e.stopPropagation();
    try {
      await post("/jumboSchedule/qc/quick-status", {
        itemMapId: row.itemMapId,
        status: "Prime",
      });
      showAlert(`Set ${row.setNo || ""} of ${row.maNumber || row.rollNo} marked as Prime OK`);
      fetchScheduleList();
    } catch (err) {
      console.error(err);
      showAlert("Error updating status", "danger");
    }
  };

  // fetch dynamic data when status changes according to the activity.
  // const activityFilteredData = useMemo(() => {
  //   if (isHoldRollScreen) {
  //     return data.filter((row) => getActivityStatus(row) === "Hold");
  //   }
  //   if (isReworkRollScreen) {
  //     return data.filter((row) => getActivityStatus(row) === "Re-work");
  //   }
  //   return data;
  // }, [data, isHoldRollScreen, isReworkRollScreen]);


  const activityFilteredData = useMemo(() => {
    return data;
  }, [data]);

  const getRollProductInfo = (rollNo) => {
    const recs = data.filter((rec) => rec.rollNo === rollNo);
    const products = [];

    recs.forEach((rec) => {
      (rec.items || []).forEach((item) => {
        const productName =
          item.productName || item.product || item.name || item.customerName || item.itemCode || "-";

        const gsm = item.gsm !== undefined && item.gsm !== null && item.gsm !== "" ? item.gsm : rec.gsm || "-";

        const alreadyExists = products.some(
          (product) => product.name === productName && String(product.gsm) === String(gsm)
        );

        if (!alreadyExists) {
          products.push({ name: productName, gsm });
        }
      });
    });

    return products;
  };

  
  const handleInputChange = (e, type) => {
    const { name, value } = e.target;
    if (type === "prod") {
      setProductionFormData((prev) => ({ ...prev, [name]: value }));
    }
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
    setIsPanelOpen(true);
  };

  const handleAssignMaClick = (e, item) => {
    if (e) e.stopPropagation();

    setSelectedRoll(item.rollNo);
    setMaFormData(initialMaForm);
    setSelectedMaId(null);
    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);

    setDrawerMode("assignMA");
    setShowMaForm(false);
    setIsPanelOpen(true);
  };


  const handleSaveQc = async ({ status, qcNote, items, statusId }) => {
    if (!selectedMaRecordId) return;

    const nextStatus = normalizeStatus(status);
    const qcRow = data.find((row) => row.id === selectedMaRecordId) || {};
    const isStatusScreen =
      isManageRollQcScreen ||
      isHoldRollScreen ||
      isReworkRollScreen;

    if (isStatusScreen) {
      try {
        const payload = {
          itemMapId: qcRow.itemMapId || rollCardData?.itemMapId,
          jumboId: qcRow.jumboId || rollCardData?.jumboId,
          jumboItemId: qcRow.jumboItemId || rollCardData?.jumboItemId,
          statusId,
          qcStatus: nextStatus,
          qcRemarks: qcNote,
        };

        const res = await post("/jumboSchedule/qc/save-decision", payload);

        if (res) {
          showAlert(`Set status updated to ${nextStatus}`);
          fetchScheduleList();
        }
      } catch (err) {
        console.error("Failed to save QC decision:", err);
        showAlert("Failed to save QC decision", "danger");
      }
    }

    setData((prev) =>
      prev.map((row) =>
        row.id === selectedMaRecordId
          ? {
            ...row,
            status: nextStatus,
            qcStatus: nextStatus,
            remarks: qcNote,
            items: (items && items.length ? items : row.items || []).map((item) => ({
              ...item,
              status: nextStatus,
              remarks: qcNote,
            })),
          }
          : row
      )
    );

    setRollCardOpen(false);
    setSelectedMaRecordId(null);
    setRollCardData(null);
  };

  const handleEditMaRow = (e, rec) => {
    if (e) e.stopPropagation();

    setSelectedMaId(rec.id);

    setMaFormData({
      maNumber: rec.maNumber,
      balanceSets: rec.balanceSets || "-",
      gsm: rec.gsm,
      currentSet: rec.currentSet || rec.setNo || "",
      speed: rec.speed || "-",
      theoreticalDraw: rec.theoreticalDraw || "-",
      shift: rec.shift,
    });

    setShowMaForm(true);
  };

  const getChildReelSets = (rec) => {
    if (!Array.isArray(rec?.childReels)) {
      return [];
    }
    return rec.childReels;
  };

  const handleViewChildReels = (e, rec) => {
    if (e) e.stopPropagation();

    if (selectedChildReelMaId === rec.id) {
      setSelectedChildReelMaId(null);
      setSelectedChildReelMa(null);
      return;
    }

    setSelectedChildReelMaId(rec.id);
    setSelectedChildReelMa(rec);
  };

  const getChildReels = (rec) => {
    if (!rec) return [];
    if (Array.isArray(rec.childReels)) {
      return rec.childReels;
    }
    return [];
  };

  const handleViewRollCard = (rec, e) => {
    if (e) e.stopPropagation();

    setSelectedMaRecordId(rec.id);
    setSelectedChildReelMaId(rec.id);

    setRollCardData({
      itemMapId: rec.itemMapId,
      jumboId: rec.jumboId,
      jumboItemId: rec.jumboItemId,
      parentRollNo: rec.rollNo,
      date: rec.date || new Date().toLocaleDateString("en-GB"),
      time: rec.time || "",
      shift: rec.shift,
      gsm: rec.gsm,
      dCom: rec.dCom || "-",
      idOd: rec.idOd || "3/100",
      remarks: rec.remarks,
      maNo: rec.maNumber,
      lotNo: rec.lotNo,
      quality: rec.quality || "GLD",
      rate: rec.rate || rec.deckleWidth,
      set: rec.set,
      rewoundWeight: rec.rewoundWeight,
      trimWeight: rec.trimWeight,
      repulpWeight: rec.repulpWeight,
      totalWeight: rec.totalWeight,
      items: rec.items || [],
      childReels: getChildReelSets(rec),
    });

    setRollCardOpen(true);
  };

  const handleNextRollCard = () => {
    if (!currentRollMaRecords.length) return;

    const currentIndex = currentRollMaRecords.findIndex((rec) => rec.id === selectedMaRecordId);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % currentRollMaRecords.length;
    const nextRecord = currentRollMaRecords[nextIndex];

    handleViewRollCard(nextRecord);
  };

  const handleRollCardItemsChange = (updatedItems) => {
    if (!selectedMaRecordId) return;

    setData((prev) =>
      prev.map((rec) => (rec.id === selectedMaRecordId ? { ...rec, items: updatedItems } : rec))
    );

    setRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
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

    const paddedSequence = String(nextSequence).padStart(3, "0");
    return `${prefix}${paddedSequence}`;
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
      setDrawerMode("barcodeView");
    } else {
      const generatedRollNo =
        productionFormData.rollNo && productionFormData.rollNo.trim() !== ""
          ? productionFormData.rollNo.trim()
          : generateNextRollNo(productionFormData.date);

      const now = new Date();
      const currentTime = now.toTimeString().split(" ")[0].substring(0, 5);

      const newRecord = {
        id: Date.now(),
        time: currentTime,
        status: "Active",
        remarks: "",
        ...productionFormData,
        rollNo: generatedRollNo,
      };

      setData((prev) => [newRecord, ...prev]);
      setSavedRollInfo({ rollNo: generatedRollNo, qty: productionFormData.aWeight });
      setDrawerMode("barcodeView");
    }
  };

  const handleMaSubmit = (e) => {
    e.preventDefault();

    if (selectedMaId) {
      setData((prev) => prev.map((rec) => (rec.id === selectedMaId ? { ...rec, ...maFormData } : rec)));
      setSelectedMaId(null);
    } else {
      const newMaEntry = {
        id: Date.now(),
        rollNo: selectedRoll,
        maType,
        ...maFormData,
      };

      setData((prev) => [...prev, newMaEntry]);
    }

    setMaFormData(initialMaForm);
  };

  const generateJumboBarcodeValue = (item) => {
    return `Roll:${item.rollNo}|Dt:${item.date}|Tm:${item.time}|Sf:${item.shift}|ST:${item.startTime}|ET:${item.endTime}|CWt:${item.cWeight}|AWt:${item.aWeight}|Dk:${item.deckleWidth}`;
  };

  
  const downloadJumboBarcode = (e, rollNo) => {
    e.stopPropagation();

    const svgElement = document.getElementById(`barcode-jumbo-${rollNo}`);
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const URLObject = window.URL || window.webkitURL || window;
    const blobURL = URLObject.createObjectURL(svgBlob);
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;

      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);

      const png = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = png;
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
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              margin: 0;
              padding: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .sticker {
              border: 1px dashed #333;
              padding: 10px 14px;
              width: 260px;
              text-align: center;
            }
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

  const currentRollMaRecords = data.filter((rec) => rec.rollNo === selectedRoll);

  
  const filteredData = activityFilteredData.filter((item) =>
    String(item.rollNo).toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const productionColumns = [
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
      render: (rec) => (
        <div onClick={(e) => e.stopPropagation()} style={{ display: "inline-block" }}>
          <ProductGsmTooltip products={getRollProductInfo(rec.rollNo)} />
        </div>
      ),
    },
    {
      key: "status",
      label: "QC Status",
      render: (rec) => {
        const status = getActivityStatus(rec);
        const isEditing = editingStatus === rec.id;
        const statusStyle = STATUS_HIGHLIGHT[status] || STATUS_HIGHLIGHT.New;

        if (isStatusScreen && isEditing) {
          return (
            <select
              autoFocus
              className={classes.statusSelect}
              value={normalizeStatus(rec.qcStatus || rec.status || "New")}
              onChange={(e) => {
                const nextStatus = normalizeStatus(e.target.value);

                setData((prevRows) =>
                  prevRows.map((item) =>
                    item.id === rec.id ? { ...item, status: nextStatus, qcStatus: nextStatus } : item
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
              <option value="New">New</option>
              <option value="Hold">Hold</option>
              <option value="Prime">Prime</option>
              <option value="NCP">NCP</option>
              <option value="Re-work">Re-work</option>
            </select>
          );
        }

        return (
          <span
            className={classes.statusBadge}
            style={{
              background: statusStyle.bg,
              color: statusStyle.color,
              border: `1px solid ${statusStyle.border || statusStyle.color}`,
            }}
            onClick={() => {
              if (isStatusScreen) {
                setEditingStatus(rec.id);
              }
            }}
          >
            <span className={classes.statusDot} style={{ backgroundColor: statusStyle.dot }} />
            {status}
          </span>
        );
      },
    },
    {
      key: "actions",
      label: "Actions",
      width: "1%",
      nowrap: true,
      render: (item) => {
        return (
          <div className={classes["actions-cell-wrapper"]}>
            {isManageScreen && (
              <button
                className={classes["btn-action"]}
                title="Edit Production Log"
                onClick={(e) => handleEditProductionClick(e, item)}
              >
                <FiEdit size={13} />
                Edit
              </button>
            )}

            {isStatusScreen && (
              <button
                className={classes["btn-action"]}
                title="View MA Details"
                onClick={(e) => handleAssignMaClick(e, item)}
                style={{ padding: "6px 8px", fontSize: "12px", minHeight: "12px", gap: "4px" }}
              >
                <FiFileText />
                View
              </button>
            )}
          </div>
        );
      },
    },

    ...(isManageScreen
      ? [
        {
          key: "barcodeActions",
          label: "Barcode Actions",
          width: "1%",
          nowrap: true,
          render: (item) => {
            const jumboBarcodeString = generateJumboBarcodeValue(item);

            return (
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
                onClick={(e) => e.stopPropagation()}
              >
                <div style={{ display: "none" }}>
                  <Barcode
                    id={`barcode-jumbo-${item.rollNo}`}
                    value={jumboBarcodeString}
                    width={1.2}
                    height={40}
                    fontSize={10}
                  />
                </div>

                <div className={classes["barcode-preview-wrapper"]}>
                  <Barcode value={item.rollNo} width={1} height={25} fontSize={10} displayValue={false} />
                </div>

                <button
                  className={classes["download-btn"]}
                  onClick={(e) => downloadJumboBarcode(e, item.rollNo)}
                  title="Download Jumbo Barcode"
                >
                  <FaDownload />
                </button>

                <button
                  className={classes["print-btn"]}
                  onClick={(e) =>
                    handlePrintBarcodeSticker(e, item.rollNo, item.aWeight, `barcode-jumbo-${item.rollNo}`)
                  }
                  title="Print Barcode Sticker"
                >
                  <FaPrint />
                </button>
              </div>
            );
          },
        },
      ]
      : []),
  ];

  const productionRowClassName = (item) => {
    return selectedRoll === item.rollNo ? classes["row-selected"] : "";
  };
// macolumns
  const maColumns = [
    { key: "maNumber", label: "MA Num", render: (rec) => <span className={classes["ma-tag"]}>{rec.maNumber}</span> },
    { key: "gsm", label: "GSM" },
    { key: "currentSet", label: "Ass Set" },
    { key: "speed", label: "Speed" },
    { key: "theoreticalDraw", label: "Draw" },
    { key: "shift", label: "Shift", render: (rec) => <strong>{rec.shift}</strong> },
    { key: "remarks", label: "Remarks", render: (rec) => rec.remarks || "-" },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (rec) => (
        <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
          <button
            type="button"
            className={classes["btn-mini-edit"]}
            title="View Roll Card"
            onClick={(e) => handleViewRollCard(rec, e)}
          >
            <FiLayers />
          </button>

          <button
            type="button"
            className={classes["btn-mini-edit"]}
            title={selectedChildReelMaId === rec.id ? "Hide Child Reels" : "View Child Reels"}
            onClick={(e) => handleViewChildReels(e, rec)}
          >
            {selectedChildReelMaId === rec.id ? <FiEyeOff /> : <FiRollCard />}
          </button>

          <button
            type="button"
            className={classes["btn-mini-edit"]}
            title="Edit this entry"
            onClick={(e) => handleEditMaRow(e, rec)}
          >
            <FiEdit size={12} />
          </button>
        </div>
      ),
    },
  ];

  const childReelColumns = [
    { key: "childReelNo", label: "Child Reel No" },
    { key: "setNo", label: "Set No" },
    { key: "weight", label: "Weight (kg)" },
    {
      key: "childReelAction",
      label: "Action",
      align: "center",
      width: "1%",
      nowrap: true,
      render: () => (
        <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
          <button
            type="button"
            className={classes["btn-mini-edit"]}
            title="View Roll Card"
            onClick={(e) => {
              e.stopPropagation();
              if (selectedChildReelMa) {
                handleViewRollCard(selectedChildReelMa, e);
              }
            }}
          >
            <FiLayers />
          </button>
        </div>
      ),
    },
  ];

  const maRowClassName = (rec) => (selectedMaId === rec.id ? classes["sub-row-editing"] : "");

  const getScreenTitle = () => {
    if (isManageScreen) return "Manage Roll";
    if (isManageRollQcScreen) return "Manage Roll QC";
    if (isHoldRollScreen) return "Manage Hold Rolls";
    if (isReworkRollScreen) return "Manage Roll Rework";
    return "";
  };

 
  return (
    <div className={classes["jumbo-dashboard"]}>
      {/* MASTER VIEW */}
      <div className={classes["master-panel"]} style={{ display: isPanelOpen ? "none" : "flex" }}>
        <div className={classes["panel-header"]}>
          <div>
            <h2>{getScreenTitle()}</h2>
            <p className={classes["subtitle"]}>Total Records: {filteredData.length}</p>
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

            {isStatusScreen && loading && <FaSpinner className="fa-spin" color="#0284c7" />}

            {isManageScreen && (
              <button className={classes["btn-primary"]} onClick={handleOpenAddForm}>
                <FiPlus />
                Create New Roll
              </button>
            )}
          </div>
        </div>

        <DataTable
          columns={productionColumns}
          data={filteredData}
          rowKey={(item) => item.id || item.rollNo}
          onRowClick={(item, e) => {
            if (isManageScreen) {
              handleEditProductionClick(e, item);
              return;
            }
            if (isStatusScreen) {
              handleAssignMaClick(e, item);
            }
          }}
          rowClassName={productionRowClassName}
          emptyMessage={`No rolls match "${searchTerm}".`}
        />
      </div>

      {/* RIGHT SIDE DETAIL PANEL */}
      <div
        className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`}
        style={{ width: isPanelOpen ? "100%" : "40%" }}
      >
        <div className={`${classes["panel-header"]} ${classes["border-bottom"]}`}>
          <h3>
            {drawerMode === "production" && (selectedRoll ? `Edit Log: ${selectedRoll}` : "Create Roll")}
            {drawerMode === "assignMA" && `MA Details: ${selectedRoll}`}
            {drawerMode === "barcodeView" && `Roll Saved: ${savedRollInfo ? savedRollInfo.rollNo : ""}`}
          </h3>

          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {drawerMode === "assignMA" && (
              <button
                type="button"
                className={classes["btn-toggle-form"]}
                onClick={() => setShowMaForm(!showMaForm)}
              >
                {showMaForm ? <FiEyeOff /> : <FiEye />}
                {showMaForm ? "Hide Form" : "Show Form"}
              </button>
            )}

            <button
              className={classes["btn-close"]}
              onClick={() =>
                drawerMode === "barcodeView" ? handleCloseBarcodeView() : setIsPanelOpen(false)
              }
            >
              <FiX />
            </button>
          </div>
        </div>

        {/* PRODUCTION FORM */}
        {drawerMode === "production" && (
          <form onSubmit={handleProductionSubmit} className={classes["production-form"]}>
            <div className={classes["form-grid"]}>
              <div className={classes["form-group"]}>
                <label>Production Date</label>
                <input
                  type="date"
                  name="date"
                  value={productionFormData.date}
                  onChange={(e) => handleInputChange(e, "prod")}
                  required
                />
              </div>

              <div className={classes["form-group"]}>
                <label>Roll No</label>
                <input
                  type="text"
                  name="rollNo"
                  value={productionFormData.rollNo}
                  onChange={(e) => handleInputChange(e, "prod")}
                  placeholder="Auto-generated if left blank"
                  disabled={!!selectedRoll}
                />
              </div>

              <div className={classes["form-group"]}>
                <label>Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  value={productionFormData.startTime}
                  onChange={(e) => handleInputChange(e, "prod")}
                  required
                />
              </div>

              <div className={classes["form-group"]}>
                <label>End Time</label>
                <input
                  type="time"
                  name="endTime"
                  value={productionFormData.endTime}
                  onChange={(e) => handleInputChange(e, "prod")}
                  required
                />
              </div>

              <div className={classes["form-group"]}>
                <label>C.Weight</label>
                <input
                  type="number"
                  name="cWeight"
                  value={productionFormData.cWeight}
                  onChange={(e) => handleInputChange(e, "prod")}
                  required
                  placeholder="Calculated Weight"
                />
              </div>

              <div className={classes["form-group"]}>
                <label>A.Weight</label>
                <input
                  type="number"
                  name="aWeight"
                  value={productionFormData.aWeight}
                  onChange={(e) => handleInputChange(e, "prod")}
                  required
                  placeholder="Actual Weight"
                />
              </div>

              <div className={classes["form-group"]}>
                <label>Deckle</label>
                <input
                  type="number"
                  name="deckleWidth"
                  value={productionFormData.deckleWidth}
                  onChange={(e) => handleInputChange(e, "prod")}
                  required
                  placeholder="Deckle Width"
                />
              </div>

              <div className={classes["form-group"]}>
                <label>Shift</label>
                <select name="shift" value={productionFormData.shift} onChange={(e) => handleInputChange(e, "prod")}>
                  <option value="A">Shift A</option>
                  <option value="B">Shift B</option>
                  <option value="C">Shift C</option>
                </select>
              </div>
            </div>

            <div className={classes["form-actions"]}>
              <button type="button" className={classes["btn-secondary"]} onClick={() => setIsPanelOpen(false)}>
                Cancel
              </button>
              <button type="submit" className={classes["btn-save"]}>
                {selectedRoll ? "Save Changes" : "Create Record"}
              </button>
            </div>
          </form>
        )}

        {/* MA DETAILS */}
        {drawerMode === "assignMA" && (
          <div className={classes["ma-container"]}>
            <div className={classes["ma-split"]}>
              <div className={`${classes["ma-table-col"]} ${!showMaForm ? classes["expanded"] : ""}`}>
                <h4 className={classes["ma-col-heading"]}>Assigned MA Summary</h4>

                <DataTable
                  columns={maColumns}
                  data={currentRollMaRecords}
                  rowKey={(rec) => rec.id}
                  rowClassName={maRowClassName}
                  emptyMessage="No MA numbers assigned yet."
                  compact
                />

                <div style={{ marginTop: "18px", width: "100%" }}>
                  <h4 className={classes["ma-col-heading"]}>
                    Child Reel Summary{selectedChildReelMa ? `  ${selectedChildReelMa.maNumber}` : ""}
                  </h4>

                  <DataTable
                    columns={childReelColumns}
                    data={selectedChildReelMa ? getChildReels(selectedChildReelMa) : []}
                    rowKey={(cr) => cr.id || cr.childReelNo}
                    emptyMessage={
                      selectedChildReelMa
                        ? "No child reel sets available for this MA."
                        : "Select the child reel icon in MA Summary to view child reels."
                    }
                    compact
                  />
                </div>
              </div>

              {showMaForm && (
                <div className={classes["ma-form-col"]}>
                  <form onSubmit={handleMaSubmit} className={classes["ma-inline-form"]}>
                    <h5 className={classes["form-status-indicator"]}>
                      {selectedMaId ? "Mode: Editing Entry" : "Mode: Adding New Entry"}
                    </h5>

                    <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                      <button
                        type="button"
                        className={classes["btn-add-ma"]}
                        style={{ flex: 1, background: maType === "Prime" ? "#198754" : "#6c757d" }}
                        onClick={() => setMaType("Prime")}
                      >
                        Prime
                      </button>

                      <button
                        type="button"
                        className={classes["btn-add-ma"]}
                        style={{ flex: 1, background: maType === "Mix" ? "#3f709bff" : "#6c757d" }}
                        onClick={() => setMaType("Mix")}
                      >
                        Mix
                      </button>
                    </div>

                    <div className={classes["form-grid"]}>
                      <div className={classes["form-group"]}>
                        <label>{maType === "Prime" ? "MA Prime Number" : "MA Mix Number"}</label>
                        <select
                          name="maNumber"
                          value={maFormData.maNumber}
                          onChange={(e) => setMaFormData({ ...maFormData, maNumber: e.target.value })}
                        >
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
                        <input
                          type="text"
                          name="currentSet"
                          value={maFormData.currentSet}
                          onChange={(e) => setMaFormData({ ...maFormData, currentSet: e.target.value })}
                          required
                        />
                      </div>

                      <div className={classes["form-group"]}>
                        <label>Speed</label>
                        <input type="text" name="speed" value={maFormData.speed} disabled />
                      </div>

                      <div className={classes["form-group"]}>
                        <label>Theoretical Draw</label>
                        <input type="text" name="theoreticalDraw" value={maFormData.theoreticalDraw} disabled />
                      </div>

                      <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                        <label>Shift</label>
                        <select
                          name="shift"
                          value={maFormData.shift}
                          onChange={(e) => setMaFormData({ ...maFormData, shift: e.target.value })}
                        >
                          <option value="A">Shift A</option>
                          <option value="B">Shift B</option>
                          <option value="C">Shift C</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
                      <button type="submit" className={classes["btn-add-ma"]}>
                        {selectedMaId ? "Save MA Updates" : "Add MA Entry"}
                      </button>

                      {selectedMaId && (
                        <button
                          type="button"
                          className={classes["btn-cancel-mini"]}
                          onClick={() => {
                            setSelectedMaId(null);
                            setMaFormData(initialMaForm);
                          }}
                        >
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

        {/* BARCODE VIEW */}
        {drawerMode === "barcodeView" && savedRollInfo && (
          <div className={classes["barcode-view"]}>
            <div className={classes["barcode-success"]}>
              <FiCheckCircle />
              <p>
                Roll <strong>{savedRollInfo.rollNo}</strong> saved successfully.
              </p>
            </div>

            <div className={classes["sticker-preview"]}>
              <div className={classes["sticker-roll-no"]}>{savedRollInfo.rollNo}</div>
              <div className={classes["sticker-qty"]}>Qty: {savedRollInfo.qty || "-"}</div>
              <div className={classes["sticker-barcode"]}>
                <Barcode
                  id={`barcode-print-${savedRollInfo.rollNo}`}
                  value={savedRollInfo.rollNo}
                  width={1.4}
                  height={55}
                  fontSize={12}
                />
              </div>
            </div>

            <div className={classes["form-actions"]}>
              <button type="button" className={classes["btn-secondary"]} onClick={handleCloseBarcodeView}>
                Close
              </button>

              <button
                type="button"
                className={classes["btn-save"]}
                onClick={(e) =>
                  handlePrintBarcodeSticker(
                    e,
                    savedRollInfo.rollNo,
                    savedRollInfo.qty,
                    `barcode-print-${savedRollInfo.rollNo}`
                  )
                }
              >
                <FaPrint />
                Print Barcode
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ROLL CARD */}
      <RollCard
        data={rollCardData}
        open={rollCardOpen}
        onClose={() => {
          setRollCardOpen(false);
          setRollCardData(null);
          setSelectedMaRecordId(null);
        }}
        onItemsChange={handleRollCardItemsChange}
        onNextRollCard={currentRollMaRecords.length > 1 ? handleNextRollCard : null}
        qcMode={isStatusScreen}
        readOnly={!isStatusScreen}
        onSaveQc={handleSaveQc}
      />

      {/* CHILD REEL MODAL */}
      {childReelOpen && selectedChildReelMa && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => {
            setChildReelOpen(false);
            setSelectedChildReelMa(null);
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "10px",
              padding: "20px",
              width: "600px",
              maxWidth: "90%",
              maxHeight: "80vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <h3 style={{ margin: 0 }}>
                Child Reels - {selectedChildReelMa.maNumber} (Roll: {selectedChildReelMa.rollNo})
              </h3>

              <button
                className={classes["btn-close"]}
                onClick={() => {
                  setChildReelOpen(false);
                  setSelectedChildReelMa(null);
                }}
              >
                <FiX />
              </button>
            </div>

            <DataTable
              columns={[
                { key: "childReelNo", label: "Child Reel No" },
                { key: "setNo", label: "Set No" },
                { key: "weight", label: "Weight (kg)" },
              ]}
              data={getChildReels(selectedChildReelMa)}
              rowKey={(cr) => cr.id || cr.childReelNo}
              emptyMessage="No child reels available for this MA."
              compact
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default JbSearch;
