import React, { useState, useEffect, useRef } from "react";
import classes from "./jumbo.module.css";
import { useSelector, useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import useFetch from "use-http";
import Barcode from "react-barcode";
import {
  FaPrint,
  FaSpinner,
  FaListUl,
  FaTimesCircle,
  FaEdit,
  FaDownload,
  FaPaperPlane,
  FaRedoAlt,
} from "react-icons/fa";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import BatchTransferModal from "./BatchTransferModal";
import RollCard from "./RollCard";

// SVG Icons
const FiPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const FiSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const FiCheckCircle = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const FiFileText = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);
const FiTrash2 = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);
const FiLayers = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
);
const FiEye = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="3"></circle></svg>
);
const FiEyeOff = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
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
  const { get, post, put, loading } = useFetch(api);
  const activityId = useSelector((state) => state.sideBar?.activityId);

  const [data, setData] = useState([]);
  const [batchOptions, setBatchOptions] = useState([]);
  const [maBatchOptions, setMaBatchOptions] = useState([]);
  const [maNumberOptions, setMaNumberOptions] = useState([]);
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production");
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [savedRollInfo, setSavedRollInfo] = useState(null);

  // Assign MA List State
  const [showMaForm, setShowMaForm] = useState(true);
  const [selectedMaId, setSelectedMaId] = useState(null);
  const [assignedMaRecords, setAssignedMaRecords] = useState([]);

  // Flag to prevent auto-wipe while populating the form during initial row-edit click
  const isPopulatingEditForm = useRef(false);

  // Send to QC Confirmation Modal State
  const [qcModalOpen, setQcModalOpen] = useState(false);
  const [rollToQc, setRollToQc] = useState(null);
  const [qcSubmitting, setQcSubmitting] = useState(false);

  // RollCard modal states
  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);
  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);

  // 1. Production / Edit Form Hook
  const {
    register: registerProd,
    handleSubmit: handleProdSubmit,
    setValue: setProdValue,
    watch: watchProd,
    reset: resetProd,
    formState: { errors: errorsProd },
  } = useForm({
    defaultValues: {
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
    },
  });

  const selectedBatchNos = watchProd("batchNos") || [];

  // 2. Assign MA Form Hook
  const {
    register: registerMa,
    handleSubmit: handleMaSubmitForm,
    setValue: setMaValue,
    watch: watchMa,
    reset: resetMa,
    formState: { errors: errorsMa },
  } = useForm({
    defaultValues: {
      batchNo: "",
      maType: "Prime",
      maNumber: "",
      balanceSets: "",
      gsm: "",
      currentSet: "",
      speed: "",
      theoreticalDraw: "",
      shift: "A",
    },
  });

  const currentMaType = watchMa("maType");
  const selectedMaBatch = watchMa("batchNo");
  const selectedMaNumber = watchMa("maNumber");

  // 3. Reject Form Hook
  const {
    register: registerReject,
    handleSubmit: handleRejectSubmitForm,
    reset: resetReject,
    formState: { errors: errorsReject },
  } = useForm({
    defaultValues: {
      rejectType: "GSM Variation",
      rejectRemarks: "",
    },
  });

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
      const res = await post("/jumbo/search", { _t: Date.now() });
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
      const res = await get("/jumbo/options/batches?statusId=13");
      if (Array.isArray(res)) {
        setBatchOptions(res);
      }
    } catch (err) {
      console.error("Failed to load batch options:", err);
    }
  };

  const fetchMaBatchOptions = async () => {
    try {
      const res = await post("/jumbo/loadOption", { rollStatusId: 13 });
      const options = Array.isArray(res) ? res : res?.data || [];
      setMaBatchOptions(options);
      return options;
    } catch (err) {
      console.error("Failed to load MA batch options:", err);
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
        shedItemStatusId: 13,
        batchNo,
      });
      const options = Array.isArray(res) ? res : res?.data || [];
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
        mixStatusId: 13,
      });
      const options = Array.isArray(res) ? res : res?.data || [];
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
      setMaValue("gsm", "");
      setMaValue("balanceSets", "");
      setMaValue("currentSet", "");
      return;
    }

    try {
      if (type === "Prime") {
        const res = await post("/jumboSchedule/ma-details", {
          shedItemStatusId: 13,
          batchNo: batchNo || "",
          manufacturingAdviceNo: maNo,
        });

        if (res) {
          const gsmVal = res.gsm || "N/A";
          const resolvedBalSets = res.balSets != null ? res.balSets : (res.totalSets ?? 0);
          const balSetsVal = String(resolvedBalSets);

          setMaValue("gsm", gsmVal);
          setMaValue("balanceSets", balSetsVal);
          setMaValue("currentSet", balSetsVal);
        }
      } else {
        const res = await post("/jumboMixMa/details", {
          manufacturingAdviceNo: maNo,
          mixStatusId: 13,
        });

        if (res) {
          const gsmVal = res.gsm || "N/A";
          const resolvedBalSets = res.balSets != null ? res.balSets : (res.totalSets ?? 0);
          const balSetsVal = String(resolvedBalSets);

          setMaValue("gsm", gsmVal);
          setMaValue("balanceSets", balSetsVal);
          setMaValue("currentSet", balSetsVal);
        }
      }
    } catch (err) {
      console.error("Failed to load MA details:", err);
      setMaValue("gsm", "N/A");
      setMaValue("balanceSets", "0");
      setMaValue("currentSet", "0");
    }
  };

  // 1. When batch changes in Prime mode, refresh MA numbers list
  useEffect(() => {
    if (drawerMode === "assignMA" && currentMaType === "Prime") {
      // If we are currently populating the form via handleEditMaRow, don't clear values
      if (isPopulatingEditForm.current) return;

      if (selectedMaBatch) {
        fetchMaNumbersByBatch(selectedMaBatch);
      } else {
        setMaNumberOptions([]);
      }
      setMaValue("maNumber", "");
      setMaValue("gsm", "");
      setMaValue("balanceSets", "");
      setMaValue("currentSet", "");
    }
  }, [selectedMaBatch, currentMaType, drawerMode]);

  // 2. When MA Number changes (both in Add and Edit/Reassign mode), always fetch fresh details
  useEffect(() => {
    if (drawerMode === "assignMA" && selectedMaNumber) {
      if (isPopulatingEditForm.current) return;
      fetchMaDetails(selectedMaNumber, currentMaType === "Prime" ? selectedMaBatch : "", currentMaType);
    }
  }, [selectedMaNumber]);

  useEffect(() => {
    fetchJumboRolls();
    fetchBatchOptions();
  }, []);

  const handleOpenAddForm = () => {
    resetProd({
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
    });
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setDrawerMode("production");
    setIsPanelOpen(true);
  };

  const handleOpenEditForm = (item) => {
    let batches = [];
    if (Array.isArray(item.batchNos)) {
      batches = item.batchNos;
    } else if (item.batchNo) {
      batches = item.batchNo.split(",").map((b) => b.trim()).filter(Boolean);
    }

    setBatchOptions((prev) => Array.from(new Set([...prev, ...batches])));
    const rollDate = item.jumboDate
      ? String(item.jumboDate).substring(0, 10)
      : item.date || getTodayDateString();

    resetProd({
      jumboId: item.jumboId,
      version: item.version ?? 0,
      rollNo: item.jumboNumber || item.rollNo || "",
      date: rollDate,
      shift: item.shift || "A",
      startTime: item.startTime || "",
      endTime: item.endTime || "",
      cWeight: item.totalWeightMt || item.cWeight || "",
      aWeight: item.actWeightMt || item.aWeight || "",
      deckleWidth: item.deckleWidth || "",
      remarks: item.remarks || "",
      batchNos: batches,
    });

    setSelectedRoll(item.jumboNumber || item.rollNo || "");
    setSavedRollInfo(null);
    setDrawerMode("edit");
    setIsPanelOpen(true);
  };

  const handleAssignMaClick = (e, item) => {
    if (e) e.stopPropagation();
    const rollNumber = item.jumboNumber || item.rollNo;
    setSelectedRoll(rollNumber);

    if (Array.isArray(item.items) && item.items.length > 0) {
      const existingRecords = item.items.map((it) => ({
        id: it.jumboItemId,
        rollNo: rollNumber,
        maNumber: it.manufacturingAdviceNo,
        maType: it.maType || "Prime",
        batchNo: it.batchNo || "",
        gsm: it.gsm || "",
        currentSet: it.assignedSet != null ? String(it.assignedSet) : "",
        speed: it.speed || "",
        theoreticalDraw: it.theoreticalDraw || "",
        shift: item.shift || "A",
        parentRollNo: rollNumber,
        rollItemStatusId: it.rollItemStatusId,
        items: it.rollCardItems || [],
      }));
      setAssignedMaRecords(existingRecords);
    } else {
      setAssignedMaRecords([]);
    }

    resetMa({
      batchNo: "",
      maType: "Prime",
      maNumber: "",
      balanceSets: "",
      gsm: "",
      currentSet: "",
      speed: "",
      theoreticalDraw: "",
      shift: item.shift || "A",
    });

    fetchMaBatchOptions();
    setSelectedMaId(null);
    setDrawerMode("assignMA");
    setShowMaForm(true);
    setIsPanelOpen(true);
  };

  const handleOpenSendToQcModal = (e, item) => {
    if (e) e.stopPropagation();
    setRollToQc(item);
    setQcModalOpen(true);
  };

  const handleConfirmSendToQc = async () => {
    if (!rollToQc) return;

    setQcSubmitting(true);
    try {
      const rollNumber = rollToQc.jumboNumber || rollToQc.rollNo;
      const payload = {
        jumboId: rollToQc.jumboId,
        rollNo: rollNumber,
      };

      const res = await post("/jumbo/senttoQc", payload);

      if (res) {
        showAlert(`Roll ${rollNumber} has been successfully sent to QC`, "success");
        await fetchJumboRolls();
        setQcModalOpen(false);
        setRollToQc(null);
      } else {
        showAlert("Failed to send Roll to QC. Please try again.", "danger");
      }
    } catch (err) {
      console.error("Error sending roll to QC:", err);
      showAlert("An error occurred while sending to QC", "danger");
    } finally {
      setQcSubmitting(false);
    }
  };

  const handleRejectClick = (e, item) => {
    if (e) e.stopPropagation();
    const rollNumber = item.jumboNumber || item.rollNo;
    setSelectedRoll(rollNumber);
    resetReject({
      rejectType: item.defectReason?.split(":")[0] || item.rejectType || "GSM Variation",
      rejectRemarks: item.defectReason?.split(":")[1]?.trim() || item.remarks || "",
    });
    setDrawerMode("rejectMode");
    setIsPanelOpen(true);
  };

  const onSubmitReject = async (formData) => {
    const targetItem = data.find(
      (row) => (row.jumboNumber || row.rollNo) === selectedRoll
    );

    if (targetItem && targetItem.jumboId) {
      await post("/jumbo/update-status", {
        jumboId: targetItem.jumboId,
        rollStatusId: 15,
        defectReason: `${formData.rejectType}: ${formData.rejectRemarks}`,
      });
      fetchJumboRolls();
    } else {
      setData((prev) =>
        prev.map((row) =>
          (row.jumboNumber || row.rollNo) === selectedRoll
            ? { ...row, status: "Rejected", rejectType: formData.rejectType, remarks: formData.rejectRemarks }
            : row
        )
      );
    }
    showAlert("Roll marked as rejected", "warning");
    setIsPanelOpen(false);
    setSelectedRoll(null);
  };

  const handlePrimeOkClick = async (e, item) => {
    if (e) e.stopPropagation();
    if (item.jumboId) {
      await post("/jumbo/update-status", {
        jumboId: item.jumboId,
        rollStatusId: 16,
        defectReason: "",
      });
      fetchJumboRolls();
    } else {
      setData((prev) =>
        prev.map((row) =>
          row.rollNo === item.rollNo
            ? { ...row, status: "Prime OK", rejectType: "", remarks: "" }
            : row
        )
      );
    }
    showAlert("Status set to Prime OK");
  };

  const handleRemoveBatchBadge = (batchToRemove) => {
    const updated = selectedBatchNos.filter((b) => b !== batchToRemove);
    setProdValue("batchNos", updated, { shouldValidate: true });
  };

  const generateTimeOptions = (interval = 30) => {
    const options = [];
    for (let minutes = 0; minutes < 24 * 60; minutes += interval) {
      const hh24 = Math.floor(minutes / 60);
      const mm = String(minutes % 60).padStart(2, "0");
      const period = hh24 >= 12 ? "PM" : "AM";
      let hh12 = hh24 % 12;
      if (hh12 === 0) hh12 = 12;
      options.push(`${String(hh12).padStart(2, "0")}:${mm} ${period}`);
    }
    return options;
  };
  const TIME_OPTIONS = generateTimeOptions(30);

  const onSubmitProduction = async (formData) => {
    if (!selectedBatchNos || selectedBatchNos.length === 0) {
      showAlert("Please select at least one Batch Number", "danger");
      return;
    }

    const payload = {
      jumboId: formData.jumboId,
      version: formData.version,
      rollNo: formData.rollNo,
      date: formData.date,
      shift: formData.shift,
      startTime: formData.startTime,
      endTime: formData.endTime,
      cWeight: formData.cWeight ? Number(formData.cWeight) : null,
      aWeight: formData.aWeight ? Number(formData.aWeight) : null,
      deckleWidth: formData.deckleWidth ? Number(formData.deckleWidth) : null,
      remarks: formData.remarks,
      batchNos: selectedBatchNos,
      batchNo: selectedBatchNos.join(","),
    };

    let res;
    if (drawerMode === "edit") {
      res = await put("/jumbo/update-roll", payload);
    } else {
      res = await post("/jumbo/create-roll", payload);
    }

    if (res && (res.jumboNumber || res.rollNo || res.jumboId)) {
      const generatedNumber = res.jumboNumber || res.rollNo || `JUMBO-${res.jumboId}`;
      showAlert(`Jumbo Roll ${generatedNumber} ${drawerMode === "edit" ? "updated" : "created"} successfully!`);
      setSavedRollInfo({
        rollNo: generatedNumber,
        qty: formData.aWeight,
      });
      setDrawerMode("barcodeView");
      fetchJumboRolls();
      fetchBatchOptions();
    } else {
      showAlert(`Failed to ${drawerMode === "edit" ? "update" : "create"} Jumbo Roll`, "danger");
    }
  };

  // EDIT/REASSIGN MA ROW HANDLER
  const handleEditMaRow = async (e, rec) => {
    if (e) e.stopPropagation();
    isPopulatingEditForm.current = true;
    setSelectedMaId(rec.id);
    const targetType = rec.maType || "Prime";

    // 1. Immediately inject the existing batch & MA into dropdown options so they appear selected
    if (rec.batchNo) {
      setMaBatchOptions((prev) => {
        const exists = prev.some((o) => o.value === rec.batchNo);
        return exists ? prev : [{ label: rec.batchNo, value: rec.batchNo }, ...prev];
      });
    }

    if (rec.maNumber) {
      setMaNumberOptions((prev) => {
        const exists = prev.some((o) => o.value === rec.maNumber);
        return exists ? prev : [{ label: rec.maNumber, value: rec.maNumber }, ...prev];
      });
    }

    // 2. Fetch fresh option lists from backend asynchronously
    if (targetType === "Prime") {
      const [batches, maNumbers] = await Promise.all([
        fetchMaBatchOptions(),
        rec.batchNo ? fetchMaNumbersByBatch(rec.batchNo) : Promise.resolve([]),
      ]);

      if (rec.batchNo && !batches.some((b) => b.value === rec.batchNo)) {
        setMaBatchOptions([{ label: rec.batchNo, value: rec.batchNo }, ...batches]);
      }
      if (rec.maNumber && !maNumbers.some((m) => m.value === rec.maNumber)) {
        setMaNumberOptions([{ label: rec.maNumber, value: rec.maNumber }, ...maNumbers]);
      }
    } else {
      const mixOptions = await fetchMixMaOptions();
      if (rec.maNumber && !mixOptions.some((m) => m.value === rec.maNumber)) {
        setMaNumberOptions([{ label: rec.maNumber, value: rec.maNumber }, ...mixOptions]);
      }
    }

    // 3. Set existing values into form
    resetMa({
      batchNo: rec.batchNo || "",
      maType: targetType,
      maNumber: rec.maNumber || "",
      balanceSets: rec.balanceSets || rec.currentSet || "",
      gsm: rec.gsm || "",
      currentSet: rec.currentSet || "",
      speed: rec.speed || "",
      theoreticalDraw: rec.theoreticalDraw || "",
      shift: rec.shift || "A",
    });

    setShowMaForm(true);

    // Release flag so future user interactions with the dropdown re-trigger fetchMaDetails
    setTimeout(() => {
      isPopulatingEditForm.current = false;
    }, 150);
  };

  const handleCancelMaEdit = () => {
    setSelectedMaId(null);
    resetMa({
      batchNo: "",
      maType: "Prime",
      maNumber: "",
      balanceSets: "",
      gsm: "",
      currentSet: "",
      speed: "",
      theoreticalDraw: "",
      shift: "A",
    });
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
    });
    setRollCardOpen(true);
  };

  const handleRollCardItemsChange = (updatedItems) => {
    if (!selectedMaRecordId) return;
    setAssignedMaRecords((prev) =>
      prev.map((rec) =>
        rec.id === selectedMaRecordId ? { ...rec, items: updatedItems } : rec
      )
    );
  };

  const onSubmitMa = async (formData) => {
    const isEditing = Boolean(selectedMaId);
    const endpoint = isEditing ? "/jumbo/edit-assigned-ma" : "/jumbo/assign-ma";

    const payload = {
      ...(isEditing && { jumboItemId: selectedMaId }),
      activityId: Number(activityId),
      rollNo: selectedRoll,
      batchNo: formData.maType === "Prime" ? formData.batchNo : null,
      maNumber: formData.maNumber,
      maType: formData.maType,
      assignedSet: formData.currentSet ? Number(formData.currentSet) : 0,
      speed: formData.speed,
      theoreticalDraw: formData.theoreticalDraw,
      shift: formData.shift,
    };

    const isSuccess = await post(endpoint, payload);

    if (isSuccess) {
      showAlert(
        isEditing
          ? "MA assignment updated and previous allocations reverted successfully"
          : "MA assigned successfully and status updated"
      );

      const freshRolls = await fetchJumboRolls();
      const updatedRoll = freshRolls.find(
        (r) => (r.jumboNumber || r.rollNo) === selectedRoll
      );

      if (updatedRoll && Array.isArray(updatedRoll.items)) {
        const remapped = updatedRoll.items.map((it) => ({
          id: it.jumboItemId,
          rollNo: selectedRoll,
          maNumber: it.manufacturingAdviceNo,
          maType: it.maType || "Prime",
          batchNo: it.batchNo || "",
          gsm: it.gsm || "",
          currentSet: it.assignedSet != null ? String(it.assignedSet) : "",
          speed: it.speed || "",
          theoreticalDraw: it.theoreticalDraw || "",
          shift: updatedRoll.shift || "A",
          parentRollNo: selectedRoll,
          rollItemStatusId: it.rollItemStatusId,
          items: it.rollCardItems || [],
        }));
        setAssignedMaRecords(remapped);
      } else {
        const newMaEntry = {
          id: Date.now(),
          rollNo: selectedRoll,
          ...formData,
        };
        setAssignedMaRecords((prev) => [...prev, newMaEntry]);
      }

      if (formData.maType === "Prime") {
        fetchMaBatchOptions();
        if (formData.batchNo) {
          fetchMaNumbersByBatch(formData.batchNo);
        }
      } else {
        fetchMixMaOptions();
      }

      setSelectedMaId(null);
      resetMa({
        batchNo: "",
        maType: formData.maType,
        maNumber: "",
        balanceSets: "",
        gsm: "",
        currentSet: "",
        speed: "",
        theoreticalDraw: "",
        shift: formData.shift || "A",
      });
    } else {
      showAlert(`Failed to ${isEditing ? "update" : "assign"} MA number`, "danger");
    }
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
            body { font-family: sans-serif; margin: 0; padding: 12px; display:flex; align-items:center; justify-content:center; }
            .sticker { border: 1px dashed #333; padding: 10px 14px; width: 260px; text-align: center; }
            .roll-no { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
            .qty { font-size: 13px; font-weight: 600; color: #333; margin-bottom: 8px; }
            svg { width: 100%; height: auto; }
          </style>
        </head>
        <body>
          <div class="sticker">
            <div class="roll-no">${rollNo}</div>
            <div class="qty: ${qty || "-"}</div>
            ${svgString}
          </div>
          <script>
            window.onload = function () { window.focus(); window.print(); window.close(); };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const downloadJumboBarcode = (e, rollNo) => {
    if (e) e.stopPropagation();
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

  const currentRollMaRecords = assignedMaRecords.filter(
    (rec) => rec.rollNo === selectedRoll
  );

  const filteredData = data.filter((item) =>
    (item.jumboNumber || item.rollNo || "")
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())
  );

  const activeSelectedRollObj = data.find(
    (r) => (r.jumboNumber || r.rollNo) === selectedRoll
  );

  return (
    <div className={classes["jumbo-dashboard"]}>
      {/* Master View Layout Table */}
      <div
        className={`${classes["master-panel"]} ${
          isPanelOpen && (drawerMode === "production" || drawerMode === "edit")
            ? classes["panel-half"]
            : isPanelOpen
            ? classes["panel-collapsed"]
            : ""
        }`}
      >
        <div className={classes["panel-header"]}>
          <div>
            <h2>
              {Number(activityId) === 224
                ? "Manage Roll"
                : Number(activityId) === 227
                ? "Assign MA To Roll"
                : Number(activityId) === 228
                ? "QC Roll"
                : Number(activityId) === 271
                ? "Manage Hold QC"
                : Number(activityId) === 270
                ? "Reassign MA"
                : "Manage Roll"}
            </h2>
            <p className={classes.subtitle}>Total Records: {filteredData.length}</p>
          </div>
          <div className={classes["header-controls"]}>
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

        <div className={classes["table-responsive"]}>
          <table className={classes["production-table"]}>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Date</th>
                <th>Batches</th>
                <th>Shift</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Actual Weight (MT)</th>
                <th>Deckle Width</th>
                <th>Status</th>
                <th className={classes["col-action"]}>Actions</th>
                {Number(activityId) === 224 && <th>Barcode Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => {
                const rollNumber = item.jumboNumber || item.rollNo || `ROLL-${index}`;

                const statusNum = Number(
                  item.rollStatusId !== undefined && item.rollStatusId !== null
                    ? item.rollStatusId
                    : item.statusMaster?.statusId ?? 0
                );
                const isRejected = statusNum === 15 || item.status === "Rejected";

                return (
                  <tr key={item.jumboId || item.rollNo || index}>
                    <td>
                      <span className={classes["roll-badge"]}>{rollNumber}</span>
                    </td>
                    <td>
                      {item.jumboDate
                        ? String(item.jumboDate).substring(0, 10)
                        : item.date || "-"}
                    </td>
                    <td className={classes["col-batches"]}>{item.batchNo || "-"}</td>
                    <td><strong>{item.shift || "A"}</strong></td>
                    <td>{item.startTime || "-"}</td>
                    <td>{item.endTime || "-"}</td>
                    <td>{item.actWeightMt || item.totalWeightMt || item.aWeight || "-"}</td>
                    <td>{item.deckleWidth || "-"}</td>
                    <td>
                      <span
                        className={`${classes["status-tag"]} ${
                          isRejected
                            ? classes["status-rejected"]
                            : classes["status-active"]
                        }`}
                      >
                        {item?.statusMaster?.statusName ||
                          (isRejected ? "Rejected / In QC" : statusNum === 23 ? "REWORK" : statusNum === 14 ? "Assigned" : "Created")}
                      </span>
                    </td>
                    <td>
                      <div className={classes["table-actions"]}>
                        {Number(activityId) === 224 && (
                          <button
                            type="button"
                            className={classes["edit-btn"]}
                            onClick={() => handleOpenEditForm(item)}
                            title="Edit Jumbo Roll"
                          >
                            <FaEdit />
                          </button>
                        )}

                        {Number(activityId) === 227 && (
                          <div style={{ display: "flex", gap: "6px" }}>
                            <button
                              type="button"
                              className={classes["btn-action"]}
                              title="Assign MA Number"
                              disabled={isRejected}
                              onClick={(e) => handleAssignMaClick(e, item)}
                            >
                              <FiFileText /> Assign MA
                            </button>
                            <button
                              type="button"
                              className={classes["btn-action"]}
                              style={{
                                backgroundColor: isRejected ? "#f3f4f6" : "#eff6ff",
                                color: isRejected ? "#9ca3af" : "#2563eb",
                                borderColor: isRejected ? "#e5e7eb" : "#bfdbfe",
                              }}
                              title="Send this roll directly to QC"
                              disabled={isRejected}
                              onClick={(e) => handleOpenSendToQcModal(e, item)}
                            >
                              <FaPaperPlane size={11} /> Send to QC
                            </button>
                          </div>
                        )}

                        {/* ACTIVITY 271: SHOW REASSIGN MA FOR ROLL STATUS 23 (REWORK) */}
                        {Number(activityId) === 271 && statusNum === 23 && (
                          <button
                            type="button"
                            className={classes["btn-action"]}
                            style={{
                              backgroundColor: "#fffbeb",
                              color: "#b45309",
                              borderColor: "#fde68a",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "5px",
                            }}
                            title="Reassign MA for this Roll"
                            onClick={(e) => handleAssignMaClick(e, item)}
                          >
                            <FaRedoAlt size={12} /> Reassign MA
                          </button>
                        )}

                        {Number(activityId) === 228 && (
                          !isRejected ? (
                            <>
                              <button
                                type="button"
                                className={classes["btn-action"]}
                                style={{
                                  backgroundColor: "#e6fcf5",
                                  color: "#0ca678",
                                  borderColor: "#c3fae8",
                                }}
                                title="Mark Status as Prime OK"
                                onClick={(e) => handlePrimeOkClick(e, item)}
                              >
                                Prime OK
                              </button>
                              <button
                                type="button"
                                className={`${classes["btn-action"]} ${classes["btn-reject"]}`}
                                title="Reject Entry Row"
                                onClick={(e) => handleRejectClick(e, item)}
                              >
                                <FiTrash2 /> Reject
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              className={classes["btn-action"]}
                              style={{
                                backgroundColor: "#fee2e2",
                                color: "#991b1b",
                                borderColor: "#fca5a5",
                              }}
                              onClick={(e) => handleRejectClick(e, item)}
                            >
                              View Defect
                            </button>
                          )
                        )}
                      </div>
                    </td>

                    {Number(activityId) === 224 && (
                      <td>
                        <div
                          style={{ display: "flex", alignItems: "center", gap: "8px" }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className={classes["hidden-barcode"]}>
                            <Barcode
                              id={`barcode-jumbo-${rollNumber}`}
                              value={rollNumber}
                              width={1.2}
                              height={40}
                              fontSize={10}
                            />
                          </div>
                          <button
                            type="button"
                            className={classes["download-btn"]}
                            onClick={(e) => downloadJumboBarcode(e, rollNumber)}
                            title="Download Barcode"
                          >
                            <FaDownload />
                          </button>
                          <button
                            type="button"
                            className={classes["print-btn"]}
                            onClick={(e) =>
                              handlePrintBarcodeSticker(
                                e,
                                rollNumber,
                                item.actWeightMt || item.totalWeightMt || item.aWeight,
                                `barcode-jumbo-${rollNumber}`
                              )
                            }
                            title="Print Barcode Sticker"
                          >
                            <FaPrint />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="11" className={classes["no-data"]}>
                    No rolls found. Click "Create New Roll" to add one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Side Drawer / Full Panel */}
      <div
        className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`}
        style={{
          width: isPanelOpen && drawerMode === "assignMA" ? "100%" : undefined,
        }}
      >
        <div className={`${classes["panel-header"]} ${classes["border-bottom"]}`}>
          <h3>
            {drawerMode === "production" && "Create Roll"}
            {drawerMode === "edit" && "Edit Roll"}
            {drawerMode === "assignMA" &&
              `${Number(activityId) === 271 ? "Reassign" : "Assign"} MA Numbers to: ${selectedRoll}`}
            {drawerMode === "rejectMode" && `Reject Configuration: ${selectedRoll}`}
            {drawerMode === "barcodeView" && `Roll Saved: ${savedRollInfo?.rollNo}`}
          </h3>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {drawerMode === "assignMA" && (
              <button
                type="button"
                className={classes["btn-toggle-form"]}
                onClick={() => setShowMaForm(!showMaForm)}
              >
                {showMaForm ? <FiEyeOff /> : <FiEye />}{" "}
                {showMaForm ? "Hide Form" : "Show Form"}
              </button>
            )}
            <button
              className={classes["btn-close"]}
              onClick={() => {
                setIsPanelOpen(false);
                setSavedRollInfo(null);
                setSelectedRoll(null);
                setSelectedMaId(null);
              }}
            >
              <FiX />
            </button>
          </div>
        </div>

        {/* 1. Production / Edit Form */}
        {(drawerMode === "production" || drawerMode === "edit") && (
          <form onSubmit={handleProdSubmit(onSubmitProduction)} className={classes["production-form"]}>
            <input type="hidden" {...registerProd("jumboId")} />
            <input type="hidden" {...registerProd("version")} />
            <input type="hidden" {...registerProd("rollNo")} />

            <div className={classes["form-grid"]}>
              <div className={classes["form-group"]}>
                <label>
                  Production Date <span className={classes["required-star"]}>*</span>
                </label>
                <input
                  type="date"
                  {...registerProd("date", { required: "Date is required" })}
                />
                {errorsProd.date && <span className={classes["error-text"]}>{errorsProd.date.message}</span>}
              </div>

              <div className={classes["form-group"]}>
                <label>
                  Shift <span className={classes["required-star"]}>*</span>
                </label>
                <select {...registerProd("shift", { required: "Shift is required" })}>
                  <option value="A">Shift A</option>
                  <option value="B">Shift B</option>
                  <option value="C">Shift C</option>
                </select>
              </div>

              <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                <label>
                  LOT Numbers <span className={classes["required-star"]}>*</span>
                </label>
                <div className={classes["batch-select-wrapper"]}>
                  <div className={classes["batch-trigger-row"]}>
                    <button
                      type="button"
                      className={classes["btn-batch-modal"]}
                      onClick={() => setIsBatchModalOpen(true)}
                    >
                      <FaListUl /> Select Batches ({selectedBatchNos.length})
                    </button>
                    {selectedBatchNos.length > 0 ? (
                      <span className={classes["batch-count-text"]}>
                        {selectedBatchNos.length} batch(es) selected
                      </span>
                    ) : (
                      <span className={classes["batch-empty-text"]}>No batches chosen</span>
                    )}
                  </div>

                  {selectedBatchNos.length > 0 && (
                    <div className={classes["batch-badge-container"]}>
                      {selectedBatchNos.map((batch) => (
                        <span key={batch} className={classes["batch-badge"]}>
                          {batch}
                          <FaTimesCircle
                            className={classes["badge-remove-icon"]}
                            onClick={() => handleRemoveBatchBadge(batch)}
                          />
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <input
                  type="hidden"
                  {...registerProd("batchNos", {
                    validate: (val) =>
                      (val && val.length > 0) || "Please select at least one batch",
                  })}
                />
                {errorsProd.batchNos && (
                  <span className={classes["error-text"]}>{errorsProd.batchNos.message}</span>
                )}
              </div>

              <div className={classes["form-group"]}>
                <label>
                  Start Time <span className={classes["required-star"]}>*</span>
                </label>
                <select {...registerProd("startTime", { required: "Start Time is required" })}>
                  <option value="">Select Start Time</option>
                  {TIME_OPTIONS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {errorsProd.startTime && (
                  <span className={classes["error-text"]}>{errorsProd.startTime.message}</span>
                )}
              </div>

              <div className={classes["form-group"]}>
                <label>
                  End Time <span className={classes["required-star"]}>*</span>
                </label>
                <select {...registerProd("endTime", { required: "End Time is required" })}>
                  <option value="">Select End Time</option>
                  {TIME_OPTIONS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {errorsProd.endTime && (
                  <span className={classes["error-text"]}>{errorsProd.endTime.message}</span>
                )}
              </div>

              <div className={classes["form-group"]}>
                <label>C.Weight (MT)</label>
                <input
                  type="number"
                  step="0.001"
                  placeholder="Calculated Weight"
                  {...registerProd("cWeight")}
                />
              </div>

              <div className={classes["form-group"]}>
                <label>A.Weight (MT)</label>
                <input
                  type="number"
                  step="0.001"
                  placeholder="Actual Weight"
                  {...registerProd("aWeight")}
                />
              </div>

              <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                <label>
                  Deckle Width (cm) <span className={classes["required-star"]}>*</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Deckle Width"
                  {...registerProd("deckleWidth", { required: "Deckle Width is required" })}
                />
                {errorsProd.deckleWidth && (
                  <span className={classes["error-text"]}>{errorsProd.deckleWidth.message}</span>
                )}
              </div>

              <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                <label>Remarks</label>
                <input
                  type="text"
                  placeholder="Enter remarks..."
                  {...registerProd("remarks")}
                />
              </div>
            </div>

            <div className={classes["form-actions"]}>
              <button
                type="button"
                className={classes["btn-secondary"]}
                onClick={() => setIsPanelOpen(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={classes["btn-save"]}
              >
                {loading ? <FaSpinner className="fa-spin" /> : null}
                {loading
                  ? drawerMode === "edit"
                    ? "Updating..."
                    : "Creating..."
                  : drawerMode === "edit"
                  ? "Update Roll"
                  : "Create Roll"}
              </button>
            </div>
          </form>
        )}

        {/* 2. Assign MA Mode Form */}
        {drawerMode === "assignMA" && (
          <div className={classes["ma-container"]}>
            <div className={classes["ma-split"]}>
              {/* Left Column: Assigned MA Summary Table */}
              <div
                className={`${classes["ma-table-col"]} ${
                  !showMaForm ? classes["expanded"] : ""
                }`}
              >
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
                          <td colSpan="7" className={classes["no-data"]}>
                            No MA numbers assigned yet.
                          </td>
                        </tr>
                      ) : (
                        currentRollMaRecords.map((rec) => (
                          <tr
                            key={rec.id}
                            className={selectedMaId === rec.id ? classes["sub-row-editing"] : ""}
                          >
                            <td>
                              <span className={classes["ma-tag-badge"]}>{rec.maNumber}</span>
                            </td>
                            <td>{rec.gsm}</td>
                            <td>
                              <select
                                className={classes["table-select"]}
                                value={rec.currentSet}
                                onChange={(e) => {
                                  const updatedSet = e.target.value;
                                  setAssignedMaRecords((prev) =>
                                    prev.map((r) =>
                                      r.id === rec.id ? { ...r, currentSet: updatedSet } : r
                                    )
                                  );
                                }}
                              >
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                              </select>
                            </td>
                            <td>{rec.speed}</td>
                            <td>{rec.theoreticalDraw}</td>
                            <td>
                              <strong>{rec.shift}</strong>
                            </td>
                            <td style={{ textAlign: "center" }}>
                              <div className={classes["table-action-icons"]}>
                                <button
                                  type="button"
                                  className={classes["btn-action-icon"]}
                                  title="View Roll Card breakdown"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleViewRollCard(rec);
                                  }}
                                >
                                  <FiLayers />
                                </button>

                                {/* STRICT EDIT ALLOWANCE:
                                    - If Activity 227: Parent Roll status 14 & Item rollItemStatusId 14
                                    - If Activity 271: Parent Roll status 23 & Item rollItemStatusId 23 */}
                                {(() => {
                                  const currentAct = Number(activityId);
                                  const parentRollStatus = Number(
                                    activeSelectedRollObj?.rollStatusId ??
                                    activeSelectedRollObj?.statusMaster?.statusId ??
                                    0
                                  );
                                  const itemStatus = Number(rec.rollItemStatusId ?? 0);

                                  const canEditRow =
                                    (currentAct === 227 && parentRollStatus === 14 && itemStatus === 14) ||
                                    (currentAct === 271 && parentRollStatus === 23 && itemStatus === 23);

                                  return canEditRow ? (
                                    <button
                                      type="button"
                                      className={classes["btn-action-icon"]}
                                      title="Edit this entry"
                                      onClick={(e) => handleEditMaRow(e, rec)}
                                    >
                                      <FaEdit size={13} />
                                    </button>
                                  ) : null;
                                })()}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column: Entry Form */}
              {showMaForm && (
                <div className={classes["ma-form-col"]}>
                  <form onSubmit={handleMaSubmitForm(onSubmitMa)} className={classes["ma-form-inner"]}>
                    <div className={classes["form-header-row"]} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className={classes["mode-badge"]}>
                        {selectedMaId ? "MODE: EDITING ENTRY" : "MODE: ADDING NEW ENTRY"}
                      </span>
                      {selectedMaId && (
                        <button
                          type="button"
                          className={classes["btn-secondary"]}
                          style={{ padding: "3px 8px", fontSize: "12px", height: "auto" }}
                          onClick={handleCancelMaEdit}
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>

                    <input type="hidden" {...registerMa("maType")} />

                    <div className={classes["type-toggle-group"]}>
                      <button
                        type="button"
                        className={`${classes["type-btn"]} ${
                          currentMaType === "Prime" ? classes["type-btn-prime"] : ""
                        }`}
                        onClick={() => {
                          setMaValue("maType", "Prime");
                          setMaValue("batchNo", "");
                          setMaValue("maNumber", "");
                          setMaValue("gsm", "");
                          setMaValue("balanceSets", "");
                          setMaValue("currentSet", "");
                          setMaNumberOptions([]);
                          fetchMaBatchOptions();
                        }}
                      >
                        Prime
                      </button>
                      <button
                        type="button"
                        className={`${classes["type-btn"]} ${
                          currentMaType === "Mix" ? classes["type-btn-mix"] : ""
                        }`}
                        onClick={() => {
                          setMaValue("maType", "Mix");
                          setMaValue("batchNo", "");
                          setMaValue("maNumber", "");
                          setMaValue("gsm", "");
                          setMaValue("balanceSets", "");
                          setMaValue("currentSet", "");
                          fetchMixMaOptions();
                        }}
                      >
                        Mix
                      </button>
                    </div>

                    <div className={classes["form-group-custom"]}>
                      <label>Scan Roll</label>
                      <input
                        type="text"
                        value={selectedRoll || ""}
                        readOnly
                        className={classes["input-custom"]}
                      />
                    </div>

                    <div className={currentMaType === "Prime" ? classes["form-grid-3"] : classes["form-grid-2"]}>
                      {currentMaType === "Prime" && (
                        <div className={classes["form-group-custom"]}>
                          <label>
                            Lot No <span className={classes["required-star"]}>*</span>
                          </label>
                          <select
                            {...registerMa("batchNo", {
                              required: currentMaType === "Prime" ? "Lot No is required" : false,
                            })}
                            className={classes["select-custom"]}
                          >
                            <option value="">Select Lot No</option>
                            {maBatchOptions.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          {errorsMa.batchNo && (
                            <span className={classes["error-text"]}>{errorsMa.batchNo.message}</span>
                          )}
                        </div>
                      )}

                      <div className={classes["form-group-custom"]}>
                        <label>
                          {currentMaType === "Prime" ? "MA Prime Number" : "MA Mix Number"}{" "}
                          <span className={classes["required-star"]}>*</span>
                        </label>
                        <select
                          {...registerMa("maNumber", { required: "MA Number is required" })}
                          className={classes["select-custom"]}
                        >
                          <option value="">Select MA Number</option>
                          {maNumberOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {errorsMa.maNumber && (
                          <span className={classes["error-text"]}>{errorsMa.maNumber.message}</span>
                        )}
                      </div>

                      <div className={classes["form-group-custom"]}>
                        <label>Balance Sets</label>
                        <input
                          type="text"
                          disabled
                          {...registerMa("balanceSets")}
                          className={`${classes["input-custom"]} ${classes["input-disabled"]}`}
                        />
                      </div>
                    </div>

                    <div className={classes["form-grid-3"]}>
                      <div className={classes["form-group-custom"]}>
                        <label>GSM</label>
                        <input
                          type="text"
                          disabled
                          {...registerMa("gsm")}
                          className={`${classes["input-custom"]} ${classes["input-disabled"]}`}
                        />
                      </div>

                      <div className={classes["form-group-custom"]}>
                        <label>
                          Assigned Set <span className={classes["required-star"]}>*</span>
                        </label>
                        <input
                          type="number"
                          min="1"
                          {...registerMa("currentSet", { required: "Assigned Set is required" })}
                          className={classes["input-custom"]}
                        />
                        {errorsMa.currentSet && (
                          <span className={classes["error-text"]}>{errorsMa.currentSet.message}</span>
                        )}
                      </div>

                      <div className={classes["form-group-custom"]}>
                        <label>
                          Speed <span className={classes["required-star"]}>*</span>
                        </label>
                        <input
                          type="text"
                          {...registerMa("speed", { required: "Speed is required" })}
                          className={classes["input-custom"]}
                        />
                        {errorsMa.speed && (
                          <span className={classes["error-text"]}>{errorsMa.speed.message}</span>
                        )}
                      </div>
                    </div>

                    <div className={classes["form-grid-3"]}>
                      <div className={classes["form-group-custom"]}>
                        <label>
                          Theoretical Draw <span className={classes["required-star"]}>*</span>
                        </label>
                        <input
                          type="text"
                          {...registerMa("theoreticalDraw", { required: "Theoretical Draw is required" })}
                          className={classes["input-custom"]}
                        />
                        {errorsMa.theoreticalDraw && (
                          <span className={classes["error-text"]}>{errorsMa.theoreticalDraw.message}</span>
                        )}
                      </div>
                    </div>

                    <div className={classes["form-group-custom"]}>
                      <label>Shift</label>
                      <select
                        {...registerMa("shift")}
                        className={classes["select-custom"]}
                      >
                        <option value="A">Shift A</option>
                        <option value="B">Shift B</option>
                        <option value="C">Shift C</option>
                      </select>
                    </div>

                    <button type="submit" disabled={loading} className={classes["btn-submit-entry"]}>
                      {loading ? <FaSpinner className="fa-spin" /> : null}
                      {loading
                        ? selectedMaId
                          ? "Updating..."
                          : "Assigning..."
                        : selectedMaId
                        ? "Update MA Entry"
                        : "Assign MA Entry"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. Reject Configuration Mode Form */}
        {drawerMode === "rejectMode" && (
          <form onSubmit={handleRejectSubmitForm(onSubmitReject)} className={classes["production-form"]}>
            <div className={classes["form-grid"]} style={{ gridTemplateColumns: "1fr" }}>
              <div className={classes["form-group"]}>
                <label style={{ color: "#e03131", fontWeight: "bold" }}>
                  Reject Type Category <span className={classes["required-star"]}>*</span>
                </label>
                <select
                  {...registerReject("rejectType", { required: "Category is required" })}
                >
                  <option value="GSM Variation">GSM Variation</option>
                  <option value="Wrinkles Defect">Wrinkles Defect</option>
                  <option value="Joint Roll Issue">Joint Roll Issue</option>
                  <option value="Tearing / Moisture Failure">Tearing / Moisture Failure</option>
                  <option value="Other Reasons">Other Reasons</option>
                </select>
                {errorsReject.rejectType && (
                  <span className={classes["error-text"]}>{errorsReject.rejectType.message}</span>
                )}
              </div>
              <div className={classes["form-group"]}>
                <label>
                  Remarks / Notes <span className={classes["required-star"]}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter rejection root cause reasoning..."
                  {...registerReject("rejectRemarks", { required: "Remarks are required" })}
                />
                {errorsReject.rejectRemarks && (
                  <span className={classes["error-text"]}>{errorsReject.rejectRemarks.message}</span>
                )}
              </div>
            </div>

            <div className={classes["form-actions"]} style={{ justifyContent: "flex-end", marginTop: "auto" }}>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  className={classes["btn-secondary"]}
                  onClick={() => setIsPanelOpen(false)}
                >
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

        {/* 4. Barcode View */}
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
              <button
                type="button"
                className={classes["btn-secondary"]}
                onClick={() => {
                  setIsPanelOpen(false);
                  setDrawerMode("production");
                }}
              >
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
                <FaPrint /> Print Barcode
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Batch Transfer Modal */}
      <BatchTransferModal
        isOpen={isBatchModalOpen}
        onClose={() => setIsBatchModalOpen(false)}
        batchOptions={batchOptions}
        initialSelected={selectedBatchNos}
        onApply={(updatedBatches) =>
          setProdValue("batchNos", updatedBatches, { shouldValidate: true })
        }
      />

      {/* Roll Card Breakdown Modal */}
      <RollCard
        data={rollCardData}
        open={rollCardOpen}
        onClose={() => setRollCardOpen(false)}
        onItemsChange={handleRollCardItemsChange}
      />

      {/* Confirmation Modal: Send to QC */}
      {qcModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              padding: "24px",
              width: "420px",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.2)",
            }}
          >
            <h3 style={{ margin: "0 0 12px 0", fontSize: "18px", color: "#1f2937" }}>
              Send Roll to QC Confirmation
            </h3>
            <p style={{ margin: "0 0 20px 0", color: "#4b5563", fontSize: "14px", lineHeight: "1.5" }}>
              Are you sure you want to send Roll{" "}
              <strong style={{ color: "#111827" }}>
                {rollToQc?.jumboNumber || rollToQc?.rollNo}
              </strong>{" "}
              to QC?
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <button
                type="button"
                className={classes["btn-secondary"]}
                disabled={qcSubmitting}
                onClick={() => {
                  setQcModalOpen(false);
                  setRollToQc(null);
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className={classes["btn-primary"]}
                style={{ backgroundColor: "#2563eb", borderColor: "#2563eb" }}
                disabled={qcSubmitting}
                onClick={handleConfirmSendToQc}
              >
                {qcSubmitting ? <FaSpinner className="fa-spin" /> : null}
                {qcSubmitting ? " Sending..." : "Yes, Send to QC"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JumboSearch;