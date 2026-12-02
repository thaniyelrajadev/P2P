import React, { useState, useEffect, useRef } from "react";
import classes from "./jumbo.module.css";
import { useSelector, useDispatch } from "react-redux";
import useFetch from "use-http";
import Barcode from "react-barcode";
import { FaPrint, FaSpinner, FaListUl, FaTimesCircle, FaDownload } from "react-icons/fa";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import BatchTransferModal from "./BatchTransferModal";
import RollCard from "./RollCard";
import DataTable from "./DataTable";

// ---------------- SVG Icons ----------------
const FiPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const FiFileText = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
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
const FiRollCard = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="3" width="16" height="18" rx="2"></rect>
    <line x1="8" y1="8" x2="16" y2="8"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
    <line x1="8" y1="16" x2="12" y2="16"></line>
  </svg>
);
const FiChevronRight = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const JumboSearch = () => {
  const dispatch = useDispatch();
  const activityId = useSelector((state) => state.sideBar?.activityId);
  const { get, post, put, loading } = useFetch(api);

  // ---------------- Production Roll List (dynamic) ----------------
  const [data, setData] = useState([]);
  const [batchOptions, setBatchOptions] = useState([]);
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // ---------------- Assigned MA (dynamic) ----------------
  const [assignedMaRecords, setAssignedMaRecords] = useState([]);
  const [maBatchOptions, setMaBatchOptions] = useState([]);
  const [maNumberOptions, setMaNumberOptions] = useState([]);

  // ---------------- Roll Card Records List ----------------
  const [rollCardRecords, setRollCardRecords] = useState([]);

  const initialProductionForm = {
    jumboId: null,
    version: 0,
    rollNo: "",
    date: getTodayDateString(),
    shift: "A",
    startTime: "",
    endTime: "",
    cWeight: "",
    aWeight: "",
    deckleWidth: "",
    remarks: "",
    batchNos: [],
  };
  const initialMaForm = {
    maType: "Prime",
    batchNo: "",
    maNumber: "",
    balanceSets: "",
    gsm: "",
    currentSet: "",
    speed: "",
    theoreticalDraw: "",
    shift: "A",
  };
  const labelStyle = { display: "block", minHeight: "34px", lineHeight: "17px" };

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production");
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [showMaForm, setShowMaForm] = useState(true);
  const [selectedMaId, setSelectedMaId] = useState(null);
  const [productionFormData, setProductionFormData] = useState(initialProductionForm);
  const [maFormData, setMaFormData] = useState(initialMaForm);
  const [maType, setMaType] = useState("Prime");

  const [rejectType, setRejectType] = useState("");
  const [rejectRemarks, setRejectRemarks] = useState("");

  const isPopulatingEditForm = useRef(false);

  const [isEditingMa, setIsEditingMa] = useState(false);
  const [savedRollInfo, setSavedRollInfo] = useState(null);

  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);
  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);
  const [selectedChildReelMaId, setSelectedChildReelMaId] = useState(null);
  const [selectedChildReelMa, setSelectedChildReelMa] = useState(null);
  const [childReelOpen, setChildReelOpen] = useState(false);

  const selectedUnit = useSelector((state) => state.unitProps.selectedUnit);

  // const plantId =  selectedUnit?.unitId;
  const plantId = "1";

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  const fetchJumboRolls = async () => {
    try {
      const res = await post("/jumbo/search", { _t: Date.now(), "plantId": plantId });
      let list = [];
      if (Array.isArray(res)) list = res;
      else if (res && Array.isArray(res.data)) list = res.data;
      else if (res && Array.isArray(res.result)) list = res.result;
      setData(list);
      return list;
    } catch (err) {
      console.error("Failed to load rolls:", err);
      setData([]);
      return [];
    }
  };

  const fetchBatchOptions = async () => {
    try {
      const res = await post("/jumbo/loadOption", {
        shedItemStatusIdList: [59, 60], plantId: plantId
      });
      console.log("result ====>",)

      const options = Array.isArray(res) ? res : res?.data || [];

      setBatchOptions(options);

      return options;
    } catch (err) {
      console.error("Failed to load batch options:", err);
      setBatchOptions([]);
      return [];
    }
  };

  const normalizeOption = (item, type = "batch") => {
    if (item === null || item === undefined) return null;

    if (typeof item === "string" || typeof item === "number") {
      const value = String(item);
      return { label: value, value };
    }

    const value =
      type === "batch"
        ? item.value ?? item.batchNo ?? item.batchNumber ?? item.batch ?? item.code ?? item.id
        : item.value ?? item.maNumber ?? item.manufacturingAdviceNo ?? item.manufacturingAdviceNumber ?? item.maNo ?? item.code ?? item.id;

    const label =
      type === "batch"
        ? item.label ?? item.batchNo ?? item.batchNumber ?? item.batch ?? item.name ?? item.code ?? value
        : item.label ?? item.maNumber ?? item.manufacturingAdviceNo ?? item.manufacturingAdviceNumber ?? item.maNo ?? item.name ?? item.code ?? value;

    if (value === null || value === undefined || value === "") return null;

    return { label: String(label), value: String(value) };
  };

  const extractApiArray = (res) => {
    if (Array.isArray(res)) return res;
    if (Array.isArray(res?.data)) return res.data;
    if (Array.isArray(res?.result)) return res.result;
    if (Array.isArray(res?.results)) return res.results;
    if (Array.isArray(res?.items)) return res.items;
    if (Array.isArray(res?.data?.data)) return res.data.data;
    if (Array.isArray(res?.data?.result)) return res.data.result;
    if (Array.isArray(res?.data?.items)) return res.data.items;
    return [];
  };

  const fetchMaBatchOptions = async (preserveBatchNo = "") => {
    try {
      const res = await post("/jumbo/loadOption", {
        shedItemStatusIdList: [59, 60], plantId: plantId
      });
      const rawOptions = extractApiArray(res);
      let options = rawOptions.map((item) => normalizeOption(item, "batch")).filter(Boolean);

      const batchToPreserve = String(preserveBatchNo || "").trim();
      if (batchToPreserve && !options.some((opt) => String(opt.value) === batchToPreserve)) {
        options = [{ label: batchToPreserve, value: batchToPreserve }, ...options];
      }

      setMaBatchOptions(options);
      return options;
    } catch (err) {
      console.error("Failed to load MA batch options:", err);
      if (preserveBatchNo) {
        const preservedOption = { label: String(preserveBatchNo), value: String(preserveBatchNo) };
        setMaBatchOptions((prev) => {
          const exists = prev.some((o) => String(o.value) === String(preserveBatchNo));
          return exists ? prev : [preservedOption, ...prev];
        });
        return [preservedOption];
      }
      setMaBatchOptions([]);
      return [];
    }
  };

  const fetchMaNumbersByBatch = async (batchNo) => {
    if (!batchNo) {
      setMaNumberOptions([]);
      return [];
    }
    try {
      const res = await post("/jumbo/loadOption/ma-numbers", {
        shedItemStatusIdList: [59, 60],
        batchNo, "plantId": plantId
      });
      const rawOptions = extractApiArray(res);
      const options = rawOptions.map((item) => normalizeOption(item, "ma")).filter(Boolean);
      setMaNumberOptions(options);
      return options;
    } catch (err) {
      console.error("Failed to load MA numbers for batch:", err);
      setMaNumberOptions([]);
      return [];
    }
  };

  const fetchMixMaOptions = async () => {
    try {
      const res = await post("/jumboMixMa/loadOption", {
        mixStatusIdList: [62, 63], "plantId": plantId
      });

      const rawOptions = extractApiArray(res);
      const options = rawOptions.map((item) => normalizeOption(item, "ma")).filter(Boolean);
      setMaNumberOptions(options);
      return options;
    } catch (err) {
      console.error("Failed to load Mix MA options:", err);
      setMaNumberOptions([]);
      return [];
    }
  };

  const fetchMaDetails = async (maNo, batchNo, type) => {
    if (!maNo) {
      setMaFormData((prev) => ({ ...prev, gsm: "", balanceSets: "", currentSet: "" }));
      return;
    }
    try {
      const endpoint = type === "Prime" ? "/jumboSchedule/ma-details" : "/jumboMixMa/details";
      const payload =
        type === "Prime"
          ? { shedItemStatusIdList: [59, 60], batchNo: batchNo || "", manufacturingAdviceNo: maNo, "plantId": plantId }
          : { manufacturingAdviceNo: maNo, mixStatusIdList: [62, 63], "plantId": plantId };

      const res = await post(endpoint, payload);
      if (res) {
        const gsmVal = res.gsm || "N/A";
        const resolvedBalSets = res.balSets != null ? res.balSets : (res.totalSets ?? 0);
        const balSetsVal = String(resolvedBalSets);
        setMaFormData((prev) => ({
          ...prev,
          gsm: gsmVal,
          balanceSets: balSetsVal,
          currentSet: balSetsVal,
        }));
      }
    } catch (err) {
      console.error("Failed to load MA details:", err);
      setMaFormData((prev) => ({ ...prev, gsm: "N/A", balanceSets: "0", currentSet: "0" }));
    }
  };

  useEffect(() => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setShowMaForm(true);
    setSelectedMaId(null);
    setRollCardOpen(false);
    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);
    setRollCardRecords([]);
    fetchJumboRolls();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activityId]);

  useEffect(() => {
    fetchBatchOptions();
  }, []);

  useEffect(() => {
    if (drawerMode !== "assignMA" || maType !== "Prime" || isPopulatingEditForm.current) {
      return;
    }
    if (!maFormData.batchNo) {
      setMaNumberOptions([]);
      return;
    }
    fetchMaNumbersByBatch(maFormData.batchNo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maFormData.batchNo, maType, drawerMode]);

  useEffect(() => {
    if (drawerMode === "assignMA" && maFormData.maNumber) {
      if (isPopulatingEditForm.current) return;
      fetchMaDetails(maFormData.maNumber, maType === "Prime" ? maFormData.batchNo : "", maType);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maFormData.maNumber]);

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
    const rollNumber = item.jumboNumber || item.rollNo;
    setSelectedRoll(rollNumber);
    setSavedRollInfo(null);

    const statusNum = Number(item.rollStatusId ?? item.statusMaster?.statusId ?? 0);
    const isRejected = statusNum === 15 || item.status === "Rejected";

    if (isRejected) {
      const [rt, rr] = (item.defectReason || "").split(":");
      setRejectType((rt && rt.trim()) || item.rejectType || "GSM Variation");
      setRejectRemarks((rr && rr.trim()) || item.remarks || "");
      setDrawerMode("rejectMode");
    } else {
      let batches = [];
      if (Array.isArray(item.batchNos)) batches = item.batchNos;
      else if (item.batchNo) batches = item.batchNo.split(",").map((b) => b.trim()).filter(Boolean);

      setBatchOptions((prev) => Array.from(new Set([...prev, ...batches])));

      setProductionFormData({
        jumboId: item.jumboId ?? null,
        version: item.version ?? 0,
        rollNo: rollNumber,
        date: item.jumboDate ? String(item.jumboDate).substring(0, 10) : item.date || getTodayDateString(),
        shift: item.shift || "A",
        startTime: item.startTime || "",
        endTime: item.endTime || "",
        cWeight: item.totalWeightMt ?? item.cWeight ?? "",
        aWeight: item.actWeightMt ?? item.aWeight ?? "",
        deckleWidth: item.deckleWidth || "",
        remarks: item.remarks || "",
        batchNos: batches,
      });
      setDrawerMode("production");
    }
    setIsPanelOpen(true);
  };

  const mapMaItemsFromRoll = (rollNumber, roll, items) =>
    (items || []).map((it) => ({
      id: it.jumboItemId,
      rollNo: rollNumber,
      maNumber: it.manufacturingAdviceNo,
      maType: it.maType || "Prime",
      batchNo: it.batchNo || "",
      gsm: it.gsm || "",
      currentSet: it.assignedSet != null ? String(it.assignedSet) : "",
      speed: it.speed || "",
      theoreticalDraw: it.theoreticalDraw || "",
      shift: roll?.shift || "A",
      parentRollNo: rollNumber,
      rollItemStatusId: it.rollItemStatusId,
      lotNo: it.lotNo || "",
      quality: it.quality || "",
      dCom: it.dCom || "",
      idOd: it.idOd || "",
      rate: it.rate || 0,
      set: it.set || {
        setNo: it.assignedSet,
        lengthSetPoint: it.lengthSetPoint || 0,
        weight: it.weight || 0,
        oDia: it.oDia || "",
        length: it.length || "",
      },
      rewoundWeight: it.rewoundWeight || 0,
      trimWeight: it.trimWeight || 0,
      repulpWeight: it.repulpWeight || 0,
      totalWeight: it.totalWeight || 0,
      remarks: it.remarks || "",
      items: it.rollCardItems || [],
      childReels: it.childReels || [],
    }));

  const handleAssignMaClick = (e, item) => {
    if (e) e.stopPropagation();
    const rollNumber = item.jumboNumber || item.rollNo;
    const statusNum = Number(item.rollStatusId ?? item.statusMaster?.statusId ?? 0);
    if (statusNum === 15 || item.status === "Rejected") return;

    setSelectedRoll(rollNumber);
    setAssignedMaRecords(
      Array.isArray(item.items) && item.items.length > 0 ? mapMaItemsFromRoll(rollNumber, item, item.items) : []
    );

    setMaType("Prime");
    setMaFormData(initialMaForm);
    setIsEditingMa(false);
    setSelectedMaId(null);
    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);
    setDrawerMode("assignMA");
    setShowMaForm(true);
    setIsPanelOpen(true);
    fetchMaBatchOptions();
  };

  const handleRejectClick = (e, item) => {
    if (e) e.stopPropagation();
    const rollNumber = item.jumboNumber || item.rollNo;
    setSelectedRoll(rollNumber);
    const [rt, rr] = (item.defectReason || "").split(":");
    setRejectType((rt && rt.trim()) || item.rejectType || "GSM Variation");
    setRejectRemarks((rr && rr.trim()) || item.remarks || "");
    setDrawerMode("rejectMode");
    setIsPanelOpen(true);
  };

  const handleRollCardItemsChange = (updatedItems) => {
    if (!selectedMaRecordId) return;
    setAssignedMaRecords((prev) =>
      prev.map((rec) => (rec.id === selectedMaRecordId ? { ...rec, items: updatedItems } : rec))
    );
    setRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
  };

  const handleSaveQc = ({ status, qcNote, items }) => {
    if (!selectedMaRecordId) return;

    setAssignedMaRecords((prev) =>
      prev.map((rec) =>
        rec.id === selectedMaRecordId
          ? {
            ...rec,
            status,
            remarks: qcNote,
            items: (items || []).map((item) => ({
              ...item,
              status,
              remarks: qcNote,
            })),
          }
          : rec
      )
    );

    setRollCardOpen(false);
    setSelectedMaRecordId(null);
    setRollCardData(null);
  };

  const handleRejectSubmit = async (e) => {
    e.preventDefault();
    const targetItem = data.find((row) => (row.jumboNumber || row.rollNo) === selectedRoll);
    try {
      if (targetItem && targetItem.jumboId) {
        await post("/jumbo/update-status", {
          jumboId: targetItem.jumboId,
          rollStatusId: 15,
          defectReason: `${rejectType}: ${rejectRemarks}`,
        });
        await fetchJumboRolls();
      } else {
        setData((prev) =>
          prev.map((row) =>
            (row.jumboNumber || row.rollNo) === selectedRoll
              ? { ...row, status: "Rejected", rejectType, remarks: rejectRemarks }
              : row
          )
        );
      }
      showAlert("Roll marked as rejected", "warning");
    } catch (err) {
      console.error("Failed to reject roll:", err);
      showAlert("Failed to reject roll", "danger");
    }
    setIsPanelOpen(false);
    setSelectedRoll(null);
  };

  const handlePrimeOkClick = async (e, item) => {
    if (e) e.stopPropagation();
    try {
      if (item.jumboId) {
        await post("/jumbo/update-status", { jumboId: item.jumboId, rollStatusId: 16, defectReason: "" });
        await fetchJumboRolls();
      } else {
        setData((prev) =>
          prev.map((row) =>
            (row.jumboNumber || row.rollNo) === (item.jumboNumber || item.rollNo)
              ? { ...row, status: "Prime OK", rejectType: "", remarks: "" }
              : row
          )
        );
      }
      showAlert("Status set to Prime OK");
    } catch (err) {
      console.error("Failed to update status:", err);
      showAlert("Failed to update status", "danger");
    }
  };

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

      const mappedRecords = list.map((mapItem) => ({
        itemMapId: mapItem.itemMapId,
        jumboId: mapItem.jumboId,
        jumboItemId: mapItem.jumboItemId,
        parentRollNo: item.rollNo || item.jumboNumber,
        date: mapItem.date || item.date,
        time: mapItem.time || item.time,
        shift: mapItem.shift || item.shift,
        gsm: mapItem.gsm || item.gsm,
        dCom: mapItem.dCom || "-",
        idOd: mapItem.idOd || "3/100",
        remarks: mapItem.remarks || item.remarks,
        maNo: mapItem.maNo || mapItem.maNumber,
        lotNo: mapItem.lotNo || item.lotNo,
        quality: mapItem.quality || "GLD",
        rate: mapItem.rate || mapItem.deckleWidth || item.deckleWidth,
        set: mapItem.set || { setNo: mapItem.setNo, lengthSetPoint: 2800.0, weight: mapItem.totalWeight || 0 },
        rewoundWeight: mapItem.rewoundWeight || mapItem.totalWeight || 0,
        trimWeight: mapItem.trimWeight || 0,
        repulpWeight: mapItem.repulpWeight || 0,
        totalWeight: mapItem.totalWeight || 0,
        items: mapItem.items || [],
        childReels: mapItem.childReels || [],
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

  const handleEditMaRow = async (e, rec) => {
    if (e) e.stopPropagation();

    isPopulatingEditForm.current = true;
    setIsEditingMa(true);
    setSelectedMaId(rec.id);

    const targetType = rec.maType || "Prime";
    setMaType(targetType);

    const existingBatchNo = String(rec.batchNo ?? "").trim();
    const existingMaNumber = String(rec.maNumber ?? "").trim();

    if (targetType === "Prime" && existingBatchNo) {
      setMaBatchOptions([{ label: existingBatchNo, value: existingBatchNo }]);
    }
    if (existingMaNumber) {
      setMaNumberOptions([{ label: existingMaNumber, value: existingMaNumber }]);
    }

    setMaFormData({
      maType: targetType,
      batchNo: existingBatchNo,
      maNumber: existingMaNumber,
      balanceSets: rec.balanceSets ?? "",
      gsm: rec.gsm ?? "",
      currentSet: rec.currentSet ?? "",
      speed: rec.speed ?? "",
      theoreticalDraw: rec.theoreticalDraw ?? "",
      shift: rec.shift || "A",
    });

    setShowMaForm(true);

    try {
      if (targetType === "Prime") {
        if (existingBatchNo) {
          const maNumbers = await fetchMaNumbersByBatch(existingBatchNo);
          const finalMaOptions = [...maNumbers];
          if (existingMaNumber && !finalMaOptions.some((opt) => String(opt.value) === existingMaNumber)) {
            finalMaOptions.unshift({ label: existingMaNumber, value: existingMaNumber });
          }
          setMaNumberOptions(finalMaOptions);
        }
      } else {
        const mixOptions = await fetchMixMaOptions();
        const finalMixOptions = [...mixOptions];
        if (existingMaNumber && !finalMixOptions.some((opt) => String(opt.value) === existingMaNumber)) {
          finalMixOptions.unshift({ label: existingMaNumber, value: existingMaNumber });
        }
        setMaNumberOptions(finalMixOptions);
      }
    } catch (err) {
      console.error("Failed to populate MA edit form:", err);
    } finally {
      setTimeout(() => {
        isPopulatingEditForm.current = false;
      }, 200);
    }
  };

  const getChildReels = (rec) => {
    if (!rec || !Array.isArray(rec.childReels)) return [];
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

  const handleViewRollCard = (rec, e) => {
    if (e) e.stopPropagation();
    setSelectedMaRecordId(rec.id);
    setSelectedChildReelMaId(rec.id);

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
      childReels: getChildReels(rec),
    });

    setRollCardOpen(true);
  };

  const handleNextRollCard = () => {
    if (!rollCardRecords.length) return;

    const currentIndex = rollCardRecords.findIndex((rec) => rec.itemMapId === selectedMaRecordId);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % rollCardRecords.length;
    const nextRecord = rollCardRecords[nextIndex];

    setSelectedMaRecordId(nextRecord.itemMapId);
    setRollCardData(nextRecord);
  };

  const handleProductionSubmit = async (e) => {
    e.preventDefault();

    if (!productionFormData.batchNos || productionFormData.batchNos.length === 0) {
      showAlert("Please select at least one Batch Number", "danger");
      return;
    }

    const payload = {
      jumboId: productionFormData.jumboId,
      version: productionFormData.version ?? 0,
      rollNo: productionFormData.rollNo,
      date: productionFormData.date,
      shift: productionFormData.shift,
      startTime: productionFormData.startTime,
      endTime: productionFormData.endTime,
      cWeight: productionFormData.cWeight ? Number(productionFormData.cWeight) : null,
      aWeight: productionFormData.aWeight ? Number(productionFormData.aWeight) : null,
      deckleWidth: productionFormData.deckleWidth ? Number(productionFormData.deckleWidth) : null,
      remarks: productionFormData.remarks,
      batchNos: productionFormData.batchNos,
      batchNo: productionFormData.batchNos.join(","),
    };

    try {
      const isEditing = !!selectedRoll;
      const res = isEditing ? await put("/jumbo/update-roll", payload) : await post("/jumbo/create-roll", payload);

      if (res && (res.jumboNumber || res.rollNo || res.jumboId)) {
        const generatedNumber = res.jumboNumber || res.rollNo || `JUMBO-${res.jumboId}`;
        showAlert(`Jumbo Roll ${generatedNumber} ${isEditing ? "updated" : "created"} successfully!`);
        setSavedRollInfo({ rollNo: generatedNumber, qty: productionFormData.aWeight });
        setDrawerMode("barcodeView");
        await fetchJumboRolls();
        await fetchBatchOptions();
      } else {
        showAlert(`Failed to ${isEditing ? "update" : "create"} Jumbo Roll`, "danger");
      }
    } catch (err) {
      console.error("Failed to save roll:", err);
      showAlert("An error occurred while saving the roll", "danger");
    }
  };

  const handleMaSubmit = async (e) => {
    e.preventDefault();
    const isEditing = Boolean(selectedMaId);
    const endpoint = isEditing ? "/jumbo/edit-assigned-ma" : "/jumbo/assign-ma";

    const payload = {
      ...(isEditing && { jumboItemId: selectedMaId }),
      activityId: Number(activityId),
      rollNo: selectedRoll,
      batchNo: maType === "Prime" ? maFormData.batchNo : null,
      maNumber: maFormData.maNumber,
      maType,
      assignedSet: maFormData.currentSet ? Number(maFormData.currentSet) : 0,
      speed: maFormData.speed,
      theoreticalDraw: maFormData.theoreticalDraw,
      shift: maFormData.shift,
    };

    try {
      const isSuccess = await post(endpoint, payload);

      if (isSuccess) {
        showAlert(isEditing ? "MA assignment updated successfully" : "MA assigned successfully");

        const freshRolls = await fetchJumboRolls();
        const updatedRoll = freshRolls.find((r) => (r.jumboNumber || r.rollNo) === selectedRoll);

        if (updatedRoll && Array.isArray(updatedRoll.items)) {
          setAssignedMaRecords(mapMaItemsFromRoll(selectedRoll, updatedRoll, updatedRoll.items));
        }

        if (maType === "Prime") {
          fetchMaBatchOptions();
          if (maFormData.batchNo) fetchMaNumbersByBatch(maFormData.batchNo);
        } else {
          fetchMixMaOptions();
        }

        setSelectedMaId(null);
        setMaFormData(initialMaForm);
      } else {
        showAlert(`Failed to ${isEditing ? "update" : "assign"} MA number`, "danger");
      }
    } catch (err) {
      console.error("Failed to save MA assignment:", err);
      showAlert("An error occurred while saving the MA assignment", "danger");
    }
  };

  const generateJumboBarcodeValue = (item) => {
    const rollNumber = item.jumboNumber || item.rollNo;
    const date = item.jumboDate ? String(item.jumboDate).substring(0, 10) : item.date;
    return `Roll:${rollNumber}|Dt:${date}|Sf:${item.shift}|ST:${item.startTime}|ET:${item.endTime}|CWt:${item.totalWeightMt ?? item.cWeight}|AWt:${item.actWeightMt ?? item.aWeight}|Dk:${item.deckleWidth}`;
  };

  const downloadJumboBarcode = (e, rollNo) => {
    e.stopPropagation();
    const svgElement = document.getElementById(`barcode-jumbo-${rollNo}`);
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);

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
            window.onload = function () {
              window.focus();
              window.print();
            };
            window.onafterprint = function () {
              window.close();
            };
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

  const currentRollMaRecords = assignedMaRecords.filter((rec) => rec.rollNo === selectedRoll);

  const filteredData = data.filter((item) =>
    (item.jumboNumber || item.rollNo || "").toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const productionColumns = [
    { key: "rollNo", label: "Roll No", render: (item) => <span className={classes["roll-badge"]}>{item.jumboNumber || item.rollNo}</span> },
    { key: "date", label: "Date", render: (item) => (item.jumboDate ? String(item.jumboDate).substring(0, 10) : item.date || "-") },
    { key: "batchNo", label: "Batches", render: (item) => item.batchNo || "-" },
    { key: "shift", label: "Shift", render: (item) => <strong>{item.shift || "A"}</strong> },
    { key: "startTime", label: "Start Time", render: (item) => item.startTime || "-" },
    { key: "endTime", label: "End Time", render: (item) => item.endTime || "-" },
    { key: "cWeight", label: "C.Weight", render: (item) => item.totalWeightMt ?? item.cWeight ?? "-" },
    { key: "aWeight", label: "A.Weight", render: (item) => item.actWeightMt ?? item.aWeight ?? "-" },
    { key: "deckleWidth", label: "Deckle Width", render: (item) => item.deckleWidth || "-" },
    {
      key: "status",
      label: "Status",
      render: (item) => {
        const statusNum = Number(item.rollStatusId ?? item.statusMaster?.statusId ?? 0);
        const isRejected = statusNum === 15 || item.status === "Rejected";
        return (
          <span className={`${classes["status-tag"]} ${isRejected ? classes["status-rejected"] : classes["status-active"]}`}>
            {item?.statusMaster?.statusName ||
              (isRejected ? "Rejected / In QC" : statusNum === 23 ? "REWORK" : statusNum === 14 ? "Assigned" : item.status || "Created")}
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
        const statusNum = Number(item.rollStatusId ?? item.statusMaster?.statusId ?? 0);
        const isRejected = statusNum === 15 || item.status === "Rejected";
        return (
          <div className={classes["actions-cell-wrapper"]}>
            {Number(activityId) === 224 && (
              <button
                className={classes["btn-action"]}
                title="Edit Production Log"
                onClick={(e) => handleEditProductionClick(e, item)}
              >
                <FiEdit size={13} /> Edit
              </button>
            )}

            {Number(activityId) === 227 && (
              <button
                className={classes["btn-action"]}
                title="Assign MA Number"
                disabled={isRejected}
                onClick={(e) => handleAssignMaClick(e, item)}
              >
                <FiFileText /> Map
              </button>
            )}

            {Number(activityId) === 228 &&
              (!isRejected ? (
                <>
                  <button
                    className={`${classes["btn-action"]}`}
                    style={{ backgroundColor: "#e6fcf5", color: "#0ca678", borderColor: "#c3fae8" }}
                    title="Mark Status as Prime OK"
                    onClick={(e) => handlePrimeOkClick(e, item)}
                  >
                    Prime OK
                  </button>
                  <button
                    className={`${classes["btn-action"]} ${classes["btn-reject"]}`}
                    title="Reject Entry Row"
                    onClick={(e) => handleRejectClick(e, item)}
                  >
                    <FiTrash2 /> Reject
                  </button>
                </>
              ) : (
                <button
                  className={`${classes["btn-action"]}`}
                  style={{ backgroundColor: "#e6fcf5", color: "#0ca678", borderColor: "#c3fae8" }}
                  onClick={(e) => handleEditProductionClick(e, item)}
                >
                  View Defect
                </button>
              ))}

            {Number(activityId) === 271 && statusNum === 23 && (
              <button
                className={classes["btn-action"]}
                style={{ backgroundColor: "#fffbeb", color: "#b45309", borderColor: "#fde68a" }}
                title="Reassign MA Number"
                onClick={(e) => handleAssignMaClick(e, item)}
              >
                <FiFileText /> Edit
              </button>
            )}
          </div>
        );
      },
    },
    ...(Number(activityId) === 224
      ? [
        {
          key: "barcodeActions",
          label: "Barcode Actions",
          width: "1%",
          nowrap: true,
          render: (item) => {
            const rollNumber = item.jumboNumber || item.rollNo;
            const jumboBarcodeString = generateJumboBarcodeValue(item);
            return (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }} onClick={(e) => e.stopPropagation()}>
                <div style={{ display: "none" }}>
                  <Barcode id={`barcode-jumbo-${rollNumber}`} value={jumboBarcodeString} width={1.2} height={40} fontSize={10} />
                </div>
                <div className={classes["barcode-preview-wrapper"]}>
                  <Barcode value={rollNumber} width={1} height={25} fontSize={10} displayValue={false} />
                </div>
                <button className={classes["download-btn"]} onClick={(e) => downloadJumboBarcode(e, rollNumber)} title="Download Jumbo Barcode">
                  <FaDownload />
                </button>
                <button
                  className={classes["print-btn"]}
                  onClick={(e) => handlePrintBarcodeSticker(e, rollNumber, item.actWeightMt ?? item.aWeight, `barcode-jumbo-${rollNumber}`)}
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
    const rollNumber = item.jumboNumber || item.rollNo;
    const statusNum = Number(item.rollStatusId ?? item.statusMaster?.statusId ?? 0);
    const isRejected = statusNum === 15 || item.status === "Rejected";
    return `${selectedRoll === rollNumber ? classes["row-selected"] : ""} ${isRejected ? classes["row-rejected-style"] : ""}`;
  };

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
            className={classes["btn-action"]}
            title="View Roll Card"
            onClick={(e) => handleViewManageRollCard(rec, e)}
            style={{ padding: "6px 8px", fontSize: "12px", minHeight: "12px", gap: "4px" }}
          >
            <FiLayers />
            Roll Card
          </button>

          <button
            type="button"
            className={classes["btn-mini-edit"]}
            title={selectedChildReelMaId === rec.id ? "Hide Child Reels" : "View Child Reels"}
            onClick={(e) => handleViewChildReels(e, rec)}
          >
            {selectedChildReelMaId === rec.id ? <FiEyeOff /> : <FiRollCard />}
          </button>

          <button type="button" className={classes["btn-mini-edit"]} title="Edit this entry" onClick={(e) => handleEditMaRow(e, rec)}>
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
              if (selectedChildReelMa) handleViewRollCard(selectedChildReelMa, e);
            }}
          >
            <FiLayers />
          </button>
        </div>
      ),
    },
  ];

  const maRowClassName = (rec) => (selectedMaId === rec.id ? classes["sub-row-editing"] : "");

  return (
    <div className={classes["jumbo-dashboard"]}>
      <div className={classes["master-panel"]} style={{ display: isPanelOpen ? "none" : "flex" }}>
        <div className={classes["panel-header"]}>
          <div>
            <h2>
              {Number(activityId) === 224
                ? "Manage Roll"
                : Number(activityId) === 227
                  ? "Map MA To Roll"
                  : Number(activityId) === 228
                    ? "QC Roll"
                    : Number(activityId) === 270
                      ? "Manage Hold QC"
                      : ""}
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
            {Number(activityId) === 224 && (
              <button className={classes["btn-primary"]} onClick={handleOpenAddForm}>
                <FiPlus /> Create New Roll
              </button>
            )}
          </div>
        </div>

        <DataTable
          columns={productionColumns}
          data={filteredData}
          rowKey={(item) => item.jumboId || item.jumboNumber || item.rollNo}
          onRowClick={(item, e) => handleEditProductionClick(e, item)}
          rowClassName={productionRowClassName}
          emptyMessage={`No rolls match "${searchTerm}".`}
        />
      </div>

      <div className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`} style={{ width: isPanelOpen ? "100%" : "40%" }}>
        <div className={`${classes["panel-header"]} ${classes["border-bottom"]}`}>
          <h3>
            {drawerMode === "production" && (selectedRoll ? `Edit Log: ${selectedRoll}` : "Create Roll")}
            {drawerMode === "assignMA" && `Assign MA Numbers to: ${selectedRoll}`}
            {drawerMode === "rejectMode" && `Reject Action Config: ${selectedRoll}`}
            {drawerMode === "barcodeView" && `Roll Saved: ${savedRollInfo ? savedRollInfo.rollNo : ""}`}
          </h3>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {drawerMode === "assignMA" && (
              <button type="button" className={classes["btn-toggle-form"]} onClick={() => setShowMaForm(!showMaForm)}>
                {showMaForm ? <FiEyeOff /> : <FiEye />} {showMaForm ? "Hide Form" : "Show Form"}
              </button>
            )}
            <button
              className={classes["btn-close"]}
              onClick={() => (drawerMode === "barcodeView" ? handleCloseBarcodeView() : setIsPanelOpen(false))}
            >
              <FiX />
            </button>
          </div>
        </div>

        {drawerMode === "production" && (
          <form onSubmit={handleProductionSubmit} className={classes["production-form"]}>
            <div className={classes["form-grid"]}>
              <div className={classes["form-group"]}>
                <label>Production Date</label>
                <input type="date" name="date" value={productionFormData.date} onChange={(e) => handleInputChange(e, "prod")} required />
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

              <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                <label>LOT Numbers</label>
                <div className={classes["batch-select-wrapper"]}>
                  <div className={classes["batch-trigger-row"]}>
                    <button type="button" className={classes["btn-batch-modal"]} onClick={() => setIsBatchModalOpen(true)}>
                      <FaListUl /> Select Batches ({(productionFormData.batchNos || []).length})
                    </button>
                    {(productionFormData.batchNos || []).length > 0 ? (
                      <span className={classes["batch-count-text"]}>{productionFormData.batchNos.length} batch(es) selected</span>
                    ) : (
                      <span className={classes["batch-empty-text"]}>No batches chosen</span>
                    )}
                  </div>

                  {(productionFormData.batchNos || []).length > 0 && (
                    <div className={classes["batch-badge-container"]}>
                      {productionFormData.batchNos.map((batch) => (
                        <span key={batch} className={classes["batch-badge"]}>
                          {batch}
                          <FaTimesCircle
                            className={classes["badge-remove-icon"]}
                            onClick={() =>
                              setProductionFormData((prev) => ({
                                ...prev,
                                batchNos: prev.batchNos.filter((b) => b !== batch),
                              }))
                            }
                          />
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className={classes["form-group"]}>
                <label>Start Time</label>
                <input type="time" name="startTime" value={productionFormData.startTime} onChange={(e) => handleInputChange(e, "prod")} required />
              </div>
              <div className={classes["form-group"]}>
                <label>End Time</label>
                <input type="time" name="endTime" value={productionFormData.endTime} onChange={(e) => handleInputChange(e, "prod")} required />
              </div>
              <div className={classes["form-group"]}>
                <label>C.Weight</label>
                <input type="number" name="cWeight" value={productionFormData.cWeight} onChange={(e) => handleInputChange(e, "prod")} placeholder="Calculated Weight" />
              </div>
              <div className={classes["form-group"]}>
                <label>A.Weight</label>
                <input type="number" name="aWeight" value={productionFormData.aWeight} onChange={(e) => handleInputChange(e, "prod")} required placeholder="Actual Weight" />
              </div>
              <div className={classes["form-group"]}>
                <label>Deckle</label>
                <input type="number" name="deckleWidth" value={productionFormData.deckleWidth} onChange={(e) => handleInputChange(e, "prod")} required placeholder="Deckle Width" />
              </div>
              <div className={classes["form-group"]}>
                <label>Shift</label>
                <select name="shift" value={productionFormData.shift} onChange={(e) => handleInputChange(e, "prod")}>
                  <option value="A">Shift A</option>
                  <option value="B">Shift B</option>
                  <option value="C">Shift C</option>
                </select>
              </div>
              <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                <label>Remarks</label>
                <input type="text" name="remarks" value={productionFormData.remarks} onChange={(e) => handleInputChange(e, "prod")} placeholder="Enter remarks..." />
              </div>
            </div>
            <div className={classes["form-actions"]}>
              <button type="button" className={classes["btn-secondary"]} onClick={() => setIsPanelOpen(false)}>
                Cancel
              </button>
              <button type="submit" disabled={loading} className={classes["btn-save"]}>
                {loading ? <FaSpinner className="fa-spin" /> : null}
                {loading ? (selectedRoll ? "Updating..." : "Creating...") : selectedRoll ? "Save Changes" : "Create Record"}
              </button>
            </div>
          </form>
        )}

        {drawerMode === "rejectMode" && (
          <form onSubmit={handleRejectSubmit} className={classes["production-form"]}>
            <div className={classes["form-grid"]} style={{ gridTemplateColumns: "1fr" }}>
              <div className={classes["form-group"]}>
                <label style={{ color: "#e03131", fontWeight: "bold" }}>Reject Type Category</label>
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
                <input
                  type="text"
                  value={rejectRemarks}
                  onChange={(e) => setRejectRemarks(e.target.value)}
                  placeholder="Enter rejection root cause reasoning..."
                  required
                />
              </div>
            </div>

            <div className={classes["form-actions"]} style={{ justifyContent: "flex-end", marginTop: "auto" }}>
              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" className={classes["btn-secondary"]} onClick={() => setIsPanelOpen(false)}>
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    backgroundColor: "#e03131",
                    color: "white",
                    border: "none",
                    padding: "10px 16px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                >
                  Save Reject Info
                </button>
              </div>
            </div>
          </form>
        )}

        {drawerMode === "assignMA" && (
          <div
            className={classes["ma-container"]}
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "32px",
              width: "100%",
              alignItems: "flex-start",
              flexWrap: "wrap",
              padding: "20px 4px",
            }}
          >
            <div
              className={`${classes["ma-table-col"]} ${!showMaForm ? classes["expanded"] : ""}`}
              style={{ flex: showMaForm ? "1 1 58%" : "1 1 100%", minWidth: "340px" }}
            >
              <h4 className={classes["ma-col-heading"]} style={{ marginBottom: "12px" }}>
                Assigned MA Summary
              </h4>

              <DataTable
                columns={maColumns}
                data={currentRollMaRecords}
                rowKey={(rec) => rec.id}
                rowClassName={maRowClassName}
                emptyMessage="No MA numbers assigned yet."
                compact
              />

              <div style={{ marginTop: "24px", width: "100%" }}>
                <h4 className={classes["ma-col-heading"]} style={{ marginBottom: "12px" }}>
                  Child Reel Summary
                  {selectedChildReelMa ? `  ${selectedChildReelMa.maNumber}` : ""}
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
              <div
                className={classes["ma-form-col"]}
                style={{
                  flex: "1 1 380px",
                  maxWidth: "460px",
                  minWidth: "320px",
                  borderLeft: "1px solid #e9ecef",
                  paddingLeft: "32px",
                }}
              >
                <form onSubmit={handleMaSubmit} className={classes["ma-inline-form"]}>
                  <h5
                    className={classes["form-status-indicator"]}
                    style={{ marginBottom: "16px", letterSpacing: "0.5px" }}
                  >
                    {selectedMaId ? "MODE: EDITING ENTRY" : "MODE: ADDING NEW ENTRY"}
                  </h5>

                  <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                    <button
                      type="button"
                      className={classes["btn-add-ma"]}
                      style={{ flex: 1, padding: "12px", background: maType === "Prime" ? "#198754" : "#6c757d" }}
                      onClick={() => {
                        setMaType("Prime");
                        setMaNumberOptions([]); // Clear old options
                        setMaFormData((prev) => ({
                          ...prev,
                          maType: "Prime",
                          batchNo: "",
                          maNumber: "",
                          gsm: "",
                          balanceSets: "",
                          currentSet: ""
                        }));
                        fetchMaBatchOptions();
                      }}
                    >
                      Prime
                    </button>

                    <button
                      type="button"
                      className={classes["btn-add-ma"]}
                      style={{ flex: 1, padding: "12px", background: maType === "Mix" ? "#3f709bff" : "#6c757d" }}
                      onClick={async () => {
                        setMaType("Mix");
                        setMaNumberOptions([]); // Clear old options
                        setMaFormData((prev) => ({
                          ...prev,
                          maType: "Mix",
                          batchNo: "", // Mix items do not use batch numbers
                          maNumber: "",
                          gsm: "",
                          balanceSets: "",
                          currentSet: ""
                        }));
                        await fetchMixMaOptions();
                      }}
                    >
                      Mix
                    </button>
                  </div>

                  <div
                    className={classes["form-grid"]}
                    style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "16px", alignItems: "end" }}
                  >
                    {maType === "Prime" && (
                      <div className={classes["form-group"]} style={{ gridColumn: "span 3" }}>
                        <label style={labelStyle}>Lot No</label>
                        <select
                          name="batchNo"
                          value={maFormData.batchNo || ""}
                          onChange={async (e) => {
                            const batchNo = e.target.value;
                            setMaFormData((prev) => ({
                              ...prev,
                              batchNo,
                              maNumber: "",
                              gsm: "",
                              balanceSets: "",
                              currentSet: "",
                              speed: "",
                              theoreticalDraw: "",
                            }));
                            if (batchNo) {
                              await fetchMaNumbersByBatch(batchNo);
                            } else {
                              setMaNumberOptions([]);
                            }
                          }}
                          required
                        >
                          <option value="">Select Lot No</option>
                          {maBatchOptions.map((opt) => (
                            <option key={String(opt.value)} value={String(opt.value)}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>{maType === "Prime" ? "MA Prime Number" : "MA Mix Number"}</label>
                      <select
                        name="maNumber"
                        value={maFormData.maNumber || ""}
                        onChange={(e) => setMaFormData((prev) => ({ ...prev, maNumber: e.target.value }))}
                      >
                        <option value="">Select MA Number</option>
                        {maNumberOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Balance Sets</label>
                      <input type="text" name="balanceSets" value={maFormData.balanceSets} disabled />
                    </div>

                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>GSM</label>
                      <input type="text" name="gsm" value={maFormData.gsm} disabled />
                    </div>

                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Assigned Set</label>
                      <input
                        type="text"
                        name="currentSet"
                        value={maFormData.currentSet}
                        onChange={(e) => setMaFormData({ ...maFormData, currentSet: e.target.value })}
                        required
                      />
                    </div>

                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Speed</label>
                      <input
                        type="text"
                        name="speed"
                        value={maFormData.speed}
                        onChange={(e) => setMaFormData({ ...maFormData, speed: e.target.value })}
                        placeholder="Enter speed"
                      />
                    </div>

                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Theoretical Draw</label>
                      <input
                        type="text"
                        name="theoreticalDraw"
                        value={maFormData.theoreticalDraw}
                        onChange={(e) => setMaFormData({ ...maFormData, theoreticalDraw: e.target.value })}
                        placeholder="Enter draw"
                      />
                    </div>

                    <div className={classes["form-group"]} style={{ gridColumn: "span 3" }}>
                      <label style={labelStyle}>Shift</label>
                      <select name="shift" value={maFormData.shift} onChange={(e) => setMaFormData({ ...maFormData, shift: e.target.value })}>
                        <option value="A">Shift A</option>
                        <option value="B">Shift B</option>
                        <option value="C">Shift C</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "8px", marginTop: "20px", flexWrap: "wrap" }}>
                    <button type="submit" disabled={loading} className={classes["btn-add-ma"]} style={{ flex: 1, padding: "14px" }}>
                      {loading ? <FaSpinner className="fa-spin" /> : null} {selectedMaId ? "Save MA Updates" : "Add MA Entry"}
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
        )}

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
                <Barcode id={`barcode-print-${savedRollInfo.rollNo}`} value={savedRollInfo.rollNo} width={1.4} height={55} fontSize={12} />
              </div>
            </div>

            <div className={classes["form-actions"]}>
              <button type="button" className={classes["btn-secondary"]} onClick={handleCloseBarcodeView}>
                Close
              </button>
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
          {rollCardRecords.length > 1 && (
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
              <FiChevronRight size={22} color="blue" />
            </button>
          )}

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
            onNextRollCard={rollCardRecords.length > 1 ? handleNextRollCard : null}
            qcMode={false}
            readOnly={true}
            onSaveQc={handleSaveQc}
          />
        </>
      )}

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
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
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

      <BatchTransferModal
        isOpen={isBatchModalOpen}
        onClose={() => setIsBatchModalOpen(false)}
        batchOptions={batchOptions}
        initialSelected={productionFormData.batchNos || []}
        onApply={(updatedBatches) => setProductionFormData((prev) => ({ ...prev, batchNos: updatedBatches }))}
      />
    </div>
  );
};

export default JumboSearch;