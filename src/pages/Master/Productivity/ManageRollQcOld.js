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
import { generateToken } from "../../../Components/GenerateToken";
import JumboQcDecisionFormModal from "./JumboQcDecisionFormModal";

// ============================================================
// SVG ICONS
// ============================================================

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

const FiEyeOff = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="23" x2="23" y2="23"></line>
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

// ============================================================
// ACTIVITY IDS
// ============================================================

const ACTIVITY = {
  MANAGE_ROLL: "224",
  MANAGE_ROLL_QC: "269",
  MANAGE_HOLD_ROLLS: "270",
  MANAGE_ROLL_REWORK: "272",
};

// ============================================================
// STATUS STYLES
// ============================================================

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

const JbSearch = () => {
  const activityId = useSelector((state) => state.sideBar?.activityId);
  const plantId = useSelector((state) => state.auth?.plantId || 1); // Adjust selector to fit your store
  const dispatch = useDispatch();
  const { get, post, loading } = useFetch(api, { cachePolicy: "no-cache" });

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

  // ============================================================
  // ACTIVITY FLAGS
  // ============================================================
  const isManageScreen = normalizedActivityId === ACTIVITY.MANAGE_ROLL;
  const isManageRollQcScreen = normalizedActivityId === ACTIVITY.MANAGE_ROLL_QC;
  const isHoldRollScreen = normalizedActivityId === ACTIVITY.MANAGE_HOLD_ROLLS;
  const isReworkRollScreen = normalizedActivityId === ACTIVITY.MANAGE_ROLL_REWORK;

  const isStatusScreen = isManageRollQcScreen || isHoldRollScreen || isReworkRollScreen;
  const isqcedit = isHoldRollScreen || isReworkRollScreen;

  // ============================================================
  // MAIN TABLE DATA
  // ============================================================
  const [data, setData] = useState([]);
  const [editingStatus, setEditingStatus] = useState(null);

  const [qcDecisionModal, setQcDecisionModal] = useState({
    open: false,
    jumboId: null,
    statusId: null,
    statusName: "",
    remarks: "",
    avgGsm: "",
    avgCaliper: "",
    brightness: "",
    noOfHole: "",
    qcBulk: "",
  });

  // ============================================================
  // FORM DATA
  // ============================================================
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

  // ============================================================
  // STATE
  // ============================================================
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production");
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [showMaForm, setShowMaForm] = useState(true);
  const [selectedMaId, setSelectedMaId] = useState(null);

  const [productionFormData, setProductionFormData] = useState(initialProductionForm);
  const [searchTerm, setSearchTerm] = useState("");
  const [savedRollInfo, setSavedRollInfo] = useState(null);

  // Roll Card Data
  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardRecords, setRollCardRecords] = useState([]);
  const [rollCardOpen, setRollCardOpen] = useState(false);
  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);

  // Child Reels
  const [selectedChildReelMaId, setSelectedChildReelMaId] = useState(null);
  const [selectedChildReelMa, setSelectedChildReelMa] = useState(null);

  // QC Status dropdown states
  const [qcStatusOptions, setQcStatusOptions] = useState([]);
  const [defectTypeOptions, setDefectTypeOptions] = useState([]);
  const [selectedDefectType, setSelectedDefectType] = useState("");
  const [defectOptionsLoading, setDefectOptionsLoading] = useState(false);

  const loadQcStatusOptions = async () => {
    try {
      const res = await post("/statusMaster/loadOptionsActive", {
        statusType: "JumboRoll",
        statusSubTypeList: ["QC", "HoldQC"],
      });
      if (res) {
        setQcStatusOptions(res);
      }
    } catch (err) {
      console.error("Failed to load QC status options:", err);
    }
  };

  useEffect(() => {
    loadQcStatusOptions();
  }, []);

  const loadDefectTypeOptions = async (selectedStatus) => {
    const selectedStatusName = String(
      selectedStatus?.statusName || selectedStatus?.label || ""
    ).trim();

    if (!selectedStatusName) {
      setDefectTypeOptions([]);
      setSelectedDefectType("");
      return;
    }

    const defectSubType = `${selectedStatusName}_defect`;

    setDefectTypeOptions([]);
    setSelectedDefectType("");
    setDefectOptionsLoading(true);

    try {
      const res = await post("/statusMaster/loadOptionsActive", {
        statusType: "JumboRoll",
        statusSubTypeList: [defectSubType],
      });

      const options = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
      setDefectTypeOptions(options);
    } catch (err) {
      console.error("Failed to load defect types:", err);
      setDefectTypeOptions([]);
      showAlert("Failed to load defect types.", "danger");
    } finally {
      setDefectOptionsLoading(false);
    }
  };

  const jumboHandleQcStatusChange = (jumboId, statusId) => {
    if (!statusId) return;

    const selectedStatus = qcStatusOptions.find(
      (status) => Number(status.value) === Number(statusId)
    );

    if (!selectedStatus) return;

    const selectedStatusName = selectedStatus.statusName || selectedStatus.label || "";

    setDefectTypeOptions([]);
    setSelectedDefectType("");

    setQcDecisionModal({
      open: true,
      jumboId,
      statusId: Number(statusId),
      statusName: selectedStatusName,
      remarks: "",
      avgGsm: "",
      avgCaliper: "",
      brightness: "",
      noOfHole: "",
      qcBulk: "",
    });

    setEditingStatus(null);
    loadDefectTypeOptions(selectedStatus);
  };

  const handleConfirmQcDecision = async () => {
    if (!qcDecisionModal.jumboId || !qcDecisionModal.statusId) return;

    try {
      const selectedStatus = qcStatusOptions.find(
        (status) => Number(status.value) === Number(qcDecisionModal.statusId)
      );

      const selectedDefect = selectedDefectType
        ? defectTypeOptions.find((defect) => String(defect.value) === String(selectedDefectType))
        : null;

      const payload = {
        jumboId: qcDecisionModal.jumboId,
        statusId: qcDecisionModal.statusId,
        qcStatus: selectedStatus?.statusName || selectedStatus?.label || qcDecisionModal.statusName,
        qcRemarks: qcDecisionModal.remarks.trim(),
        defectTypeId: selectedDefectType ? Number(selectedDefectType) : null,
        defectType: selectedDefect?.statusName || selectedDefect?.label || null,
        avgGsm: qcDecisionModal.avgGsm !== "" ? Number(qcDecisionModal.avgGsm) : null,
        avgCaliper: qcDecisionModal.avgCaliper !== "" ? Number(qcDecisionModal.avgCaliper) : null,
        brightness: qcDecisionModal.brightness ? qcDecisionModal.brightness.trim() : null,
        noOfHole: qcDecisionModal.noOfHole !== "" ? parseInt(qcDecisionModal.noOfHole, 10) : null,
        qcBulk:
    qcDecisionModal.qcBulk !== ""
      ? Number(qcDecisionModal.qcBulk)
      : null,
      };

      const res = await post("/jumboSchedule/qc/save-jumbo-decision", payload);

      if (res === false) {
        showAlert("Failed to update QC status.", "danger");
        return;
      }

      showAlert(`QC Status updated to ${qcDecisionModal.statusName}`);
      handleCancelQcDecision();
      fetchJumboRolls();
    } catch (err) {
      console.error("Failed to update QC status:", err);
      showAlert(err?.data?.message || "Failed to update QC status.", "danger");
    }
  };

  const handleCancelQcDecision = () => {
    setQcDecisionModal({
      open: false,
      jumboId: null,
      statusId: null,
      statusName: "",
      remarks: "",
      avgGsm: "",
      avgCaliper: "",
      brightness: "",
      noOfHole: "",
      qcBulk: "",
    });
  
    setDefectTypeOptions([]);
    setSelectedDefectType("");
    setEditingStatus(null);
  };

  const handleQcFieldChange = (field, value) => {
    setQcDecisionModal((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  // ============================================================
  // ACTIVITY CHANGE RESET
  // ============================================================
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
    setSearchTerm("");
  }, [activityId]);

  // ============================================================
  // NORMALIZATION
  // ============================================================
  const normalizeStatus = (status = "") => {
    const value = String(status).trim().toLowerCase();
    if (value === "new") return "New";
    if (value === "hold" || value === "pending_hold_qc") return "Hold";
    if (value === "rework" || value === "re-work" || value === "r-work" || value === "pending_rework_qc") return "Re-work";
    if (value === "prime" || value === "prime ok") return "Prime";
    if (value === "ncp") return "NCP";
    if (value === "mix") return "Mix";
    if (value === "rejected") return "Rejected";
    return status || "-";
  };

  const getActivityStatus = (row) => {
    if (!row) return "-";
    return normalizeStatus(row.qcStatusName || row.statusName || row.qcStatus || row.status || "New");
  };

  // ============================================================
  // FETCH JUMBO DATA
  // ============================================================
  const fetchJumboRolls = async () => {
    try {
      let qcStatusIdList = [];
      let rollStatusIdList = []
      if (normalizedActivityId === ACTIVITY.MANAGE_ROLL_QC) {
        qcStatusIdList = [74]; // Align with corresponding mapping DB values
        rollStatusIdList = [66]
      } else if (normalizedActivityId === ACTIVITY.MANAGE_HOLD_ROLLS) {
        qcStatusIdList = [78];
        rollStatusIdList = []
      } else if (normalizedActivityId === ACTIVITY.MANAGE_ROLL_REWORK) {
        qcStatusIdList = [80];
        rollStatusIdList = []
      }
const payload ={
  _t: Date.now(),
  plantId: plantId,
  qcStatusIdList: qcStatusIdList.length ? qcStatusIdList : undefined,
  rollStatusIdList: rollStatusIdList.length ? rollStatusIdList : undefined,
  random: generateToken(),
}
console.log("payload ====>", payload)
      const res = await post("/jumbo/search", payload);

      let list = [];
      if (Array.isArray(res)) list = res;
      else if (res && Array.isArray(res.data)) list = res.data;
      else if (res && Array.isArray(res.result)) list = res.result;

      // Map backend JumboRoll fields to Frontend format
      const mapped = list.map((item) => ({
        id: item.jumboId,
        jumboId: item.jumboId,
        rollNo: item.jumboNumber || `ROLL-${item.jumboId || ""}`,
        date: item.jumboDate || "",
        time: item.startTime ? item.startTime.split('T')[1] : "",
        shift: item.shift || "A",
        startTime: item.startTime || "",
        endTime: item.endTime || "",
        cWeight: item.calWeight || item.totalWeightMt || 0,
        aWeight: item.actWeightMt || item.availableWeightMt || 0,
        deckleWidth: item.deckleWidth || "-",
        
        statusId: item.qcStatusId || item.rollStatusId || "",
        statusName: item.qcStatusMaster?.statusName || item.statusMaster?.statusName || "New",
        qcStatusName: item.qcStatusMaster?.statusName || "New",
        status: item.qcStatusMaster?.statusName || item.statusMaster?.statusName || "New",
        qcStatus: item.qcStatusMaster?.statusName || "New",
        
        qcRemarks: item.qcRemarks || "",
        brightness: item.brightness || "-",
        avgGsm: item.avgGsm || "-",
        avgCaliper: item.avgCaliper || "-",
        noOfHole: item.noOfHole || 0,
        defectTypeId: item.defectTypeId || null,

        setMappings: (item.items || []).map((m) => ({
          ...m,
          id: m.jumboItemId,
          itemMapId: m.jumboItemId,
          jumboItemId: m.jumboItemId,
          jumboId: item.jumboId,
          maNumber: m.manufacturingAdviceNo || m.batchNo || "-",
          gsm: m.gsm || "-",
          currentSet: m.assignedSet || "-",
          speed: m.speed || "-",
          theoreticalDraw: m.theoreticalDraw || "-",
          shift: m.shift || "-",
          remarks: m.qcRemarks || m.remarks || "-",
        })),
      }));

      setData(mapped);
      return mapped;
    } catch (err) {
      console.error("Failed to load rolls:", err);
      setData([]);
      return [];
    }
  };

  useEffect(() => {
    if (isStatusScreen) {
      fetchJumboRolls();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedActivityId]);

  const activityFilteredData = useMemo(() => {
    if (isHoldRollScreen) return data.filter((row) => getActivityStatus(row) === "Hold");
    if (isReworkRollScreen) return data.filter((row) => getActivityStatus(row) === "Re-work");
    return data;
  }, [data, isHoldRollScreen, isReworkRollScreen]);

  const filteredData = activityFilteredData.filter((item) =>
    String(item.rollNo).toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  // ============================================================
  // INPUT CHANGE & DRAWER ACTIONS
  // ============================================================
  const handleInputChange = (e, type) => {
    const { name, value } = e.target;
    if (type === "prod") setProductionFormData((prev) => ({ ...prev, [name]: value }));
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
    setSelectedMaId(null);
    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);
    setDrawerMode("assignMA");
    setShowMaForm(false);
    setIsPanelOpen(true);
  };

  // ============================================================
  // CHILD REEL SETS & ROLL CARD
  // ============================================================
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
    if (Array.isArray(rec.childReels)) return rec.childReels;
    return [];
  };

  // Dynamic View Roll Card Fetch
  const handleViewManageRollCard = async (item, e) => {
    if (e) e.stopPropagation();

    try {
      const res = await post("/jumbo/qc/get-by-jumbo-item", {
        jumboItemId: item.id || item.jumboItemId,
        jumboId: item.jumboId,
      });

      const list = Array.isArray(res) ? res : [];
      if (list.length === 0) {
        showAlert("No roll card details found for this roll", "warning");
        return;
      }

      const parentJumbo = data.find((r) => r.jumboId === item.jumboId);

      const mappedRecords = list.map((mapItem) => ({
        itemMapId: mapItem.itemMapId,
        jumboId: mapItem.jumboId,
        jumboItemId: mapItem.jumboItemId,
        parentRollNo: item.rollNo || item.jumboNumber || parentJumbo?.rollNo,
        date: mapItem.date || item.date || parentJumbo?.date,
        time: mapItem.time || item.time || parentJumbo?.time,
        shift: mapItem.shift || item.shift || parentJumbo?.shift,
        gsm: mapItem.gsm || item.gsm,
        dCom: mapItem.dcom || mapItem.dCom || "-",
        idOd: mapItem.idOd || "3/100",
        remarks: mapItem.remarks || item.remarks,
        maNo: mapItem.maNo || mapItem.maNumber,
        lotNo: mapItem.lotNo || item.lotNo,
        quality: mapItem.quality || "GLD",
        rate: mapItem.rate || mapItem.deckleWidth || item.deckleWidth || parentJumbo?.deckleWidth,
        fromLength: mapItem.fromLength != null ? Number(mapItem.fromLength).toFixed(2) : "-",
        toLength: mapItem.toLength != null ? Number(mapItem.toLength).toFixed(2) : "-",
        set: mapItem.set || { setNo: mapItem.setNo, lengthSetPoint: 2800.0, weight: mapItem.totalWeight || 0 },
        rewoundWeight: mapItem.rewoundWeight || mapItem.totalWeight || 0,
        trimWeight: mapItem.trimWeight || 0,
        repulpWeight: mapItem.repulpWeight || 0,
        totalWeight: mapItem.totalWeight || 0,
        items: mapItem.items || [],
        childReels: mapItem.childReels || [],
        defects: mapItem.defects || [],
        // Pass QC properties
        brightness: mapItem.brightness || parentJumbo?.brightness || "",
        avgGsm: mapItem.avgGsm || parentJumbo?.avgGsm || "",
        avgCaliper: mapItem.avgCaliper || parentJumbo?.avgCaliper || "",
        noOfHole: mapItem.noOfHole || parentJumbo?.noOfHole || "",
        jumboQcRemarks: mapItem.jumboQcRemarks || parentJumbo?.qcRemarks || "",
        qcRemarks: mapItem.qcRemarks || "",
        qcStatusId: mapItem.qcStatusId,
      }));

      setRollCardRecords(mappedRecords);
      setRollCardData(mappedRecords[0]);
      setSelectedMaRecordId(mappedRecords[0].itemMapId);
      setRollCardOpen(true);
    } catch (err) {
      console.error("Failed to fetch roll card list:", err);
      showAlert("Error loading roll card details", "danger");
    }
  };

  const handleNextRollCard = () => {
    if (!rollCardRecords.length) return;
    const currentIndex = rollCardRecords.findIndex((rec) => rec.itemMapId === selectedMaRecordId);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % rollCardRecords.length;
    const nextRecord = rollCardRecords[nextIndex];

    setSelectedMaRecordId(nextRecord.itemMapId);
    setRollCardData(nextRecord);
  };

  const handlePrevRollCard = () => {
    if (!rollCardRecords.length) return;
    const currentIndex = rollCardRecords.findIndex((rec) => rec.itemMapId === selectedMaRecordId);
    const prevIndex = currentIndex <= 0 ? rollCardRecords.length - 1 : currentIndex - 1;
    const prevRecord = rollCardRecords[prevIndex];

    setSelectedMaRecordId(prevRecord.itemMapId);
    setRollCardData(prevRecord);
  };

  const handleRollCardItemsChange = (updatedItems) => {
    if (!selectedMaRecordId) return;
    setRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
  };

  const handleSaveQc = async ({ qcStatusId, status, qcRemarks }) => {
    if (!selectedMaRecordId) return;
    const nextStatus = normalizeStatus(status);

    if (isStatusScreen) {
      try {
        const payload = {
          itemMapId: rollCardData?.itemMapId,
          jumboId: rollCardData?.jumboId,
          jumboItemId: rollCardData?.jumboItemId,
          qcStatusId,
          qcStatus: nextStatus,
          qcRemarks: qcRemarks,
        };

        const res = await post("/jumboSchedule/qc/save-decision", payload);
        if (res) {
          showAlert(`Set status updated to ${nextStatus}`);
          fetchJumboRolls();
        }
      } catch (err) {
        console.error("Failed to save QC decision:", err);
        showAlert("Failed to save QC decision", "danger");
      }
    }

    setRollCardOpen(false);
    setSelectedMaRecordId(null);
    setRollCardData(null);
  };

  // ============================================================
  // BARCODE UTILITIES
  // ============================================================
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
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 0; padding: 12px; display: flex; align-items: center; justify-content: center; }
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

  // ============================================================
  // TABLE COLUMNS CONFIGURATION
  // ============================================================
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
    
    // Conditionally display saved QC parameters
    ...(isStatusScreen
      ? [
          { key: "avgGsm", label: "A.Gsm", render: (item) => item.avgGsm || "-" },
          { key: "avgCaliper", label: "A.CAli.", render: (item) => item.avgCaliper ?? "-" },
          { key: "brightness", label: "Brightness", render: (item) => item.brightness || "-" },
          { key: "noOfHole", label: "Holes", render: (item) => item.noOfHole ?? "-" },
          { key: "qcRemarks", label: "QC", render: (item) => item.qcRemarks || "-" },
        ]
      : []),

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
              value={rec.statusId || ""}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => jumboHandleQcStatusChange(rec.jumboId, Number(e.target.value))}
            >
              <option value="">Select Status</option>
              {qcStatusOptions.map((statusOption) => (
                <option key={statusOption.value} value={statusOption.value}>
                  {statusOption.label || statusOption.statusName}
                </option>
              ))}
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
              cursor: isStatusScreen ? "pointer" : "default",
            }}
            onClick={(e) => {
              e.stopPropagation();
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
      render: (item) => (
        <div className={classes["actions-cell-wrapper"]}>
          {isManageScreen && (
            <button
              className={classes["btn-action"]}
              title="Edit Production Log"
              onClick={(e) => handleEditProductionClick(e, item)}
            >
              <FiEdit size={13} /> Edit
            </button>
          )}

          {isStatusScreen && (
            <button
              className={classes["btn-action"]}
              title="View MA Details"
              onClick={(e) => handleAssignMaClick(e, item)}
              style={{ padding: "6px 8px", fontSize: "12px", minHeight: "12px", gap: "4px" }}
            >
              <FiFileText /> View
            </button>
          )}
        </div>
      ),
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
                  <button className={classes["print-btn"]} onClick={(e) => handlePrintBarcodeSticker(e, item.rollNo, item.aWeight, `barcode-jumbo-${item.rollNo}`)} title="Print Barcode Sticker">
                    <FaPrint />
                  </button>
                </div>
              );
            },
          },
        ]
      : []),
  ];

  const productionRowClassName = (item) => (selectedRoll === item.rollNo ? classes["row-selected"] : "");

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
          <button type="button" className={classes["btn-mini-edit"]} title="View Roll Card" onClick={(e) => handleViewManageRollCard(rec, e)}>
            <FiLayers />
          </button>
          {/* <button type="button" className={classes["btn-mini-edit"]} title={selectedChildReelMaId === rec.id ? "Hide Child Reels" : "View Child Reels"} onClick={(e) => handleViewChildReels(e, rec)}>
            {selectedChildReelMaId === rec.id ? <FiEyeOff /> : <FiRollCard />}
          </button> */}
        </div>
      ),
    },
  ];

 /*  const childReelColumns = [
    { key: "childReelNo", label: "Child Reel No" },
    { key: "setNo", label: "Set No" },
    { key: "weight", label: "Weight (kg)" },
  ]; */

  const maRowClassName = (rec) => (selectedMaId === rec.id ? classes["sub-row-editing"] : "");

  const getScreenTitle = () => {
    if (isManageScreen) return "Manage Roll";
    if (isManageRollQcScreen) return "Manage Roll QC";
    if (isHoldRollScreen) return "Manage Hold Rolls";
    if (isReworkRollScreen) return "Manage Roll Rework";
    return "";
  };

  const currentJumboRecord = data.find((r) => r.rollNo === selectedRoll);
  const currentRollMaRecords = currentJumboRecord ? currentJumboRecord.setMappings : [];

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
                <FiPlus /> Create New Roll
              </button>
            )}
          </div>
        </div>

        <DataTable
          columns={productionColumns}
          data={filteredData}
          rowKey={(item) => item.jumboId || item.rollNo}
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
          <form onSubmit={(e) => e.preventDefault()} className={classes["production-form"]}>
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
                  disabled={!!selectedRoll}
                />
              </div>
            </div>

            <div className={classes["form-actions"]}>
              <button type="button" className={classes["btn-secondary"]} onClick={() => setIsPanelOpen(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* MA DETAILS & ASSIGNED MA SUMMARY SUB-TABLE */}
        {drawerMode === "assignMA" && (
          <div className={classes["ma-container"]}>
            <div className={classes["ma-split"]}>
              <div className={`${classes["ma-table-col"]} ${classes["expanded"]}`}>
                <h4 className={classes["ma-col-heading"]}>Assigned MA Summary</h4>

                <DataTable
                  columns={maColumns}
                  data={currentRollMaRecords}
                  rowKey={(rec) => rec.id || rec.itemMapId}
                  rowClassName={maRowClassName}
                  emptyMessage="No MA numbers assigned yet."
                  compact
                />

                {/* <div style={{ marginTop: "18px", width: "100%" }}>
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
                </div> */}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* QC DECISION MODAL (JUMBO LEVEL) */}
      {/* {qcDecisionModal.open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10000,
          }}
        >
          <div
            style={{
              width: "660px",
              maxWidth: "calc(100% - 30px)",
              background: "#ffffff",
              borderRadius: "10px",
              boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "16px 20px",
                borderBottom: "1px solid #e9ecef",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: "17px", color: "#212529" }}>Update QC Status</h3>
                <div style={{ marginTop: "5px", fontSize: "12px", color: "#868e96" }}>
                  Jumbo ID: {qcDecisionModal.jumboId}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCancelQcDecision}
                style={{ border: "none", background: "transparent", cursor: "pointer", color: "#868e96", padding: "4px" }}
              >
                <FiX />
              </button>
            </div>

            <div style={{ padding: "20px" }}>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "7px", fontSize: "13px", fontWeight: 600, color: "#495057" }}>
                  Selected QC Status
                </label>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "7px 12px",
                    borderRadius: "16px",
                    background: "#e7f5ff",
                    border: "1px solid #a5d8ff",
                    color: "#1971c2",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  {qcDecisionModal.statusName}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px 16px", marginBottom: "16px" }}>
                <div style={{ gridColumn: "span 2" }}>
                  <label htmlFor="defectType" style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: 600, color: "#495057" }}>
                    Defect Type
                  </label>
                  <select
                    id="defectType"
                    value={selectedDefectType}
                    onChange={(e) => setSelectedDefectType(e.target.value)}
                    disabled={defectOptionsLoading || defectTypeOptions.length === 0}
                    style={{ width: "100%", boxSizing: "border-box", border: "1px solid #ced4da", borderRadius: "6px", padding: "8px 12px", fontSize: "13px", background: "#ffffff", color: "#495057", outline: "none" }}
                  >
                    <option value="">
                      {defectOptionsLoading
                        ? "Loading defect types..."
                        : defectTypeOptions.length === 0
                        ? "No defect types available"
                        : "Select Defect Type"}
                    </option>
                    {defectTypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label || option.statusName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="avgGsm" style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: 600, color: "#495057" }}>
                    Avg GSM
                  </label>
                  <input
                    id="avgGsm"
                    type="number"
                    step="0.01"
                    placeholder="e.g. 120.00"
                    value={qcDecisionModal.avgGsm}
                    onChange={(e) => setQcDecisionModal((prev) => ({ ...prev, avgGsm: e.target.value }))}
                    style={{ width: "100%", boxSizing: "border-box", border: "1px solid #ced4da", borderRadius: "6px", padding: "8px 12px", fontSize: "13px", outline: "none" }}
                  />
                </div>

                <div>
                  <label htmlFor="avgCaliper" style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: 600, color: "#495057" }}>
                    Avg Caliper
                  </label>
                  <input
                    id="avgCaliper"
                    type="number"
                    step="0.001"
                    placeholder="e.g. 0.125"
                    value={qcDecisionModal.avgCaliper}
                    onChange={(e) => setQcDecisionModal((prev) => ({ ...prev, avgCaliper: e.target.value }))}
                    style={{ width: "100%", boxSizing: "border-box", border: "1px solid #ced4da", borderRadius: "6px", padding: "8px 12px", fontSize: "13px", outline: "none" }}
                  />
                </div>

                <div>
                  <label htmlFor="brightness" style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: 600, color: "#495057" }}>
                    Brightness
                  </label>
                  <input
                    id="brightness"
                    type="text"
                    maxLength={500}
                    placeholder="Enter brightness"
                    value={qcDecisionModal.brightness}
                    onChange={(e) => setQcDecisionModal((prev) => ({ ...prev, brightness: e.target.value }))}
                    style={{ width: "100%", boxSizing: "border-box", border: "1px solid #ced4da", borderRadius: "6px", padding: "8px 12px", fontSize: "13px", outline: "none" }}
                  />
                </div>

                <div>
                  <label htmlFor="noOfHole" style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: 600, color: "#495057" }}>
                    No. of Holes
                  </label>
                  <input
                    id="noOfHole"
                    type="number"
                    min="0"
                    placeholder="e.g. 0"
                    value={qcDecisionModal.noOfHole}
                    onChange={(e) => setQcDecisionModal((prev) => ({ ...prev, noOfHole: e.target.value }))}
                    style={{ width: "100%", boxSizing: "border-box", border: "1px solid #ced4da", borderRadius: "6px", padding: "8px 12px", fontSize: "13px", outline: "none" }}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="qcRemarks" style={{ display: "block", marginBottom: "7px", fontSize: "13px", fontWeight: 600, color: "#495057" }}>
                  QC Remarks
                </label>
                <textarea
                  id="qcRemarks"
                  value={qcDecisionModal.remarks}
                  onChange={(e) => setQcDecisionModal((prev) => ({ ...prev, remarks: e.target.value }))}
                  placeholder="Enter QC remarks..."
                  rows={3}
                  maxLength={500}
                  style={{ width: "100%", boxSizing: "border-box", resize: "vertical", border: "1px solid #ced4da", borderRadius: "6px", padding: "10px 12px", fontSize: "13px", outline: "none" }}
                />
                <div style={{ marginTop: "4px", textAlign: "right", fontSize: "11px", color: "#868e96" }}>
                  {qcDecisionModal.remarks.length}/500
                </div>
              </div>
            </div>

            <div style={{ padding: "14px 20px", borderTop: "1px solid #e9ecef", display: "flex", justifyContent: "flex-end", gap: "8px" }}>
              <button
                type="button"
                onClick={handleCancelQcDecision}
                style={{ padding: "8px 16px", border: "1px solid #ced4da", borderRadius: "6px", background: "#ffffff", color: "#495057", cursor: "pointer", fontSize: "13px", fontWeight: 600 }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmQcDecision}
                style={{ padding: "8px 16px", border: "none", borderRadius: "6px", background: "#1971c2", color: "#ffffff", cursor: "pointer", fontSize: "13px", fontWeight: 600 }}
              >
                Confirm & Save
              </button>
            </div>
          </div>
        </div>
      )}
 */}

 {/* QC DECISION MODAL */}
 <JumboQcDecisionFormModal
  open={qcDecisionModal.open}
  qcDecisionModal={qcDecisionModal}
  onFieldChange={handleQcFieldChange}
  selectedDefectType={selectedDefectType}
  setSelectedDefectType={setSelectedDefectType}
  defectTypeOptions={defectTypeOptions}
  defectOptionsLoading={defectOptionsLoading}
  onCancel={handleCancelQcDecision}
  onConfirm={handleConfirmQcDecision}
/>
      {/* DYNAMIC ROLL CARD MODAL */}
      <RollCard
        data={rollCardData}
        open={rollCardOpen}
        onClose={() => {
          setRollCardOpen(false);
          setRollCardData(null);
          setRollCardRecords([]);
          setSelectedMaRecordId(null);
        }}
        onItemsChange={handleRollCardItemsChange}
        onPrevRollCard={rollCardRecords.length > 1 ? handlePrevRollCard : null}
        onNextRollCard={rollCardRecords.length > 1 ? handleNextRollCard : null}
        qcMode={isStatusScreen}
        readOnly={!isqcedit}
        onSaveQc={handleSaveQc}
      />
    </div>
  );
};

export default JbSearch;