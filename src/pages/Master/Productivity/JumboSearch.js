import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import classes from "./jumbo.module.css";
import { useSelector, useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import useFetch from "use-http";
import ViewRollItemMode from "./ViewRollItemMode";
import DeckleRearrangeModal from "./DeckleRearrangeModal";
import JumboQcDecisionModal from "./JumboQcDecisionModal";
import Barcode from "react-barcode";
import { useReactToPrint } from "react-to-print";
import { Barcode as StickerBarcode, REEL } from "./stickerShared";
import RollWeightPopup from "./PopUp/RollWeightPopup";
import { FiClock, FiInfo, FiMessageSquare, FiSliders } from "react-icons/fi";
import {
  FaPrint,
  FaSpinner,
  FaTimesCircle,
  FaEdit,
  FaPaperPlane,
  FaEllipsisV,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import {
  FiSearch,
  FiX,
  FiCheckCircle,
  FiPlus,
  FiFileText,
  FiTrash2,
  FiLayers,
  FiEye,
  FiEyeOff,
  FiEdit,
  FiRotateCcw,
} from "react-icons/fi";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import BatchTransferModal from "./BatchTransferModal";
import RollCard from "./RollCard";
import DataTable from "./DataTable";
import RollSticker, { printRollSticker } from "./RollSticker";
// import companyLogo from "../../../images/Srinidhi.jpg";
import { generateToken } from "../../../Components/GenerateToken";
import DefectPopup from "./PopUp/DefectPopup";
import ProductionEditForm from "./ProductionEditForm";
import AssignMAMode from "./AssignMAMode";
import RejectConfigurationForm from "./RejectConfigurationForm";
import BarcodeView from "./BarcodeView";
import AssignMachineModal from "./AssignMachineModal";
import CreateMaPopup from "./PopUp/CreateMaPopup";

const DARK_BG = "#1b2534";
const DARK_BG_HOVER = "#26334a";
const DARK_BORDER = "#2f3c52";

const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const companyLogo = `${process.env.PUBLIC_URL}/sreepathylogo.jpg`;

const fmtDate = (v) => {
  if (!v) return "-";
  const s = String(v).trim();
  if (/^\d{2}\/\d{2}\/\d{4}/.test(s)) return s.substring(0, 10); // already dd/mm/yyyy
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); // yyyy-mm-dd or ISO
  if (m) return `${m[3]}/${m[2]}/${m[1]}`;
  const d = new Date(s);
  if (isNaN(d.getTime())) return s;
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
};

const FiRollCard = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="4" y="3" width="16" height="18" rx="2"></rect>
    <line x1="8" y1="8" x2="16" y2="8"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
    <line x1="8" y1="16" x2="12" y2="16"></line>
  </svg>
);

const FiScale = ({ size = 16, color = "currentColor" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 2h12" />
    <path d="M6 2v4" />
    <path d="M18 2v4" />
    <path d="M4 6h16" />
    <path d="M5 6l-3 6a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3L6 6" />
    <path d="M19 6l-3 6a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3l-3-6" />
    <path d="M12 6v16" />
    <path d="M8 22h8" />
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

const stripBatchLabel = (val) => String(val ?? "").replace(/^batch-/i, "");

const getNumericSetNumber = (record) => {
  const rawSetNo = record?.setNo ?? record?.set?.setNo ?? record?.setNumberStr;

  const match = String(rawSetNo ?? "").match(/\d+/);

  return match ? Number(match[0]) : Number.MAX_SAFE_INTEGER;
};

const arrangeRewindRollCards = (records) => {
  if (!Array.isArray(records) || records.length === 0) {
    return [];
  }

  // 1. Sort all sets in ascending numerical order.
  const orderedRecords = records
    .map((record, index) => ({
      record,
      originalIndex: index,
    }))
    .sort((a, b) => {
      const setDifference =
        getNumericSetNumber(a.record) - getNumericSetNumber(b.record);

      // Preserve original order when set numbers are equal.
      return setDifference !== 0
        ? setDifference
        : a.originalIndex - b.originalIndex;
    })
    .map((item) => item.record);

  // 2. Find the set whose mapStatusId is 100.
  const rewindIndex = orderedRecords.findIndex(
    (record) => Number(record.mapStatusId ?? record.statusId) === 100,
  );

  // 3. If no set has status 100, keep the normal ascending order.
  if (rewindIndex <= 0) {
    return orderedRecords;
  }

  // 4. Rotate: status-100 set first, followed by the remaining sets.
  return [
    ...orderedRecords.slice(rewindIndex),
    ...orderedRecords.slice(0, rewindIndex),
  ];
};

const JumboSearch = () => {
  const initialMaForm = {
    maType: "Prime",
    batchNo: "",
    product: "",
    maNumber: "",
    balanceSets: "",
    gsm: "",
    currentSet: "",
    // speed: "",
    // theoreticalDraw: "",
    shift: "A",
  };

  const labelStyle = {
    display: "block",
    minHeight: "34px",
    lineHeight: "17px",
  };

  const dispatch = useDispatch();
  const { get, post, loading, response } = useFetch(api, {
    cachePolicy: "no-cache",
  });
  const activityId = useSelector((state) => state.sideBar?.activityId);
  const isViewOnly = [295, 296].includes(Number(activityId));
  const [data, setData] = useState([]);
  const [batchOptions, setBatchOptions] = useState([]);
  const [productOptions, setProductOptions] = useState([]);
  const [gsmOptions, setGsmOptions] = useState([]);
  const [maBatchOptions, setMaBatchOptions] = useState([]);
  const [maNumberOptions, setMaNumberOptions] = useState([]);
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production");
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [savedRollInfo, setSavedRollInfo] = useState(null);

  const [showMaForm, setShowMaForm] = useState(true);
  const [selectedMaId, setSelectedMaId] = useState(null);
  const [isEditingMa, setIsEditingMa] = useState(false);
  const [assignedMaRecords, setAssignedMaRecords] = useState([]);

  const [isWeightOpen, setIsWeightOpen] = useState(false);
  const [popupJumbo, setPopupJumbo] = useState(null);

  const [rollItemWeights, setRollItemWeights] = useState([]);
  const [weightLoading, setWeightLoading] = useState(false);

  const [weightActionLoadingId, setWeightActionLoadingId] = useState(null);

  const [selectedRollWghtId, setSelectedRollWghtId] = useState(null);

  const [editingSequenceId, setEditingSequenceId] = useState(null);
  const [sequenceDraft, setSequenceDraft] = useState("");
  const [sequenceSaving, setSequenceSaving] = useState(false);
  const [isDefectPopupOpen, setIsDefectPopupOpen] = useState(false);

  const [rollDefects, setRollDefects] = useState([]);

  const isPopulatingEditForm = useRef(false);

  const [qcModalOpen, setQcModalOpen] = useState(false);
  const [rollToQc, setRollToQc] = useState(null);
  const [qcSubmitting, setQcSubmitting] = useState(false);

  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);
  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);
  const [rollCardRecords, setRollCardRecords] = useState([]);
  const [selectedChildReelMaId, setSelectedChildReelMaId] = useState(null);
  const [selectedChildReelMa, setSelectedChildReelMa] = useState(null);

  const [activeMenuItem, setActiveMenuItem] = useState(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

  const [maFormData, setMaFormData] = useState(initialMaForm);
  const [maDetailsOpen, setMaDetailsOpen] = useState(false);
  const [maPage, setMaPage] = useState(0);
  const [deletingMaId, setDeletingMaId] = useState(null);

  // Send-to-Rewind uses one popup for machine selection and submission.
  const [machineOptions, setMachineOptions] = useState([]);
  const [selectedMachineId, setSelectedMachineId] = useState("");
  const [rollToRewind, setRollToRewind] = useState(null);
  const [rewindSubmitting, setRewindSubmitting] = useState(false);
  const [rollStickerData, setRollStickerData] = useState(null);
  const rollStickerRef = useRef(null);

  const [activeMaMenuItem, setActiveMaMenuItem] = useState(null);
  const [maMenuPos, setMaMenuPos] = useState({ top: 0, left: 0 });

  // Deckle popup states
  const [decklePopup, setDecklePopup] = useState({
    isOpen: false,
    recordId: null,
    deckleStr: "",
  });
  const [deckleSaving, setDeckleSaving] = useState(false);

  const [qcDecisionModal, setQcDecisionModal] = useState({
    open: false,
    jumboId: null,
    statusName: "",
    defectType: "",
    remarks: "",
    avgGsm: "",
    avgCaliper: "",
    brightness: "",
    noOfHole: "",
    qcBulk: "",
  });

  const maMenuRef = useRef(null);
  const plantId = "1";
  const menuRef = useRef(null);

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
      shift: "A",
      startTime: "",
      endTime: "",
      aWeight: "",
      deckleWidth: "",
      remarks: "",
      sequenceNo: "",
      batchNos: [],
    },
  });
  const activityTittle = useSelector((state) => state.sideBar?.activityTittle);
  const selectedBatchNos = watchProd("batchNos") || [];
  const [maType, setMaType] = useState("Prime");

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

  const [typeGsmOptions, setTypeGsmOptions] = useState([]);

  const fetchGsmByType = async (type) => {
    try {
      const res = await post("/product-catalog/gsm-options", { type });
      setTypeGsmOptions(Array.isArray(res) ? res.map(String) : []);
    } catch (err) {
      console.error("Failed to load GSM options:", err);
      setTypeGsmOptions([]);
    }
  };

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      }),
    );
  };

  const handleViewQcDetails = (rec) => {
    setQcDecisionModal({
      open: true,
      jumboId: rec.jumboId,

      statusName:
        rec.qcStatusMaster?.statusName ||
        rec.qcStatusName ||
        rec.qcStatus ||
        "-",

      defectType:
        rec.defectTypeMaster?.statusName ||
        rec.defectTypeName ||
        rec.defectType ||
        (rec.defectTypeId != null ? String(rec.defectTypeId) : ""),

      remarks: rec.qcRemarks ?? "",
      avgGsm: rec.avgGsm ?? "",
      avgCaliper: rec.avgCaliper ?? "",
      brightness: rec.brightness ?? "",
      noOfHole: rec.noOfHole ?? "",
      qcBulk: rec.qcBulk ?? "",
    });
  };
  const handleCancelQcDecision = () => {
    setQcDecisionModal({
      open: false,
      jumboId: null,
      statusName: "",
      defectType: "",
      remarks: "",
      avgGsm: "",
      avgCaliper: "",
      brightness: "",
      noOfHole: "",
      qcBulk: "",
    });
  };
  const fetchJumboRolls = async () => {
    try {
      const rollStatusIdList =
        Number(activityId) == 296
          ? [81]
          : Number(activityId) == 229
            ? [96]
            : [];
      const res = await post("/jumbo/search", {
        _t: Date.now(),
        plantId: plantId,
        rollStatusIdList: rollStatusIdList,
        random: generateToken(),
      });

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
        shedItemStatusIdList: [55, 56, 57],
        plantId: plantId,
        random: generateToken(),
      });

      const options = Array.isArray(res) ? res : res?.data || [];
      setBatchOptions(options);
      return options;
    } catch (err) {
      console.error("Failed to load batch options:", err);
      setBatchOptions([]);
      return [];
    }
  };

  const fetchRollDefects = useCallback(
    async (jumboId) => {
      if (!jumboId) {
        setRollDefects([]);
        return;
      }
      try {
        const res = await get(
          `/rolldefects/by-jumbo/${jumboId}?_t=${Date.now()}`,
        );
        if (Array.isArray(res)) {
          setRollDefects(res);
        } else if (Array.isArray(res?.data)) {
          setRollDefects(res.data);
        } else {
          setRollDefects([]);
        }
      } catch (err) {
        console.error("Failed to load defects for line:", err);
        setRollDefects([]);
      }
    },
    [get],
  );

  const fetchRollItemWeights = useCallback(
    async (jumboId) => {
      if (!jumboId) {
        setRollItemWeights([]);
        return [];
      }

      setWeightLoading(true);

      try {
        const res = await get(
          `/rollitemweight/by-jumbo/${jumboId}?_t=${Date.now()}`,
        );

        let list = [];

        if (Array.isArray(res)) {
          list = res;
        } else if (Array.isArray(res?.data)) {
          list = res.data;
        } else if (Array.isArray(res?.result)) {
          list = res.result;
        } else if (Array.isArray(res?.data?.data)) {
          list = res.data.data;
        }

        setRollItemWeights(list);
        return list;
      } catch (err) {
        console.error("Failed to load roll item weights:", err);
        setRollItemWeights([]);

        showAlert("Failed to load weight details.", "danger");
        return [];
      } finally {
        setWeightLoading(false);
      }
    },
    [get],
  );

  const mapMaItemsFromRoll = (rollNumber, roll, items) =>
    (items || []).map((it) => ({
      id: it.jumboItemId,
      jumboId: roll?.jumboId,
      rollNo: rollNumber,
      deckle: it.deckle || "",
      maNumber: it.manufacturingAdviceNo,
      maType: it.maType || "Prime",
      product: it.product || it.quality || "",
      batchNo: it.batchNo || "",
      gsm: it.gsm || "",
      currentSet: it.assignedSet != null ? String(it.assignedSet) : "",
      // speed: it.speed || "",
      // theoreticalDraw: it.theoreticalDraw || "",
      shift: roll?.shift || "A",
      parentRollNo: rollNumber,
      rollItemStatusId: it.rollItemStatusId,
      lotNo: it.lotNo || "",
      quality: it.quality || "",
      dCom: it.dCom || "",
      idOd: it.idOd || "",
      rate: it.rate || 0,
      calWeight: it.calWeight != null ? Number(it.calWeight).toFixed(3) : "-",
      fromLength:
        it.fromLength != null ? Number(it.fromLength).toFixed(2) : "-",
      toLength: it.toLength != null ? Number(it.toLength).toFixed(2) : "-",
      rowAlignNo: it.rowAlignNo,
      cuttingOrder: it.cuttingOrder,
      set: it.set || {
        setNo: it.assignedSet,
        // lengthSetPoint: it.lengthSetPoint || 0,
        weight: it.weight || 0,
        oDia: it.oDia || "",
        length: it.length || "",
      },
      rewoundWeight: it.rewoundWeight || 0,
      trimWeight: it.trimWeight || 0,
      repulpWeight: it.repulpWeight || 0,
      totalWeight: it.totalWeight || 0,
      remarks: it.remarks || "",
      sequenceNo: it.sequenceNo || "",
      items: it.rollCardItems || [],
      childReels: it.childReels || [],
    }));
  const handleSaveDeckleOrder = async (newDeckleStr) => {
    if (!decklePopup.recordId) return;
    setDeckleSaving(true);
    try {
      const res = await post("/jumbo/update-item-deckle", {
        jumboItemId: decklePopup.recordId,
        deckle: newDeckleStr,
      });

      if (res === true || res === "true" || res.status === 1) {
        showAlert("Deckle rearranged successfully", "success");
        setAssignedMaRecords((prev) =>
          prev.map((rec) =>
            rec.id === decklePopup.recordId
              ? { ...rec, deckle: newDeckleStr }
              : rec,
          ),
        );
        setDecklePopup({ isOpen: false, recordId: null, deckleStr: "" });
      } else {
        showAlert("Failed to update deckle order", "danger");
      }
    } catch (err) {
      console.error("Error updating deckle:", err);
      showAlert("An error occurred while updating deckle", "danger");
    } finally {
      setDeckleSaving(false);
    }
  };

  const handleDeleteMaRow = async (e, rec) => {
    if (e) e.stopPropagation();

    if (!rec || !rec.id) {
      showAlert("Jumbo Roll Item ID is missing.", "danger");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete MA ${rec.maNumber} from Roll ${selectedRoll}?`,
    );

    if (!confirmed) return;

    const jumboId = rec.jumboId;

    if (!jumboId) {
      showAlert("Jumbo Roll ID is missing.", "danger");
      return;
    }

    setDeletingMaId(rec.id);

    try {
      const result = await post("/jumbo/delete-assigned-ma", {
        jumboItemId: Number(rec.id),
      });

      if (result !== true && result !== "true") {
        showAlert(
          typeof result === "string" && result.trim()
            ? result
            : "Failed to delete the MA assignment.",
          "danger",
        );
        return;
      }

      // Refresh all three data sources.
      await refreshAfterWeightAction(jumboId);

      showAlert("MA assignment deleted successfully.", "success");

      if (String(selectedMaId) === String(rec.id)) {
        setSelectedMaId(null);
        setIsEditingMa(false);
        setMaFormData(initialMaForm);
        setMaNumberOptions([]);
      }

      await fetchBatchOptions();
      await fetchMaBatchOptions();

      if (maType === "Mix") {
        await fetchMixMaOptions();
      } else if (maFormData.batchNo) {
        await fetchMaNumbersByProduct(maFormData.product);
      }
    } catch (err) {
      console.error("Failed to delete MA assignment:", err);

      showAlert(
        err?.data?.message ||
          (typeof err?.data === "string" ? err.data : null) ||
          err?.message ||
          "An error occurred while deleting the MA assignment.",
        "danger",
      );
    } finally {
      setDeletingMaId(null);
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
        ? (item.value ??
          item.batchNo ??
          item.batchNumber ??
          item.batch ??
          item.code ??
          item.id)
        : (item.value ??
          item.maNumber ??
          item.manufacturingAdviceNo ??
          item.manufacturingAdviceNumber ??
          item.maNo ??
          item.code ??
          item.id);

    const label =
      type === "batch"
        ? (item.label ??
          item.batchNo ??
          item.batchNumber ??
          item.batch ??
          item.name ??
          item.code ??
          value)
        : (item.label ??
          item.maNumber ??
          item.manufacturingAdviceNo ??
          item.manufacturingAdviceNumber ??
          item.maNo ??
          item.name ??
          item.code ??
          value);

    if (value === null || value === undefined || value === "") return null;
    return {
      label: String(label),
      value: String(value),
      consigneeName: item.consigneeName || "",
      ccMinDate: item.ccMinDate || "",
    };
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
        shedItemStatusIdList: [55, 56, 57],
        plantId: plantId,
        random: generateToken(),
      });
      const rawOptions = extractApiArray(res);
      let options = rawOptions
        .map((item) => normalizeOption(item, "batch"))
        .filter(Boolean);

      const batchToPreserve = String(preserveBatchNo || "").trim();
      if (
        batchToPreserve &&
        !options.some((opt) => String(opt.value) === batchToPreserve)
      ) {
        options = [
          { label: batchToPreserve, value: batchToPreserve },
          ...options,
        ];
      }

      setMaBatchOptions(options);
      return options;
    } catch (err) {
      console.error("Failed to load MA batch options:", err);
      setMaBatchOptions([]);
      return [];
    }
  };

  const fetchMachineOptions = async () => {
    try {
      const res = await post("/statusMaster/loadOptionsActive", {
        statusType: "JumboRoll",
        statusSubTypeList: ["RollMachine"],
        random: generateToken(),
      });
      const options = Array.isArray(res) ? res : res?.data || [];
      setMachineOptions(options);
      return options;
    } catch (err) {
      console.error("Failed to load machine options:", err);
      setMachineOptions([]);
      return [];
    }
  };

  useEffect(() => {
    if (Number(activityId) === 296) {
      fetchMachineOptions();
    }
  }, [activityId]);

  const handleStartSequenceEdit = (e, rec) => {
    e.stopPropagation();
    setEditingSequenceId(rec.id);
    setSequenceDraft(
      rec.sequenceNo !== null && rec.sequenceNo !== undefined
        ? String(rec.sequenceNo)
        : "",
    );
  };

  const handleCancelSequenceEdit = (e) => {
    if (e) e.stopPropagation();
    setEditingSequenceId(null);
    setSequenceDraft("");
  };

  const handleSaveSequence = async (e, rec) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (sequenceSaving) return;

    const newSequenceNo = Number(sequenceDraft.trim());
    if (
      sequenceDraft.trim() === "" ||
      !Number.isInteger(newSequenceNo) ||
      newSequenceNo <= 0
    ) {
      showAlert(
        "Please enter a valid positive whole sequence number.",
        "danger",
      );
      return;
    }

    setSequenceSaving(true);
    try {
      const res = await post("/jumbo/update-roll-item-sequence", {
        jumboItemId: Number(rec.id),
        sequenceNo: newSequenceNo,
      });

      if (res !== true) {
        showAlert(
          typeof res === "string" ? res : "Failed to update sequence number.",
          "danger",
        );
        return;
      }

      showAlert("Sequence number updated successfully.", "success");
      setEditingSequenceId(null);
      setSequenceDraft("");

      const freshRolls = await fetchJumboRolls();
      const updatedRoll = freshRolls.find(
        (roll) => (roll.jumboNumber || roll.rollNo) === selectedRoll,
      );

      if (updatedRoll && Array.isArray(updatedRoll.items)) {
        setAssignedMaRecords(
          mapMaItemsFromRoll(selectedRoll, updatedRoll, updatedRoll.items),
        );
      }
    } catch (err) {
      console.error("Failed to update sequence number:", err);
      showAlert("Failed to update sequence number.", "danger");
    } finally {
      setSequenceSaving(false);
    }
  };

  const fetchMaNumbersByProduct = async (product, gsm) => {
    const selectedProduct = String(product || "").trim();

    if (!selectedProduct) {
      setMaNumberOptions([]);
      return [];
    }

    try {
      const res = await post("/jumbo/loadOption/ma-numbers", {
        shedItemStatusIdList: [59, 60],
        product: selectedProduct,
        gsm: String(gsm ?? "").trim() || null,
        plantId: Number(plantId),
        random: generateToken(),
      });

      const rawOptions = extractApiArray(res);

      const options = rawOptions
        .map((item) => normalizeOption(item, "ma"))
        .filter(Boolean);

      setMaNumberOptions(options);

      return options;
    } catch (err) {
      console.error("Failed to load MA numbers for product:", err);
      setMaNumberOptions([]);
      return [];
    }
  };

  const handleAddWeightRow = async (weightRow) => {
    const itemType = String(weightRow?.itemType || "")
      .trim()
      .toLowerCase();

    // Only Prime and Mix rows should trigger the MA form.
    if (itemType !== "prime" && itemType !== "mix") {
      setSelectedRollWghtId(null);
      return;
    }

    // Validate the selected weight row primary key.
    if (weightRow?.rollWghtId == null) {
      showAlert(
        "Weight row ID is missing. Please reload the weight details.",
        "danger",
      );
      return;
    }

    // Store the selected RollItemWeight primary key.
    setSelectedRollWghtId(Number(weightRow.rollWghtId));

    setShowMaForm(true);
    setSelectedMaId(null);
    setIsEditingMa(false);
    setMaNumberOptions([]);

    isPopulatingEditForm.current = false;

    if (itemType === "prime") {
      const product = String(weightRow.product || "").trim();

      if (!product) {
        showAlert("Product is missing in the selected weight row.", "danger");
        return;
      }

      setMaType("Prime");

      setMaFormData({
        ...initialMaForm,
        maType: "Prime",
        batchNo: "",
        product,
        rowProduct: product,
        rowGsm: String(weightRow.gsm ?? "").trim(),
      });

      await fetchMaNumbersByProduct(product, weightRow.gsm);
    } else {
      setMaType("Mix");

      setMaFormData({
        ...initialMaForm,
        maType: "Mix",
        batchNo: "",
        product: "",
        rowProduct: String(weightRow.product || "Mix Product").trim(),
        rowGsm: String(weightRow.gsm ?? "").trim(),
      });

      await fetchMixMaOptions();
    }
  };

  // =====================================================
  // REFRESH ASSIGN MA DATA AFTER WEIGHT ACTION
  // =====================================================
  const refreshAfterWeightAction = async (jumboId) => {
    // Refresh Jumbo Roll list.
    const freshRolls = await fetchJumboRolls();

    // Find the updated Jumbo Roll using jumboId.
    const updatedRoll = freshRolls.find(
      (roll) => Number(roll.jumboId) === Number(jumboId),
    );

    // Refresh Assigned MA Summary.
    if (updatedRoll) {
      setAssignedMaRecords(
        mapMaItemsFromRoll(selectedRoll, updatedRoll, updatedRoll.items || []),
      );
    } else {
      setAssignedMaRecords([]);
    }

    // Refresh Weight Details DataTable.
    await fetchRollItemWeights(jumboId);
    setSelectedRollWghtId(null);
    setSelectedMaId(null);
    setIsEditingMa(false);
    setMaNumberOptions([]);
    setMaFormData(initialMaForm);
  };

  // =====================================================
  // COMMON WEIGHT ACTION API FUNCTION
  // =====================================================
  const executeWeightRowAction = async (weightRow, actionType) => {
    if (weightActionLoadingId !== null) {
      return;
    }

    // Validate selected weight row.
    if (!weightRow || weightRow.rollWghtId == null) {
      showAlert(
        "Roll Weight ID is missing. Please reload weight details.",
        "danger",
      );
      return;
    }

    const rollWghtId = Number(weightRow.rollWghtId);

    if (!Number.isInteger(rollWghtId) || rollWghtId <= 0) {
      showAlert("Invalid Roll Weight ID.", "danger");
      return;
    }

    // Get Jumbo ID from selected weight row.
    const selectedRollData = data.find(
      (roll) => (roll.jumboNumber || roll.rollNo) === selectedRoll,
    );

    const jumboId = weightRow.jumboId || selectedRollData?.jumboId;

    if (!jumboId) {
      showAlert("Jumbo Roll ID is missing.", "danger");
      return;
    }

    // Determine API endpoint and confirmation message.
    const isCarryForward = actionType === "carryforward";

    const endpoint = isCarryForward
      ? `/jumbo/carryforward/${rollWghtId}`
      : `/jumbo/adjust-overallocation/${rollWghtId}`;

    const confirmationMessage = isCarryForward
      ? `Are you sure you want to carry forward the remaining length for Roll Weight ID ${rollWghtId}?`
      : `Are you sure you want to adjust the over-allocation for Roll Weight ID ${rollWghtId}?`;

    const successMessage = isCarryForward
      ? "Remaining length carried forward successfully."
      : "Over-allocation adjusted successfully.";

    const failureMessage = isCarryForward
      ? "Failed to carry forward remaining length."
      : "Failed to adjust over-allocation.";

    // Confirm before API call.
    if (!window.confirm(confirmationMessage)) {
      return;
    }

    setWeightActionLoadingId(rollWghtId);

    try {
      // Call the selected API without a request body.
      const result = await post(endpoint);

      if (result === true || result === "true") {
        showAlert(successMessage, "success");

        // Refresh Jumbo Roll and Weight Details.
        await refreshAfterWeightAction(jumboId);
      } else {
        const errorMessage =
          typeof result === "string" && result.trim()
            ? result
            : result?.message || failureMessage;

        showAlert(errorMessage, "danger");
      }
    } catch (err) {
      console.error(`Failed to execute ${actionType}:`, err);

      const errorMessage =
        (typeof err?.data === "string" && err.data.trim() ? err.data : null) ||
        err?.data?.message ||
        err?.message ||
        failureMessage;

      showAlert(errorMessage, "danger");
    } finally {
      setWeightActionLoadingId(null);
    }
  };

  // =====================================================
  // CARRY FORWARD HANDLER
  // =====================================================
  const handleCarryForwardWeightRow = async (weightRow) => {
    await executeWeightRowAction(weightRow, "carryforward");
  };

  // =====================================================
  // ADJUST OVER-ALLOCATION HANDLER
  // =====================================================
  const handleAdjustOverAllocationWeightRow = async (weightRow) => {
    await executeWeightRowAction(weightRow, "adjust-overallocation");
  };

  const fetchMixMaOptions = async () => {
    try {
      const res = await post("/jumboMixMa/loadOption", {
        mixStatusIdList: [62, 63],
        plantId: plantId,
      });
      const rawOptions = extractApiArray(res);
      const options = rawOptions
        .map((item) => normalizeOption(item, "ma"))
        .filter(Boolean);
      setMaNumberOptions(options);
      return options;
    } catch (err) {
      console.error("Failed to load Mix MA options:", err);
      setMaNumberOptions([]);
      return [];
    }
  };

  const [mixSlideRow, setMixSlideRow] = useState(null);
  const mixSavingRef = useRef(false);

  const handleSaveMixMa = async (d) => {
    if (mixSavingRef.current) return;
    mixSavingRef.current = true;
    try {
      const res = await post("/machineOrder/createManualMixMa", {
        ...d,
        plantId: Number(plantId),
      });
      if (!response.ok || !res?.maNo) {
        showAlert(
          typeof res === "string" && res ? res : "Failed to create Mix MA.",
          "danger",
        );
        return;
      }
      const row = mixSlideRow;
      setMixSlideRow(null);
      showAlert(`Mix MA ${res.maNo} created.`);
      await handleAddWeightRow(row);
      setMaFormData((prev) => ({ ...prev, maNumber: res.maNo }));
    } finally {
      mixSavingRef.current = false;
    }
  };

  // const handleCreateAndAssignMix = async ({
  //   weightRow,
  //   gsm,
  //   totalSets,
  //   assignedSet,
  //   shift,
  // }) => {
  //   const rollWghtId = Number(weightRow.rollWghtId);
  //   const jumboId =
  //     weightRow.jumboId ||
  //     data.find((r) => (r.jumboNumber || r.rollNo) === selectedRoll)?.jumboId;

  //   const created = await post("/jumboMixMa/create-manual", {
  //     rollWghtId,
  //     gsm,
  //     totalSets,
  //   });

  //   if (!response.ok || !created?.manufacturingAdviceNo) {
  //     showAlert(
  //       typeof created === "string" && created.trim()
  //         ? created
  //         : "Failed to create Mix MA.",
  //       "danger",
  //     );
  //     return false;
  //   }

  //   const result = await post("/jumbo/assign-ma", {
  //     activityId: Number(activityId),
  //     rollNo: selectedRoll,
  //     rollWghtId,
  //     batchNo: null,
  //     product: null,
  //     maNumber: created.manufacturingAdviceNo,
  //     maType: "Mix",
  //     assignedSet: Number(assignedSet),
  //     shift,
  //   });

  //   if (result === true) {
  //     showAlert(
  //       `Mix MA ${created.manufacturingAdviceNo} created and assigned.`,
  //     );
  //     await refreshAfterWeightAction(jumboId);
  //     return true;
  //   }

  //   const assignErr =
  //     typeof response.data === "string" && response.data.trim()
  //       ? response.data.trim()
  //       : "assigning failed.";
  //   showAlert(
  //     `Mix MA ${created.manufacturingAdviceNo} was created, but assign failed: ${assignErr}`,
  //     "danger",
  //   );
  //   await fetchMixMaOptions();
  //   return false;
  // };

  // const handleStartMixCreate = (row) => {
  //   setShowMaForm(true);
  //   setSelectedMaId(null);
  //   setIsEditingMa(false);
  //   setSelectedRollWghtId(Number(row.rollWghtId));
  // };

  const handleCompleteRewindClick = (e, item) => {
    if (e) e.stopPropagation();
    const rollNumber = item.jumboNumber || item.rollNo;
    setSelectedRoll(rollNumber);
    setAssignedMaRecords(
      Array.isArray(item.items) && item.items.length > 0
        ? mapMaItemsFromRoll(rollNumber, item, item.items)
        : [],
    );

    // Clear out forms/selections and open the new drawer mode
    setMaType("Prime");
    setMaFormData(initialMaForm);
    setSelectedMaId(null);
    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);

    setDrawerMode("viewRollItem");
    setIsPanelOpen(true);
    setActiveMenuItem(null);
  };

  const fetchMaDetails = async (maNo, product, type, isEditMode = false) => {
    if (!maNo) {
      setMaFormData((prev) => ({
        ...prev,
        gsm: "",
        balanceSets: "",
        currentSet: "",
      }));
      return;
    }

    try {
      const endpoint =
        type === "Prime" ? "/jumboSchedule/ma-details" : "/jumboMixMa/details";

      const payload =
        type === "Prime"
          ? {
              shedItemStatusIdList: [59, 60],
              product: product || "",
              manufacturingAdviceNo: maNo,
              plantId: Number(plantId),
              random: generateToken(),
            }
          : {
              manufacturingAdviceNo: maNo,
              mixStatusIdList: [62, 63],
              plantId: Number(plantId),
              random: generateToken(),
            };

      const res = await post(endpoint, payload);

      if (res) {
        const gsmVal = res.gsm || "N/A";

        const resolvedBalSets =
          res.balSets != null ? res.balSets : (res.totalSets ?? 0);

        const balSetsVal = String(resolvedBalSets);

        setMaFormData((prev) => ({
          ...prev,
          gsm: isEditMode && !res.gsm ? prev.gsm : gsmVal,
          balanceSets: balSetsVal,
          currentSet: isEditMode ? prev.currentSet : balSetsVal,
        }));
      }
    } catch (err) {
      console.error("Failed to load MA details:", err);

      setMaFormData((prev) => ({
        ...prev,
        gsm: isEditMode ? prev.gsm : "N/A",
        balanceSets: "0",
        currentSet: isEditMode ? prev.currentSet : "0",
      }));
    }
  };
  useEffect(() => {
    if (drawerMode === "assignMA" && maFormData.maNumber) {
      if (isPopulatingEditForm.current) return;

      fetchMaDetails(
        maFormData.maNumber,
        maType === "Prime" ? maFormData.product : "",
        maType,
        false,
      );
    }
  }, [maFormData.maNumber, maFormData.product, maType, drawerMode]);

  const fetchProductLoadOptions = async () => {
    try {
      const res = await post("/jumboSchedule/product-load-option", {
        statusIdList: [56, 57],
        plantId: plantId,
        random: generateToken(),
      });
      const options = Array.isArray(res) ? res : res?.data || [];
      setProductOptions(options);
    } catch (err) {
      console.error("Failed to load product options:", err);
      setProductOptions([]);
    }
  };

  const fetchGsmLoadOptions = async () => {
    try {
      const res = await post("/jumboSchedule/gsm-load-option", {
        statusIdList: [56, 57],
        plantId: plantId,
        random: generateToken(),
      });
      const options = Array.isArray(res) ? res : res?.data || [];
      setGsmOptions(options);
    } catch (err) {
      console.error("Failed to load GSM options:", err);
      setGsmOptions([]);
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
    setRollCardData(null);
    setRollCardRecords([]);
    setSelectedMaRecordId(null);
    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);
    fetchJumboRolls();
  }, [activityId]);

  useEffect(() => {
    fetchBatchOptions();
    fetchProductLoadOptions();
    fetchGsmLoadOptions();
  }, []);

  const getItemKey = (item) => item?.jumboId ?? item?.rollNo;

  const handleToggleActionMenu = (e, item) => {
    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();

    setActiveMenuItem((prev) => {
      const isSame = prev && getItemKey(prev) === getItemKey(item);

      if (isSame) return null;

      const menuWidth = 190;
      const menuHeight = 200;
      const gap = 6;
      const padding = 8;

      // Horizontal positioning
      let left = rect.right - menuWidth;

      if (left < padding) {
        left = rect.left;
      }

      left = Math.min(left, window.innerWidth - menuWidth - padding);

      // Vertical positioning
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      let top;

      if (spaceBelow >= menuHeight + gap) {
        // Enough space below
        top = rect.bottom + gap;
      } else if (spaceAbove >= menuHeight + gap) {
        // Open upwards for the last rows
        top = rect.top - menuHeight - gap;
      } else {
        // Use the available viewport space
        top = Math.max(
          padding,
          Math.min(
            rect.bottom + gap,
            window.innerHeight - menuHeight - padding,
          ),
        );
      }

      setMenuPos({ top, left });

      return item;
    });
  };

  useEffect(() => {
    if (!activeMenuItem) return;

    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setActiveMenuItem(null);
      }
    };
    const handleScrollOrResize = () => setActiveMenuItem(null);

    document.addEventListener("click", handleOutsideClick, true);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("click", handleOutsideClick, true);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [activeMenuItem]);

  const handleToggleMaActionMenu = (e, rec) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    setActiveMaMenuItem((prev) => {
      const isSame = prev && prev.id === rec.id;
      if (isSame) return null;
      let left = rect.right - 190;
      if (left < 8) left = rect.left;
      setMaMenuPos({ top: rect.bottom + 6, left });
      return rec;
    });
  };

  useEffect(() => {
    if (!activeMaMenuItem) return;
    const handleOutsideClick = (e) => {
      if (maMenuRef.current && !maMenuRef.current.contains(e.target)) {
        setActiveMaMenuItem(null);
      }
    };
    const handleScrollOrResize = () => setActiveMaMenuItem(null);

    document.addEventListener("click", handleOutsideClick, true);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("click", handleOutsideClick, true);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [activeMaMenuItem]);

  const handleOpenAddForm = () => {
    resetProd({
      jumboId: null,
      version: 0,
      rollNo: "",
      date: getTodayDateString(),
      shift: "A",
      startTime: "",
      endTime: "",
      aWeight: "",
      deckleWidth: "",
      remarks: "",
      sequenceNo: "",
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
      batches = item.batchNo
        .split(",")
        .map((b) => b.trim())
        .filter(Boolean);
    }

    resetProd({
      jumboId: item.jumboId,
      version: item.version ?? 0,
      rollNo: item.jumboNumber || item.rollNo || "",
      jumboDate: item.jumboDate ? String(item.jumboDate).substring(0, 10) : "",
      shift: item.shift || "A",
      startTime: item.startTime ? String(item.startTime).substring(0, 16) : "",
      endTime: item.endTime ? String(item.endTime).substring(0, 16) : "",
      aWeight: item.actWeightMt || item.aWeight || "",
      deckleWidth: item.deckleWidth || "",
      remarks: item.remarks || "",
      sequenceNo: item.sequenceNo || "",
      batchNos: batches,
    });

    setSelectedRoll(item.jumboNumber || item.rollNo || "");
    setSavedRollInfo(null);
    setDrawerMode("edit");
    setIsPanelOpen(true);
  };

  const resetMaSelection = () => {
    isPopulatingEditForm.current = false;
    setMaType("Prime");
    setMaFormData(initialMaForm);
    setMaNumberOptions([]);
    setSelectedRollWghtId(null);
    setSelectedMaId(null);
    setIsEditingMa(false);
    setMaDetailsOpen(false);
  };

  const handleAssignMaClick = (e, item) => {
    if (e) e.stopPropagation();
    const rollNumber = item.jumboNumber || item.rollNo;
    const statusNum = Number(
      item.rollStatusId ?? item.statusMaster?.statusId ?? 0,
    );
    if (statusNum === 15 || item.status === "Rejected") return;

    setSelectedRoll(rollNumber);

    setAssignedMaRecords(
      Array.isArray(item.items) && item.items.length > 0
        ? mapMaItemsFromRoll(rollNumber, item, item.items)
        : [],
    );

    // Load weight details using jumboId
    setRollItemWeights([]);

    if (item.jumboId) {
      fetchRollItemWeights(item.jumboId);
    }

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

    if (item.jumboId) {
      fetchRollDefects(item.jumboId);
    }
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
        showAlert(
          `Roll ${rollNumber} has been successfully sent to QC`,
          "success",
        );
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
      rejectType:
        item.defectReason?.split(":")[0] || item.rejectType || "GSM Variation",
      rejectRemarks:
        item.defectReason?.split(":")[1]?.trim() || item.remarks || "",
    });
    setDrawerMode("rejectMode");
    setIsPanelOpen(true);
  };

  const onSubmitReject = async (formData) => {
    const targetItem = data.find(
      (row) => (row.jumboNumber || row.rollNo) === selectedRoll,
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
            ? {
                ...row,
                status: "Rejected",
                rejectType: formData.rejectType,
                remarks: formData.rejectRemarks,
              }
            : row,
        ),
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
            : row,
        ),
      );
    }
    showAlert("Status set to Prime OK");
  };

  const handleOpenSendToRewindModal = (e, item) => {
    if (e) e.stopPropagation();

    setRollToRewind(item);
    setSelectedMachineId(
      item?.rollMachineId != null ? String(item.rollMachineId) : "",
    );
  };

  const handleConfirmSendToRewind = async () => {
    if (!rollToRewind?.jumboId) {
      showAlert("Jumbo Roll ID is missing.", "danger");
      return;
    }

    if (!selectedMachineId) {
      showAlert("Please select a rewind machine.", "danger");
      return;
    }

    setRewindSubmitting(true);

    try {
      const payload = {
        jumboId: Number(rollToRewind.jumboId),
        rollMachineId: Number(selectedMachineId),
      };

      const res = await post("/jumbo/send-to-rewind", payload);

      if (res === true || res === "true") {
        showAlert(
          `Roll ${rollToRewind.jumboNumber || rollToRewind.rollNo} sent to Rewind successfully.`,
          "success",
        );
        setRollToRewind(null);
        setSelectedMachineId("");
        await fetchJumboRolls();
      } else {
        showAlert(
          typeof res === "string" && res.trim()
            ? res
            : "Failed to send Roll to Rewind.",
          "danger",
        );
      }
    } catch (err) {
      console.error("Error sending roll to Rewind:", err);
      showAlert(
        err?.data?.message ||
          (typeof err?.data === "string" ? err.data : null) ||
          err?.message ||
          "An error occurred while sending to Rewind.",
        "danger",
      );
    } finally {
      setRewindSubmitting(false);
    }
  };

  const handleRemoveBatchBadge = (batchToRemove) => {
    const updated = selectedBatchNos.filter((b) => b !== batchToRemove);
    setProdValue("batchNos", updated, { shouldValidate: true });
  };

  const onSubmitProduction = async (formData) => {
    /*  if (!selectedBatchNos || selectedBatchNos.length === 0) {
      showAlert("Please select at least one Batch Number", "danger");
      return;
    } */

    const payload = {
      jumboId: formData.jumboId,
      version: formData.version,
      rollNo: formData.rollNo,
      jumboDate: formData.jumboDate,
      shift: formData.shift,
      startTime: formData.startTime,
      endTime: formData.endTime,
      aWeight: formData.aWeight ? Number(formData.aWeight) : null,
      deckleWidth: formData.deckleWidth ? Number(formData.deckleWidth) : null,
      remarks: formData.remarks,
      batchNos: selectedBatchNos,
      // batchNo: selectedBatchNos.join(","),
      plantId: Number(plantId),
    };

    try {
      const res =
        drawerMode === "edit"
          ? await post("/jumbo/update-roll", payload)
          : await post("/jumbo/create-roll", payload);

      let result = res;
      if (typeof result === "string") {
        try {
          result = JSON.parse(result);
        } catch (error) {
          showAlert("The server returned an invalid response.", "danger");
          return;
        }
      }

      const resData = result?.retValues;
      if (resData?.status !== 1) {
        showAlert(resData?.message || "Failed to save Jumbo Roll.", "danger");
        return;
      }

      const savedRoll = resData.jumboRoll;
      const generatedNumber =
        savedRoll.jumboNumber || `JUMBO-${savedRoll.jumboId}`;

      showAlert(
        `Jumbo Roll ${generatedNumber} ${drawerMode === "edit" ? "updated" : "created"} successfully!`,
        "success",
      );

      setSavedRollInfo({
        ...savedRoll,
        rollNo: generatedNumber,
        qty: formData.aWeight,
      });

      setIsPanelOpen(false);
      await fetchJumboRolls();
      await fetchBatchOptions();
    } catch (error) {
      console.error("Error saving Jumbo Roll:", error);
      showAlert(
        "An unexpected error occurred while saving Jumbo Roll.",
        "danger",
      );
    }
  };

  const handleEditMaRow = async (e, rec) => {
    if (e) e.stopPropagation();

    isPopulatingEditForm.current = true;
    setIsEditingMa(true);
    setSelectedMaId(rec.id);

    const targetType = rec.maType || "Prime";

    setMaType(targetType);

    const existingProduct = String(rec.product || rec.quality || "").trim();

    const existingMaNumber = String(rec.maNumber || "").trim();

    setMaFormData({
      ...initialMaForm,
      maType: targetType,
      batchNo: "",
      product: targetType === "Prime" ? existingProduct : "",
      maNumber: existingMaNumber,
      gsm: rec.gsm ?? "",
      rowProduct: targetType === "Prime" ? existingProduct : "Mix Product",
      rowGsm: String(rec.gsm ?? "").trim(),
      currentSet: rec.currentSet ?? "",
      // speed: rec.speed ?? "",
      // theoreticalDraw: rec.theoreticalDraw ?? "",
      shift: rec.shift || "A",
    });

    setShowMaForm(true);

    try {
      if (targetType === "Prime") {
        const maNumbers = existingProduct
          ? await fetchMaNumbersByProduct(existingProduct, rec.gsm)
          : [];

        const finalMaOptions = [...maNumbers];

        if (
          existingMaNumber &&
          !finalMaOptions.some((opt) => String(opt.value) === existingMaNumber)
        ) {
          finalMaOptions.unshift({
            label: existingMaNumber,
            value: existingMaNumber,
          });
        }

        setMaNumberOptions(finalMaOptions);
      } else {
        const mixOptions = await fetchMixMaOptions();
        const finalMixOptions = [...mixOptions];

        if (
          existingMaNumber &&
          !finalMixOptions.some((opt) => String(opt.value) === existingMaNumber)
        ) {
          finalMixOptions.unshift({
            label: existingMaNumber,
            value: existingMaNumber,
          });
        }

        setMaNumberOptions(finalMixOptions);
      }

      await fetchMaDetails(existingMaNumber, existingProduct, targetType, true);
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

  const handlePrevRollCard = () => {
    if (!rollCardRecords.length) return;
    const currentIndex = rollCardRecords.findIndex(
      (rec) => rec.itemMapId === selectedMaRecordId,
    );
    const prevIndex =
      currentIndex <= 0 ? rollCardRecords.length - 1 : currentIndex - 1;
    const prevRecord = rollCardRecords[prevIndex];

    setSelectedMaRecordId(prevRecord.itemMapId);
    setRollCardData(prevRecord);
  };

  const handleNextRollCard = () => {
    if (!rollCardRecords.length) return;
    const currentIndex = rollCardRecords.findIndex(
      (rec) => rec.itemMapId === selectedMaRecordId,
    );
    const nextIndex =
      currentIndex === -1 ? 0 : (currentIndex + 1) % rollCardRecords.length;
    const nextRecord = rollCardRecords[nextIndex];

    setSelectedMaRecordId(nextRecord.itemMapId);
    setRollCardData(nextRecord);
  };

  const handleViewManageRollCard = async (item, e) => {
    if (e) e.stopPropagation();

    try {
      const res = await post("/jumbo/qc/get-by-jumbo-item", {
        jumboItemId: item.jumboItemId || item.id,
        jumboId: item.jumboId,
      });

      const list = Array.isArray(res) ? res : [];

      if (list.length === 0) {
        showAlert("No roll card details found for this roll", "warning");
        return;
      }

      // Map API response to RollCard data.
      const mappedRecords = list.map((mapItem) => ({
        itemMapId: mapItem.itemMapId,
        mapStatusId: mapItem.mapStatusId ?? mapItem.statusId,
        statusId: mapItem.statusId,

        jumboId: mapItem.jumboId,
        jumboItemId: mapItem.jumboItemId,

        setNo: mapItem.setNo,
        setNumberStr: mapItem.setNumberStr,

        parentRollNo: item.rollNo || item.jumboNumber,

        date: fmtDate(mapItem.date || item.date),
        time: mapItem.time || item.time,
        shift: mapItem.shift || item.shift,

        gsm: mapItem.gsm || item.gsm,
        dCom: mapItem.dcom || mapItem.dCom || "-",
        idOd: mapItem.idOd || "3/100",

        remarks: mapItem.remarks || item.remarks,
        jumboQcRemarks: mapItem.jumboQcRemarks || "N/A",
        qcRemarks: mapItem.qcRemarks || "",

        maNo: mapItem.maNo || mapItem.maNumber,
        lotNo: mapItem.lotNo || item.lotNo,
        quality: mapItem.quality || "GLD",

        rate: mapItem.rate || mapItem.deckleWidth || item.deckleWidth,

        fromLength:
          mapItem.fromLength != null
            ? Number(mapItem.fromLength).toFixed(2)
            : "-",

        toLength:
          mapItem.toLength != null ? Number(mapItem.toLength).toFixed(2) : "-",

        set: mapItem.set || {
          setNo: mapItem.setNo,
          lengthSetPoint: 2800.0,
          weight: mapItem.totalWeight || 0,
        },

        rewoundWeight: mapItem.rewoundWeight || mapItem.totalWeight || 0,
        trimWeight: mapItem.trimWeight || 0,
        repulpWeight: mapItem.repulpWeight || 0,
        totalWeight: mapItem.totalWeight || 0,

        items: mapItem.items || [],
        childReels: mapItem.childReels || [],
        defects: mapItem.defects || [],
      }));

      let displayRecords = mappedRecords;

      // Apply rewind ordering only for activities 229 and 296.
      if ([229, 296].includes(Number(activityId))) {
        displayRecords = arrangeRewindRollCards(mappedRecords);
      }

      // Store records in the final display order.
      setRollCardRecords(displayRecords);

      // Always open the first record in the final order.
      setRollCardData(displayRecords[0]);
      setSelectedMaRecordId(displayRecords[0].itemMapId);

      setRollCardOpen(true);
    } catch (err) {
      console.error("Failed to fetch roll card list:", err);
      showAlert("Error loading roll card details", "danger");
    }
  };

  const handleCompleteRewindMap = async (itemMapId) => {
    if (!itemMapId) return;
    try {
      const res = await post("/jumbo/rewind-completed", {
        itemMapId: Number(itemMapId),
      });
      if (res === true || res === "true") {
        showAlert("Rewind completed successfully", "success");
        const freshSetRows = await loadSetRows(assignedMaRecords);
        await handlePrintSet({ itemMapId: Number(itemMapId) }, freshSetRows);
        setRollCardOpen(false);
        setRollCardData(null);

        // Refresh the table and the view items drawer
        const freshRolls = await fetchJumboRolls();
        if (selectedRoll) {
          const updatedRoll = freshRolls.find(
            (r) => (r.jumboNumber || r.rollNo) === selectedRoll,
          );
          if (updatedRoll && Array.isArray(updatedRoll.items)) {
            setAssignedMaRecords(
              mapMaItemsFromRoll(selectedRoll, updatedRoll, updatedRoll.items),
            );
          }
        }
      } else {
        showAlert("Failed to complete rewind.", "danger");
      }
    } catch (err) {
      console.error("Error completing rewind:", err);
      showAlert("An error occurred while completing rewind", "danger");
    }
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
          : rec,
      ),
    );

    setRollCardOpen(false);
    setSelectedMaRecordId(null);
    setRollCardData(null);
  };

  const handleRollCardItemsChange = (updatedItems) => {
    if (!selectedMaRecordId) return;
    setAssignedMaRecords((prev) =>
      prev.map((rec) =>
        rec.id === selectedMaRecordId ? { ...rec, items: updatedItems } : rec,
      ),
    );
    setRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
  };

  const handleMaSubmit = async (e) => {
    e.preventDefault();

    const isEditing = Boolean(selectedMaId);

    const endpoint = isEditing ? "/jumbo/edit-assigned-ma" : "/jumbo/assign-ma";

    // A new MA assignment must be linked to a selected weight row.
    if (!isEditing && selectedRollWghtId == null) {
      showAlert(
        "Please select a weight row before assigning the MA.",
        "danger",
      );
      return;
    }

    const payload = {
      ...(isEditing && {
        jumboItemId: selectedMaId,
      }),

      activityId: Number(activityId),
      rollNo: selectedRoll,

      // Selected weight row primary key
      ...(!isEditing && {
        rollWghtId: Number(selectedRollWghtId),
      }),

      batchNo: null,

      product: maType === "Prime" ? maFormData.product : null,

      maNumber: maFormData.maNumber,
      maType,

      assignedSet: maFormData.currentSet ? Number(maFormData.currentSet) : 0,

      // speed: maFormData.speed,
      // theoreticalDraw: maFormData.theoreticalDraw,
      shift: maFormData.shift,
    };

    try {
      const result = await post(endpoint, payload);
      // console.log("called api ===>", endpoint);
      if (result === true) {
        showAlert(
          isEditing
            ? "MA assignment updated successfully"
            : "MA assigned successfully",
        );

        const freshRolls = await fetchJumboRolls();

        const updatedRoll = freshRolls.find(
          (r) => (r.jumboNumber || r.rollNo) === selectedRoll,
        );

        if (updatedRoll && Array.isArray(updatedRoll.items)) {
          setAssignedMaRecords(
            mapMaItemsFromRoll(selectedRoll, updatedRoll, updatedRoll.items),
          );
        }

        setMaNumberOptions([]);
        setMaFormData(initialMaForm);
        setSelectedMaId(null);
        setIsEditingMa(false);

        // Clear the selected weight row after successful assignment.
        setSelectedRollWghtId(null);
        await refreshAfterWeightAction(updatedRoll?.jumboId);
      } else {
        const errorMessage =
          typeof response.data === "string" && response.data.trim()
            ? response.data
            : `Failed to ${isEditing ? "update" : "assign"} MA number`;

        showAlert(errorMessage, "danger");
      }
    } catch (err) {
      console.error("Failed to save MA assignment:", err);

      showAlert(
        `An error occurred while ${
          isEditing ? "updating" : "assigning"
        } the MA assignment`,
        "danger",
      );
    }
  };

  const handlePrintRollSticker = (e, item) => {
    if (e) e.stopPropagation();
    if (!item) {
      showAlert("Roll information is not available.", "danger");
      return;
    }
    const stickerData = getRollStickerData(item);
    if (!stickerData.parentRollNo || stickerData.parentRollNo === "-") {
      showAlert("Roll number is not available.", "danger");
      return;
    }
    setRollStickerData(stickerData);
  };

  useEffect(() => {
    if (!rollStickerData) return;
    if (!rollStickerRef.current) return;

    const timer = setTimeout(() => {
      try {
        printRollSticker(rollStickerRef.current);
      } catch (error) {
        console.error("Failed to print Roll Sticker:", error);
        showAlert("Failed to print Roll Sticker.", "danger");
      } finally {
        setRollStickerData(null);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [rollStickerData]);

  const [setRows, setSetRows] = useState([]);

  const printAreaRef = useRef(null);
  const [printJob, setPrintJob] = useState(null);

  const handlePrintSet = async (rec, rowsOverride) => {
    const src = rowsOverride || setRows;
    const cache = {};
    let n = 0;
    const jobs = [];
    for (const r of [...src].sort(
      (a, b) => (Number(b.sequenceNo) || 0) - (Number(a.sequenceNo) || 0),
    )) {
      if (r.mapStatusId !== 101) continue;
      if (!cache[r.jumboItemId]) {
        const res = await post("/jumbo/child-reels", {
          jumboItemId: r.jumboItemId,
          random: generateToken(),
        });
        cache[r.jumboItemId] = Array.isArray(res) ? res : res?.data || [];
      }
      const reels = cache[r.jumboItemId]
        .filter((c) => Number(c.itemMapId) === Number(r.itemMapId))
        .sort((a, b) => a.rollChildId - b.rollChildId);
      reels.forEach((c) => {
        n++;
        if (r.itemMapId === rec.itemMapId) {
          const rowNo = r.rowAlignNo ?? c.rowAlignNo ?? "";
          const seq = String(n).padStart(3, "0");
          jobs.push({
            key: c.rollChildId,
            barcode:
              rowNo !== ""
                ? `${c.childRefNo}-${rowNo}-${seq}`
                : `${c.childRefNo}-${seq}`,
          });
        }
      });
    }
    if (!jobs.length) return showAlert("No child reels found.", "warning");
    setPrintJob(jobs);
  };

  const handlePrintStickers = useReactToPrint({
    contentRef: printAreaRef,
    documentTitle: "Reel Barcodes",
    pageStyle: `
    @page { size: 100mm 30mm; margin: 0; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    .print-page { width: 100mm; height: 29mm; overflow: hidden; page-break-after: always; break-after: page; }
    .print-page:last-child { page-break-after: auto; break-after: auto; }
    .print-page, .print-page * { visibility: visible !important; }
  `,
    onAfterPrint: () => setPrintJob(null),
  });

  useEffect(() => {
    if (printJob?.length) handlePrintStickers();
  }, [printJob]);

  const loadSetRows = async (records) => {
    const ordered = [...records].sort(
      (a, b) =>
        (Number(a.sequenceNo) || Infinity) - (Number(b.sequenceNo) || Infinity),
    );
    const rows = [];
    for (const rec of ordered) {
      const res = await post("/jumbo/qc/get-by-jumbo-item", {
        jumboItemId: rec.id,
        jumboId: rec.jumboId,
      });
      const list = Array.isArray(res) ? res : [];
      list.sort((a, b) => getNumericSetNumber(b) - getNumericSetNumber(a));
      list.forEach((m) =>
        rows.push({
          ...rec,
          id: m.itemMapId,
          jumboItemId: rec.id,
          itemMapId: m.itemMapId,
          setNo: m.setNo ?? m.setNumberStr,
          mapStatusId: Number(m.mapStatusId ?? m.statusId),
          fromLength: m.fromLength ?? "-",
          toLength: m.toLength ?? "-",
        }),
      );
    }
    setSetRows(rows);

    return rows;
  };

  useEffect(() => {
    if (drawerMode === "viewRollItem" && assignedMaRecords.length) {
      loadSetRows(assignedMaRecords);
    } else {
      setSetRows([]);
    }
  }, [drawerMode, assignedMaRecords]);

  const maColumns = [
    {
      key: "maNumber",
      label: "MA Num",
      render: (rec) => (
        <span className={classes["ma-tag"]}>{rec.maNumber}</span>
      ),
    },
    { key: "gsm", label: "GSM" },
    { key: "currentSet", label: "Ass Set" },
    ...(Number(activityId) === 229
      ? [
          {
            key: "deckle",
            label: "Deckle",
            render: (rec) => (
              <span
                style={{
                  cursor: "pointer",
                  color: "#2563eb",
                  fontWeight: "600",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setDecklePopup({
                    isOpen: true,
                    recordId: rec.jumboItemId ?? rec.id,
                    deckleStr: rec.deckle,
                  });
                }}
                title="Click to rearrange Deckle Sizes"
              >
                {rec.deckle || "N/A"}
              </span>
            ),
          },
        ]
      : []),
    {
      key: "calWeight",
      label: "Wgt (MT)",
      render: (rec) => <strong>{rec.calWeight}</strong>,
    },
    {
      key: "fromLength",
      label: "From (m)",
      render: (rec) => rec.fromLength ?? "-",
    },
    { key: "toLength", label: "To (m)", render: (rec) => rec.toLength || "-" },
    // { key: "speed", label: "Speed" },
    // { key: "theoreticalDraw", label: "Draw" },
    {
      key: "shift",
      label: "Shift",
      render: (rec) => <strong>{rec.shift}</strong>,
    },
    { key: "rowAlignNo", label: "Row", render: (rec) => rec.rowAlignNo || "-" },
    {
      key: "cuttingOrder",
      label: "Cut",
      render: (rec) => rec.cuttingOrder || "-",
    },
    {
      key: "sequenceNo",
      label: "Seq No",
      render: (rec) => {
        if (isViewOnly) {
          return <span>{rec.sequenceNo ?? "-"}</span>;
        }
        const isEditing = String(editingSequenceId) === String(rec.id);
        if (isEditing) {
          return (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                minWidth: "170px",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="number"
                min="1"
                step="1"
                value={sequenceDraft}
                autoFocus
                disabled={sequenceSaving}
                onChange={(e) => setSequenceDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSaveSequence(e, rec);
                  if (e.key === "Escape") handleCancelSequenceEdit(e);
                }}
                style={{
                  width: "75px",
                  minWidth: "75px",
                  padding: "5px 6px",
                  border: "1px solid #93c5fd",
                  borderRadius: "5px",
                  outline: "none",
                  fontSize: "13px",
                }}
              />
              <button
                type="button"
                disabled={sequenceSaving}
                onClick={(e) => handleSaveSequence(e, rec)}
                style={{
                  padding: "5px 8px",
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor: sequenceSaving ? "not-allowed" : "pointer",
                  fontSize: "11px",
                  fontWeight: 600,
                  opacity: sequenceSaving ? 0.6 : 1,
                }}
              >
                {sequenceSaving ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                disabled={sequenceSaving}
                onClick={handleCancelSequenceEdit}
                style={{
                  padding: "5px 7px",
                  background: "#f1f5f9",
                  color: "#334155",
                  border: "1px solid #cbd5e1",
                  borderRadius: "4px",
                  cursor: sequenceSaving ? "not-allowed" : "pointer",
                  fontSize: "11px",
                }}
              >
                Cancel
              </button>
            </div>
          );
        }

        return (
          <button
            type="button"
            title="Click to edit sequence number"
            onClick={(e) => handleStartSequenceEdit(e, rec)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "5px 9px",
              background: "#eff6ff",
              color: "#1d4ed8",
              border: "1px solid #bfdbfe",
              borderRadius: "5px",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              minWidth: "55px",
              color: "#1d4ed8",
            }}
          >
            {rec.sequenceNo ?? "-"}
            <FiEdit size={12} color="#1d4ed8" stroke="#1d4ed8" />
          </button>
        );
      },
    },
    {
      key: "action",
      label: isViewOnly ? "Roll Card" : "Action",
      align: "center",
      render: (rec) =>
        isViewOnly ? (
          <button
            type="button"
            className={classes["dot-menu-btn"]}
            onClick={(e) => handleViewManageRollCard(rec, e)}
            title="Roll Card"
          >
            <FiLayers color="blue" />
          </button>
        ) : (
          <button
            type="button"
            className={classes["dot-menu-btn"]}
            onClick={(e) => handleToggleMaActionMenu(e, rec)}
            title="Actions"
          >
            <FaEllipsisV color="blue" />
          </button>
        ),
    },
    // {
    //   key: "action",
    //   label: "Action",
    //   align: "center",
    //   render: (rec) => (
    //     <button
    //       type="button"
    //       className={classes["dot-menu-btn"]}
    //       onClick={(e) => handleToggleMaActionMenu(e, rec)}
    //       title="Actions"
    //     >
    //       <FaEllipsisV color="blue" />
    //     </button>
    //   ),
    // },
  ];

  const setColumns = [
    { key: "setNo", label: "Set No" },
    ...maColumns
      .slice(0, -1)
      // .filter((col) => col.key !== "currentSet")
      .map((col) =>
        col.key === "sequenceNo"
          ? { ...col, render: (rec) => rec[col.key] || "-" }
          : col,
      ),
    {
      key: "complete",
      label: "Complete",
      align: "center",
      render: (rec) => {
        if (rec.mapStatusId === 101)
          return <FiCheckCircle size={18} color="#16a34a" title="Completed" />;
        if (rec.mapStatusId !== 100)
          return <FiClock size={18} color="#f59e0b" title="Pending" />;
        return (
          <button
            type="button"
            className={classes["dot-menu-btn"]}
            title="Complete Rewind"
            onClick={(e) => {
              e.stopPropagation();
              if (window.confirm(`Complete rewind for Set ${rec.setNo}?`))
                handleCompleteRewindMap(rec.itemMapId);
            }}
          >
            <FiCheckCircle size={18} color="blue" />
          </button>
        );
      },
    },
    // {
    //   key: "complete",
    //   label: "Complete",
    //   render: (rec) => {
    //     if (rec.mapStatusId === 101) return "Completed";
    //     if (rec.mapStatusId !== 100) return "-";
    //     return (
    //       <button
    //         type="button"
    //         className={classes["btn-primary"]}
    //         onClick={(e) => {
    //           e.stopPropagation();
    //           if (window.confirm(`Complete rewind for Set ${rec.setNo}?`))
    //             handleCompleteRewindMap(rec.itemMapId);
    //         }}
    //       >
    //         Complete
    //       </button>
    //     );
    //   },
    // },
    maColumns[maColumns.length - 1],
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
              if (selectedChildReelMa)
                handleViewRollCard(selectedChildReelMa, e);
            }}
          >
            <FiLayers />
          </button>
        </div>
      ),
    },
  ];

  const maRowClassName = (rec) => {
    const classNames = [];

    if (Number(rec.rollItemStatusId) === 99) {
      classNames.push(classes["rewinding-row"]);
    }

    if (String(selectedMaId) === String(rec.id)) {
      classNames.push(classes["sub-row-editing"]);
    }

    return classNames.join(" ");
  };

  const currentRollMaRecords = assignedMaRecords
    .filter((rec) => rec.rollNo === selectedRoll)
    .sort((a, b) => {
      if ([229, 296].includes(Number(activityId))) {
        const orderA =
          a.cuttingOrder != null && a.cuttingOrder !== ""
            ? Number(a.cuttingOrder)
            : Infinity;

        const orderB =
          b.cuttingOrder != null && b.cuttingOrder !== ""
            ? Number(b.cuttingOrder)
            : Infinity;

        return orderA - orderB;
      }

      const seqA =
        a.sequenceNo !== "" && a.sequenceNo != null
          ? Number(a.sequenceNo)
          : Infinity;

      const seqB =
        b.sequenceNo !== "" && b.sequenceNo != null
          ? Number(b.sequenceNo)
          : Infinity;

      return seqA - seqB;
    });

  const filteredData = data.filter((item) =>
    (item.jumboNumber || item.rollNo || "")
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase()),
  );

  const activeSelectedRollObj = data.find(
    (r) => (r.jumboNumber || r.rollNo) === selectedRoll,
  );

  const bookedWeight = Number(activeSelectedRollObj?.bookedWeightMt || 0);
  const totalAssignedCalWeight = Number(activeSelectedRollObj?.calWeight || 0);
  const targetWeight = bookedWeight * 0.8;

  const bookedLength = Number(activeSelectedRollObj?.bookedLength || 0);
  const targetLength = bookedLength * 0.8;

  const totalAssignedLength =
    activeSelectedRollObj?.calLength != null
      ? Number(activeSelectedRollObj.calLength)
      : currentRollMaRecords.reduce((maxLen, item) => {
          const toL = Number(item.toLength !== "-" ? item.toLength : 0);
          return Math.max(maxLen, toL);
        }, 0);

  const lengthPercentage =
    bookedLength > 0 ? (totalAssignedLength / bookedLength) * 100 : 0;
  const isOverAssigned = lengthPercentage > 100;
  const lengthBarColor = isOverAssigned ? "#dc2626" : "#16a34a";

  const assignedWeightPercentage =
    bookedWeight > 0 ? (totalAssignedCalWeight / bookedWeight) * 100 : 0;

  const isWeightTargetReached =
    bookedWeight > 0 && totalAssignedCalWeight >= targetWeight;

  useEffect(() => {
    if (drawerMode === "assignMA" && activeSelectedRollObj?.jumboId) {
      fetchRollDefects(activeSelectedRollObj.jumboId);
    } else {
      setRollDefects([]);
    }
  }, [drawerMode, activeSelectedRollObj?.jumboId, fetchRollDefects]);

  const getRollStatusMeta = (item) => {
    const statusNum = Number(
      item.rollStatusId !== undefined && item.rollStatusId !== null
        ? item.rollStatusId
        : (item.statusMaster?.statusId ?? 0),
    );
    const isRejected = statusNum === 15 || item.status === "Rejected";
    return { statusNum, isRejected };
  };

  const renderCompactHeader = (text) => (
    <span
      style={{
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.3px",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );

  const columns = [
    // {
    //   key: "rollNo",
    //   label: "Roll No",
    //   render: (item) => (
    //     <span className={classes["roll-badge"]}>
    //       {item.jumboNumber || item.rollNo || "-"}
    //     </span>
    //   ),
    // },
    {
      key: "rollNo",
      label: "Roll No",
      render: (item) => (
        <span
          className={classes["roll-badge"]}
          style={{ cursor: "help" }}
          title={
            item.consigneeNames
              ? `Customer:\n${item.consigneeNames}`
              : "Customer: -"
          }
        >
          {item.jumboNumber || item.rollNo || "-"}
        </span>
      ),
    },
    {
      key: "date",
      label: "Date",
      render: (item) => fmtDate(item.jumboDate || item.date),
    },
    {
      key: "batches",
      label: renderCompactHeader("BATCHES"),
      render: (item) => {
        const list =
          Array.isArray(item.batchNos) && item.batchNos.length > 0
            ? item.batchNos
            : item.batchNo
              ? String(item.batchNo)
                  .split(",")
                  .map((b) => b.trim())
                  .filter(Boolean)
              : [];

        if (list.length === 0) return "-";

        return (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "3px",
              whiteSpace: "nowrap",
            }}
          >
            {list.map((b, idx) => (
              <span key={idx} className={classes["col-batches"]}>
                {b}
              </span>
            ))}
          </div>
        );
      },
    },
    {
      key: "timeRange",
      label: renderCompactHeader("START / END TIME"),
      render: (item) => (
        <div
          style={{
            fontSize: "11.5px",
            lineHeight: "1.35",
            whiteSpace: "nowrap",
          }}
        >
          <div>
            <span style={{ color: "#64748b", fontWeight: 600 }}>S: </span>
            {item.startTime || "-"}
          </div>
          <div>
            <span style={{ color: "#64748b", fontWeight: 600 }}>E: </span>
            {item.endTime || "-"}
          </div>
        </div>
      ),
    },
    {
      key: "endTime",
      label: "End Time",
      render: (item) => item.endTime || "-",
    },
    {
      key: "aWeight",
      label: "Act. Wgt (MT)",
      align: "right",
      render: (item) => item.actWeightMt || "-",
    },
    {
      key: "calWeight",
      label: "Cal. Wgt (MT)",
      align: "right",
      render: (item) =>
        item.calWeight != null ? Number(item.calWeight).toFixed(3) : "-",
    },
    {
      key: "bookedWeightMt",
      label: "Book. Wgt (MT)",
      align: "right",
      render: (item) =>
        item.bookedWeightMt != null
          ? Number(item.bookedWeightMt).toFixed(3)
          : "-",
    },
    {
      key: "bookedLength",
      label: "Book. Len (m)",
      render: (item) =>
        item.bookedLength != null ? Number(item.bookedLength).toFixed(2) : "-",
    },
    {
      key: "calLength",
      label: "Cal. Len (m)",
      render: (item) =>
        item.calLength != null ? Number(item.calLength).toFixed(2) : "-",
    },

    {
      key: "deckleWidth",
      label: "Deckle Width",
      align: "center",
      render: (item) => item.deckleWidth || "-",
    },
    {
      key: "ccMinDate",
      label: "CC Min Date",
      align: "center",
      render: (item) => fmtDate(item.ccMinDate),
    },
    {
      key: "ccMaxDate",
      label: "CC Max Date",
      align: "center",
      render: (item) => fmtDate(item.ccMaxDate),
    },
    // {
    //   key: "consigneeNames",
    //   label: "Consignee",
    //   render: (item) => (
    //     <span
    //       title={item.consigneeNames || ""}
    //       style={{
    //         display: "inline-block",
    //         maxWidth: 200,
    //         overflow: "hidden",
    //         textOverflow: "ellipsis",
    //         whiteSpace: "nowrap",
    //       }}
    //     >
    //       {item.consigneeNames || "-"}
    //     </span>
    //   ),
    // },
    {
      key: "remarks",
      label: "Remarks",
      // render: (item) => item.remarks || "-",
      render: (item) => (
        <span
          title={item.remarks || ""}
          style={{
            display: "inline-block",
            maxWidth: 200,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {item.remarks || "-"}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (item) => {
        const { statusNum, isRejected } = getRollStatusMeta(item);
        return (
          <span
            className={`${classes["status-tag"]} ${
              isRejected ? classes["status-rejected"] : classes["status-active"]
            }`}
            title={item.remarks || "No remarks available"}
          >
            {item?.statusMaster?.statusName ||
              (isRejected
                ? "Rejected / In QC"
                : statusNum === 23
                  ? "REWORK"
                  : statusNum === 14
                    ? "Assigned"
                    : "Created")}
          </span>
        );
      },
    },
    {
      key: "qcStatus",
      label: "QC Status",
      render: (item) => {
        const { isRejected } = getRollStatusMeta(item);
        return (
          <span
            className={`${classes["status-tag"]} ${
              isRejected ? classes["status-rejected"] : classes["status-active"]
            }`}
            title={item.qcRemarks || "No QC remarks available"}
          >
            {item?.qcStatusMaster?.statusName || "-"}
          </span>
        );
      },
    },
    // {
    //   key: "qcStatus",
    //   label: "QC Status",
    //   render: (item) => {
    //     const { isRejected } = getRollStatusMeta(item);
    //     return (
    //       <span
    //         className={`${classes["status-tag"]} ${
    //           isRejected ? classes["status-rejected"] : classes["status-active"]
    //         }`}
    //         title={item.qcRemarks || "No QC remarks available"}
    //         onClick={(e) => {
    //           e.stopPropagation();
    //           handleViewQcDetails(item);
    //         }}
    //       >
    //         {item?.qcStatusMaster?.statusName || "-"}
    //       </span>
    //     );
    //   },
    // },
    {
      key: "actions",
      label: Number(activityId) === 227 ? "Map" : "Actions",
      align: "center",
      nowrap: true,
      render: (item) => {
        if (Number(activityId) === 227) {
          const { statusNum } = getRollStatusMeta(item);
          const isEnabled = [83, 87].includes(statusNum);
          const iconColor = isEnabled ? "blue" : "#999";

          return (
            <button
              type="button"
              className={classes["dot-menu-btn"]}
              disabled={!isEnabled}
              title={
                isEnabled
                  ? "Map MA"
                  : "Map MA is available only for status 83 or 87"
              }
              style={{ cursor: isEnabled ? "pointer" : "not-allowed" }}
              onClick={(e) => handleAssignMaClick(e, item)}
            >
              <FiFileText size={18} color={iconColor} stroke={iconColor} />
            </button>
          );
        }

        return (
          <button
            type="button"
            className={classes["dot-menu-btn"]}
            onClick={(e) => handleToggleActionMenu(e, item)}
            title="Actions"
          >
            <FaEllipsisV color="blue" />
          </button>
        );
      },
    },
    // {
    //   key: "qcRemarks",
    //   label: "QC Remarks",
    //   align: "center",
    //   nowrap: true,
    //   render: (item) => {
    //     const hasQc = !!item?.qcStatusMaster?.statusName;
    //     const iconColor = hasQc ? "blue" : "#999";
    //     return (
    //       <button
    //         type="button"
    //         className={classes["dot-menu-btn"]}
    //         disabled={!hasQc}
    //         title={hasQc ? "View QC Remarks" : "No QC details available"}
    //         style={{ cursor: hasQc ? "pointer" : "not-allowed" }}
    //         onClick={(e) => {
    //           e.stopPropagation();
    //           handleViewQcDetails(item);
    //         }}
    //       >
    //         <FiMessageSquare size={18} color={iconColor} stroke={iconColor} />
    //       </button>
    //     );
    //   },
    // },
    // {
    //   key: "actions",
    //   label: "Actions",
    //   align: "center",
    //   nowrap: true,
    //   render: (item) => (
    //     <button
    //       type="button"
    //       className={classes["dot-menu-btn"]}
    //       onClick={(e) => handleToggleActionMenu(e, item)}
    //       title="Actions"
    //     >
    //       <FaEllipsisV color="blue" />
    //     </button>
    //   ),
    // },
  ];

  const getRollStickerData = (item) => {
    const firstItem =
      Array.isArray(item?.items) && item.items.length > 0 ? item.items[0] : {};
    return {
      company: "SRIPATHI",
      parentRollNo: item?.jumboNumber || item?.rollNo || "-",
      lotNo: item?.batchNo || item?.lotNo || firstItem?.batchNo || "-",
      date: fmtDate(item?.jumboDate || item.date),
      quality:
        item?.product ||
        item?.quality ||
        firstItem?.product ||
        firstItem?.quality ||
        "-",
      gsm: item?.gsm ?? firstItem?.gsm ?? "-",
      rate: item?.deckleWidth ?? "-",
      actWeightMt: item?.actWeightMt ?? null,
      calWeight: item?.calWeight ?? null,
    };
  };

  return (
    <div className={classes["jumbo-dashboard"]}>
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
                ? "Create Roll"
                : Number(activityId) === 227
                  ? "Map MA To Roll"
                  : Number(activityId) === 228
                    ? "QC Roll"
                    : Number(activityId) === 271
                      ? "Reassign MA"
                      : Number(activityId) === 229
                        ? activityTittle || "Manage Rewind Roll"
                        : activityTittle}
            </h2>
            <p className={classes.subtitle}>
              Total Records: {filteredData.length}
            </p>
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
              <button
                className={classes["btn-primary"]}
                onClick={handleOpenAddForm}
              >
                <FiPlus /> Create New Roll
              </button>
            )}
          </div>
        </div>

        <DataTable
          // columns={columns}
          columns={columns.filter((c) => {
            const hidden = [
              "batches",
              "timeRange",
              "endTime",
              "bookedLength",
              "calLength",
            ];
            if (Number(activityId) !== 296) {
              hidden.push("ccMinDate", "ccMaxDate");
            }
            return !hidden.includes(c.key);
          })}
          data={filteredData}
          rowKey={getItemKey}
          emptyMessage='No rolls found. Click "Create New Roll" to add one.'
          compact
        />

        <div
          style={{
            position: "absolute",
            width: 0,
            height: 0,
            overflow: "hidden",
          }}
        >
          {rollStickerData && (
            <div
              aria-hidden="true"
              style={{
                position: "fixed",
                left: "-10000px",
                top: 0,
                pointerEvents: "none",
              }}
            >
              <RollSticker
                ref={rollStickerRef}
                data={rollStickerData}
                logoSrc={companyLogo}
              />
            </div>
          )}
        </div>
      </div>

      {activeMenuItem &&
        createPortal(
          <div
            ref={menuRef}
            className={classes["action-popup"]}
            style={{
              position: "fixed",
              top: menuPos.top,
              left: menuPos.left,
              zIndex: 99999,
              background: "#fff",
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
              minWidth: 190,
              maxHeight: "calc(100vh - 16px)",
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            {(() => {
              const item = activeMenuItem;
              const { statusNum, isRejected } = getRollStatusMeta(item);
              const menuItemStyle = {
                display: "flex",
                alignItems: "center",
                gap: 8,
                width: "100%",
                padding: "8px 12px",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              };
              const disabledStyle = {
                ...menuItemStyle,
                opacity: 0.5,
                cursor: "not-allowed",
              };
              const canEditRoll =
                Number(item.rollStatusId ?? item.statusMaster?.statusId) === 65;

              if (Number(activityId) === 296) {
                const isRewindDisabled =
                  Number(activityId) === 296 && statusNum !== 81;

                // return (
                //   <button
                //     type="button"
                //     style={isRewindDisabled ? disabledStyle : menuItemStyle}
                return (
                  <>
                    <button
                      type="button"
                      style={menuItemStyle}
                      title="View MA"
                      onClick={(e) => {
                        handleAssignMaClick(e, item);
                        setActiveMenuItem(null);
                      }}
                    >
                      <FiFileText color="blue" />
                      <span>View MA</span>
                    </button>

                    <button
                      type="button"
                      style={isRewindDisabled ? disabledStyle : menuItemStyle}
                      disabled={isRewindDisabled}
                      title={
                        isRewindDisabled
                          ? "Roll status must be 81 to send to rewind"
                          : "Send to Rewind"
                      }
                      onClick={(e) => {
                        if (isRewindDisabled) return;
                        handleOpenSendToRewindModal(e, item);
                        setActiveMenuItem(null);
                      }}
                    >
                      <FiRotateCcw color={isRewindDisabled ? "#999" : "blue"} />
                      <span>Sent to Rewind</span>
                    </button>

                    <button
                      type="button"
                      style={menuItemStyle}
                      onClick={() => {
                        setPopupJumbo(item);
                        setIsDefectPopupOpen(true);
                        setActiveMenuItem(null);
                      }}
                    >
                      <FiInfo color="blue" stroke="blue" />
                      <span>Defect Lengths</span>
                    </button>

                    <button
                      type="button"
                      style={menuItemStyle}
                      onClick={() => {
                        setPopupJumbo(item);
                        setIsWeightOpen(true);
                        setActiveMenuItem(null);
                      }}
                    >
                      <FiScale color="blue" stroke="blue" />
                      <span>Weight Details</span>
                    </button>
                    <button
                      type="button"
                      style={
                        item?.qcStatusMaster?.statusName
                          ? menuItemStyle
                          : disabledStyle
                      }
                      disabled={!item?.qcStatusMaster?.statusName}
                      title={
                        item?.qcStatusMaster?.statusName
                          ? "View QC Remarks"
                          : "No QC details available"
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewQcDetails(item);
                        setActiveMenuItem(null);
                      }}
                    >
                      <FiMessageSquare
                        color={
                          item?.qcStatusMaster?.statusName ? "blue" : "#999"
                        }
                        stroke={
                          item?.qcStatusMaster?.statusName ? "blue" : "#999"
                        }
                      />
                      <span>QC Remarks</span>
                    </button>
                  </>
                );
              }

              return (
                <>
                  {(Number(activityId) === 224 ||
                    Number(activityId) === 295) && (
                    <button
                      type="button"
                      style={canEditRoll ? menuItemStyle : disabledStyle}
                      disabled={!canEditRoll}
                      title={
                        canEditRoll
                          ? "Edit Roll"
                          : "Editing is allowed only when roll status is 65"
                      }
                      onClick={() => {
                        if (!canEditRoll) return;
                        handleOpenEditForm(item);
                        setActiveMenuItem(null);
                      }}
                    >
                      <FaEdit color={canEditRoll ? "blue" : "#999"} />
                      <span>Edit</span>
                    </button>
                  )}

                  {Number(activityId) === 295 && (
                    <button
                      type="button"
                      style={menuItemStyle}
                      onClick={(e) => {
                        handlePrintRollSticker(e, item);
                        setActiveMenuItem(null);
                      }}
                    >
                      <FaPrint color="blue" />
                      <span>Print Barcode</span>
                    </button>
                  )}

                  {[227, 271, 295].includes(Number(activityId)) &&
                    (() => {
                      const currentActivityId = Number(activityId);
                      const currentStatus = Number(statusNum);

                      const isEnabled =
                        (currentActivityId === 295 && currentStatus !== 65) ||
                        (currentActivityId === 227 &&
                          [83, 87].includes(currentStatus)) ||
                        (currentActivityId === 271 && currentStatus === 67);

                      const buttonLabel =
                        currentActivityId === 295
                          ? "View MA"
                          : currentActivityId === 227
                            ? "Map MA"
                            : "Reassign MA";

                      return (
                        <button
                          type="button"
                          style={isEnabled ? menuItemStyle : disabledStyle}
                          disabled={!isEnabled}
                          onClick={(e) => {
                            if (!isEnabled) return;
                            handleAssignMaClick(e, item);
                            setActiveMenuItem(null);
                          }}
                          title={
                            currentActivityId === 295
                              ? currentStatus !== 65
                                ? "View MA"
                                : "View MA is not available for Created rolls"
                              : currentActivityId === 227
                                ? isEnabled
                                  ? "Map MA"
                                  : "Map MA is available only for status 83 or 87"
                                : currentStatus === 67
                                  ? "Reassign MA"
                                  : "Reassign MA is available only for status 67"
                          }
                        >
                          <FiFileText color={isEnabled ? "blue" : "#999"} />
                          <span>{buttonLabel}</span>
                        </button>
                      );
                    })()}

                  {Number(activityId) === 295 && (
                    <button
                      type="button"
                      style={
                        statusNum === 67 || statusNum === 87
                          ? menuItemStyle
                          : disabledStyle
                      }
                      disabled={statusNum !== 67 && statusNum !== 87}
                      onClick={(e) => {
                        if (statusNum === 67 || statusNum === 87) {
                          handleOpenSendToQcModal(e, item);
                        }
                        setActiveMenuItem(null);
                      }}
                      title={
                        statusNum === 87
                          ? "Send to QC"
                          : statusNum === 67
                            ? "Send to Rework QC"
                            : "Roll must be in (MA Assigned / Pending Rework) status before sending to QC"
                      }
                    >
                      {/* <FaPaperPlane color="#2563eb" /> */}
                      <FaPaperPlane
                        color={
                          statusNum === 87 || statusNum === 67 ? "blue" : "#999"
                        }
                      />
                      <span>
                        {statusNum === 87
                          ? "Send to QC"
                          : statusNum === 67
                            ? "Send to Rework QC"
                            : "Send to QC"}
                      </span>
                    </button>
                  )}

                  {Number(activityId) === 229 &&
                    (() => {
                      const isCompleteRewindDisabled = statusNum !== 96;

                      return (
                        <button
                          type="button"
                          style={
                            isCompleteRewindDisabled
                              ? disabledStyle
                              : menuItemStyle
                          }
                          disabled={isCompleteRewindDisabled}
                          title={
                            isCompleteRewindDisabled
                              ? "Roll status must be Sent to Rewind (96) to complete rewind"
                              : "Complete Rewind"
                          }
                          onClick={(e) => {
                            if (isCompleteRewindDisabled) return;
                            handleCompleteRewindClick(e, item);
                            setActiveMenuItem(null);
                          }}
                        >
                          <FiCheckCircle
                            color={isCompleteRewindDisabled ? "#999" : "blue"}
                          />
                          <span>Complete Rewind</span>
                        </button>
                      );
                    })()}
                  {[229, 295].includes(Number(activityId)) && (
                    <>
                      <button
                        type="button"
                        style={menuItemStyle}
                        onClick={() => {
                          setPopupJumbo(item);
                          setIsDefectPopupOpen(true);
                          setActiveMenuItem(null);
                        }}
                      >
                        <FiInfo color="blue" stroke="blue" />
                        <span>Defect Lengths</span>
                      </button>
                      <button
                        type="button"
                        style={menuItemStyle}
                        onClick={() => {
                          setPopupJumbo(item);
                          setIsWeightOpen(true);
                          setActiveMenuItem(null);
                        }}
                      >
                        <FiScale color="blue" stroke="blue" />
                        <span>Weight Details</span>
                      </button>
                    </>
                  )}
                  {Number(activityId) === 228 &&
                    (isRejected ? (
                      <button
                        type="button"
                        style={menuItemStyle}
                        onClick={(e) => {
                          handleRejectClick(e, item);
                          setActiveMenuItem(null);
                        }}
                      >
                        {/* <FiFileText /> <span>View Defect</span> */}
                        <FiFileText color="blue" /> <span>View Defect</span>
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          style={menuItemStyle}
                          onClick={(e) => {
                            handlePrimeOkClick(e, item);
                            setActiveMenuItem(null);
                          }}
                        >
                          {/* <FiCheckCircle /> <span>Prime OK</span> */}
                          <FiCheckCircle color="blue" /> <span>Prime OK</span>
                        </button>
                        <button
                          type="button"
                          style={menuItemStyle}
                          onClick={(e) => {
                            handleRejectClick(e, item);
                            setActiveMenuItem(null);
                          }}
                        >
                          {/* <FiTrash2 /> <span>Reject</span> */}
                          <FiTrash2 color="blue" /> <span>Reject</span>
                        </button>
                      </>
                    ))}
                  {Number(activityId) === 295 && (
                    <button
                      type="button"
                      style={
                        item?.qcStatusMaster?.statusName
                          ? menuItemStyle
                          : disabledStyle
                      }
                      disabled={!item?.qcStatusMaster?.statusName}
                      title={
                        item?.qcStatusMaster?.statusName
                          ? "View QC Remarks"
                          : "No QC details available"
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewQcDetails(item);
                        setActiveMenuItem(null);
                      }}
                    >
                      <FiMessageSquare
                        color={
                          item?.qcStatusMaster?.statusName ? "blue" : "#999"
                        }
                        stroke={
                          item?.qcStatusMaster?.statusName ? "blue" : "#999"
                        }
                      />
                      <span>QC Remarks</span>
                    </button>
                  )}
                </>
              );
            })()}
          </div>,
          document.body,
        )}

      {activeMaMenuItem &&
        createPortal(
          <div
            ref={maMenuRef}
            className={classes["action-popup"]}
            style={{
              position: "fixed",
              top: maMenuPos.top,
              left: maMenuPos.left,
              zIndex: 9999,
              background: "#fff",
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
              minWidth: 190,
              overflow: "hidden",
            }}
          >
            {(() => {
              const rec = activeMaMenuItem;
              const menuItemStyle = {
                display: "flex",
                alignItems: "center",
                gap: 8,
                width: "100%",
                padding: "8px 12px",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              };
              const dangerMenuItemStyle = {
                ...menuItemStyle,
                color: "#dc2626",
              };

              return (
                <>
                  <button
                    type="button"
                    style={menuItemStyle}
                    onClick={(e) => {
                      handleViewManageRollCard(rec, e);
                      setActiveMaMenuItem(null);
                    }}
                  >
                    <FiLayers color="blue" />
                    <span>Roll Card</span>
                  </button>
                  {drawerMode === "viewRollItem" && (
                    <button
                      type="button"
                      style={
                        rec.mapStatusId === 101
                          ? menuItemStyle
                          : {
                              ...menuItemStyle,
                              opacity: 0.5,
                              cursor: "not-allowed",
                            }
                      }
                      disabled={rec.mapStatusId !== 101}
                      onClick={() => {
                        handlePrintSet(rec);
                        setActiveMaMenuItem(null);
                      }}
                    >
                      <FaPrint
                        color={rec.mapStatusId === 101 ? "blue" : "#999"}
                      />
                      <span>Print</span>
                    </button>
                  )}
                  {/*   <button
                    type="button"
                    style={menuItemStyle}
                    onClick={(e) => {
                      handleViewChildReels(e, rec);
                      setActiveMaMenuItem(null);
                    }}
                  >
                    {selectedChildReelMaId === rec.id ? <FiEyeOff color="blue" /> : <FiRollCard />}
                    <span>{selectedChildReelMaId === rec.id ? "Hide Child Reels" : "View Child Reels"}</span>
                  </button> */}

                  {drawerMode !== "viewRollItem" && !isViewOnly && (
                    <>
                      <button
                        type="button"
                        style={menuItemStyle}
                        onClick={(e) => {
                          handleEditMaRow(e, rec);
                          setActiveMaMenuItem(null);
                        }}
                      >
                        <FaEdit color="blue" />
                        <span>Edit Entry</span>
                      </button>
                      <button
                        type="button"
                        style={dangerMenuItemStyle}
                        disabled={deletingMaId === rec.id}
                        onClick={(e) => {
                          handleDeleteMaRow(e, rec);
                          setActiveMaMenuItem(null);
                        }}
                      >
                        {deletingMaId === rec.id ? (
                          <FaSpinner className="fa-spin" color="#ff0000" />
                        ) : (
                          <FiTrash2 color="#ff0000" stroke="#ff0000" />
                        )}
                        <span>Delete MA</span>
                      </button>
                    </>
                  )}
                </>
              );
            })()}
          </div>,
          document.body,
        )}

      <div
        style={{
          position: "fixed",
          left: "-10000px",
          top: 0,
          width: "max-content",
        }}
      >
        <div ref={printAreaRef}>
          {(printJob || []).map((j) => (
            <div className="print-page" key={j.key}>
              <div
                style={{
                  width: "100mm",
                  height: "29mm",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#fff",
                }}
              >
                <div style={{ width: "85mm" }}>
                  <StickerBarcode
                    value={j.barcode}
                    s={{
                      barcode: {
                        width: "100%",
                        height: "18mm",
                        display: "block",
                      },
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Drawer */}
      <div
        className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`}
        style={{
          width:
            isPanelOpen &&
            (drawerMode === "assignMA" || drawerMode === "viewRollItem")
              ? "100%"
              : undefined,
        }}
      >
        <div
          className={`${classes["panel-header"]} ${classes["border-bottom"]}`}
        >
          <h3 style={{ margin: 0, fontSize: 16, lineHeight: 1.3 }}>
            {drawerMode === "production" && "Create Roll"}
            {drawerMode === "edit" && "Edit Roll"}
            {drawerMode === "assignMA" &&
              // `${Number(activityId) === 271 ? "Reassign" : "Assign"} MA Numbers to: ${selectedRoll}`}
              `${isViewOnly ? "View" : Number(activityId) === 271 ? "Reassign" : "Assign"} MA Numbers to: ${selectedRoll}`}
            {drawerMode === "rejectMode" &&
              `Reject Configuration: ${selectedRoll}`}
            {drawerMode === "barcodeView" &&
              `Roll Saved: ${savedRollInfo?.rollNo}`}
            {drawerMode === "viewRollItem" && `Roll Items: ${selectedRoll}`}
          </h3>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {drawerMode === "assignMA" && !isViewOnly && (
              <button
                type="button"
                className={classes["btn-toggle-form"]}
                style={{
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  border: "1px solid #bfdbfe",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: 600,
                }}
                onClick={() => {
                  if (showMaForm) resetMaSelection();
                  setShowMaForm(!showMaForm);
                }}
              >
                {showMaForm ? (
                  <FiEyeOff color="#1d4ed8" stroke="#1d4ed8" />
                ) : (
                  <FiEye color="#1d4ed8" stroke="#1d4ed8" />
                )}{" "}
                {showMaForm ? "Hide Form" : "Show Form"}
              </button>
            )}
            <button
              className={classes["btn-close"]}
              style={{ background: "#ff0000", color: "#fff", border: "none" }}
              onClick={() => {
                setIsPanelOpen(false);
                setSavedRollInfo(null);
                setSelectedRoll(null);
                resetMaSelection();
              }}
            >
              <FiX color="#fff" size={20} />
            </button>
          </div>
        </div>

        {/* 1. Production / Edit Form */}
        {(drawerMode === "production" || drawerMode === "edit") && (
          <ProductionEditForm
            drawerMode={drawerMode}
            registerProd={registerProd}
            handleProdSubmit={handleProdSubmit}
            errorsProd={errorsProd}
            selectedBatchNos={selectedBatchNos}
            loading={loading}
            onSubmitProduction={onSubmitProduction}
            setIsPanelOpen={setIsPanelOpen}
            setIsBatchModalOpen={setIsBatchModalOpen}
            handleRemoveBatchBadge={handleRemoveBatchBadge}
          />
        )}

        {/* 2. Assign MA Mode Form */}
        {drawerMode === "assignMA" && (
          <AssignMAMode
            showMaForm={showMaForm && !isViewOnly}
            hideWeightActions={isViewOnly}
            loading={loading}
            selectedMaId={selectedMaId}
            setSelectedMaId={setSelectedMaId}
            maType={maType}
            gsmOptions={typeGsmOptions}
            fetchGsmByType={fetchGsmByType}
            setMaType={setMaType}
            totalAssignedLength={totalAssignedLength}
            bookedLength={bookedLength}
            lengthPercentage={lengthPercentage}
            isOverAssigned={isOverAssigned}
            lengthBarColor={lengthBarColor}
            rollDefects={rollDefects}
            targetLength={targetLength}
            bookedWeight={bookedWeight}
            targetWeight={targetWeight}
            totalAssignedCalWeight={totalAssignedCalWeight}
            isWeightTargetReached={isWeightTargetReached}
            assignedWeightPercentage={assignedWeightPercentage}
            currentRollMaRecords={currentRollMaRecords}
            rollItemWeights={rollItemWeights}
            weightLoading={weightLoading}
            selectedChildReelMa={selectedChildReelMa}
            maNumberOptions={maNumberOptions}
            maFormData={maFormData}
            setMaFormData={setMaFormData}
            setMaNumberOptions={setMaNumberOptions}
            initialMaForm={initialMaForm}
            handleMaSubmit={handleMaSubmit}
            setIsDefectPopupOpen={setIsDefectPopupOpen}
            fetchMixMaOptions={fetchMixMaOptions}
            fetchMaNumbersByProduct={fetchMaNumbersByProduct}
            onAddWeightRow={handleAddWeightRow}
            selectedRollWghtId={selectedRollWghtId}
            onStartMixCreate={setMixSlideRow}
            // onCreateAndAssignMix={handleCreateAndAssignMix}
            // onStartMixCreate={handleStartMixCreate}
            onViewMaDetails={() => {
              setMaPage(0);
              setMaDetailsOpen(true);
            }}
            onCarryForwardWeightRow={handleCarryForwardWeightRow}
            onAdjustOverAllocationWeightRow={
              handleAdjustOverAllocationWeightRow
            }
            getChildReels={getChildReels}
            maColumns={maColumns}
            childReelColumns={childReelColumns}
            maRowClassName={maRowClassName}
          />
        )}

        {/* 4. Barcode View */}
        {drawerMode === "barcodeView" && savedRollInfo && (
          <BarcodeView
            savedRollInfo={savedRollInfo}
            setIsPanelOpen={setIsPanelOpen}
            setDrawerMode={setDrawerMode}
            handlePrintRollSticker={handlePrintRollSticker}
          />
        )}

        {/* 5. View Roll Item Mode */}
        {drawerMode === "viewRollItem" && (
          <ViewRollItemMode
            activityId={activityId}
            currentRollMaRecords={setRows}
            selectedChildReelMa={selectedChildReelMa}
            getChildReels={getChildReels}
            maColumns={setColumns}
            childReelColumns={childReelColumns}
            maRowClassName={maRowClassName}
            setIsDefectPopupOpen={setIsDefectPopupOpen}
          />
        )}
      </div>

      {mixSlideRow && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10003,
            background: "#fff",
            overflow: "auto",
          }}
        >
          <CreateMaPopup
            plantId={plantId}
            mixRow={mixSlideRow}
            onMixSave={handleSaveMixMa}
            onCancel={() => setMixSlideRow(null)}
          />
        </div>
      )}

      <BatchTransferModal
        isOpen={isBatchModalOpen}
        onClose={() => setIsBatchModalOpen(false)}
        batchOptions={batchOptions}
        productOptions={productOptions}
        gsmOptions={gsmOptions}
        initialSelected={selectedBatchNos}
        onSearch={async ({ product, gsm }) => {
          try {
            const res = await post("/jumbo/loadOption", {
              shedItemStatusIdList: [55, 56, 57],
              plantId: Number(plantId),
              product: product || null,
              gsm: gsm || null,
              random: generateToken(),
            });
            const options = Array.isArray(res) ? res : res?.data || [];
            setBatchOptions(options);
          } catch (err) {
            console.error("Failed to filter batches:", err);
          }
        }}
        onApply={(updatedBatches) =>
          setProdValue("batchNos", updatedBatches, { shouldValidate: true })
        }
      />

      {/* <DefectPopup
        isOpen={isDefectPopupOpen}
        onClose={() => {
          setIsDefectPopupOpen(false);
          if (activeSelectedRollObj?.jumboId) {
            fetchRollDefects(activeSelectedRollObj.jumboId);
          }
        }}
        readOnly={true}
        currentJumbo={
          activeSelectedRollObj || {
            jumboId: data.find(
              (r) => (r.jumboNumber || r.rollNo) === selectedRoll,
            )?.jumboId,
            jumboNumber: selectedRoll,
            rollNo: selectedRoll,
          }
        }
      /> */}

      <DefectPopup
        isOpen={isDefectPopupOpen}
        onClose={() => {
          setIsDefectPopupOpen(false);
          setPopupJumbo(null);
          if (activeSelectedRollObj?.jumboId) {
            fetchRollDefects(activeSelectedRollObj.jumboId);
          }
        }}
        // readOnly={!popupJumbo}
        readOnly={true}
        currentJumbo={
          popupJumbo ||
          activeSelectedRollObj || {
            jumboId: data.find(
              (r) => (r.jumboNumber || r.rollNo) === selectedRoll,
            )?.jumboId,
            jumboNumber: selectedRoll,
            rollNo: selectedRoll,
          }
        }
      />

      <RollWeightPopup
        isOpen={isWeightOpen}
        onClose={() => {
          setIsWeightOpen(false);
          setPopupJumbo(null);
        }}
        currentJumbo={popupJumbo}
        readOnly={true}
        onChanged={fetchJumboRolls}
      />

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
            onPrevRollCard={
              rollCardRecords.length > 1 ? handlePrevRollCard : null
            }
            onNextRollCard={
              rollCardRecords.length > 1 ? handleNextRollCard : null
            }
            qcMode={false}
            readOnly={true}
            onSaveQc={handleSaveQc}
            activityId={activityId}
            onCompleteRewind={handleCompleteRewindMap}
          />
        </>
      )}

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
            <h3
              style={{
                margin: "0 0 12px 0",
                fontSize: "18px",
                color: "#1f2937",
              }}
            >
              Send Roll to QC Confirmation
            </h3>
            <p
              style={{
                margin: "0 0 20px 0",
                color: "#4b5563",
                fontSize: "14px",
                lineHeight: "1.5",
              }}
            >
              Are you sure you want to send Roll{" "}
              <strong style={{ color: "#111827" }}>
                {rollToQc?.jumboNumber || rollToQc?.rollNo}
              </strong>{" "}
              to QC?
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
              }}
            >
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

      <AssignMachineModal
        isOpen={!!rollToRewind}
        onClose={() => {
          if (rewindSubmitting) return;
          setRollToRewind(null);
          setSelectedMachineId("");
        }}
        roll={rollToRewind}
        machineOptions={machineOptions}
        selectedMachineId={selectedMachineId}
        setSelectedMachineId={setSelectedMachineId}
        machineSubmitting={rewindSubmitting}
        onSave={handleConfirmSendToRewind}
        classes={classes}
      />

      <DeckleRearrangeModal
        isOpen={decklePopup.isOpen}
        deckleStr={decklePopup.deckleStr}
        loading={deckleSaving}
        onClose={() =>
          setDecklePopup({ isOpen: false, recordId: null, deckleStr: "" })
        }
        onSave={handleSaveDeckleOrder}
      />
      {maDetailsOpen &&
        (() => {
          const PAGE_SIZE = 10;
          const isMix = maType === "Mix";
          const totalPages = Math.ceil(maNumberOptions.length / PAGE_SIZE);
          const page = Math.min(maPage, Math.max(totalPages - 1, 0));
          const pageRows = maNumberOptions.slice(
            page * PAGE_SIZE,
            (page + 1) * PAGE_SIZE,
          );
          const roundBtn = {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 32,
            height: 32,
            padding: 0,
            borderRadius: "50%",
            cursor: "pointer",
            border: "1px solid #2563eb",
            background: "#fff",
          };

          return (
            <div
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10002,
              }}
              onClick={() => setMaDetailsOpen(false)}
            >
              <div
                style={{
                  background: "#fff",
                  borderRadius: 8,
                  padding: 20,
                  width: 700,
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
                    marginBottom: 12,
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: 16 }}>Select MA Number</h3>
                  <div style={{ display: "flex", gap: 8 }}>
                    {page > 0 && (
                      <button
                        type="button"
                        title="Previous"
                        style={roundBtn}
                        onClick={() => setMaPage(page - 1)}
                      >
                        <FaChevronLeft
                          size={13}
                          color="#2563eb"
                          stroke="#2563eb"
                        />
                      </button>
                    )}
                    {page < totalPages - 1 && (
                      <button
                        type="button"
                        title="Next"
                        style={roundBtn}
                        onClick={() => setMaPage(page + 1)}
                      >
                        <FaChevronRight
                          size={13}
                          color="#2563eb"
                          stroke="#2563eb"
                        />
                      </button>
                    )}
                    <button
                      type="button"
                      title="Close"
                      style={{
                        ...roundBtn,
                        border: "1px solid #dc2626",
                        background: "#dc2626",
                      }}
                      onClick={() => setMaDetailsOpen(false)}
                    >
                      <FiX size={18} color="#fff" stroke="#fff" />
                    </button>
                  </div>
                </div>
                <table
                  style={{
                    width: "100%",
                    fontSize: 14,
                    borderCollapse: "collapse",
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        background: "#1b2534",
                        color: "#fff",
                        fontSize: 13,
                        letterSpacing: "0.3px",
                      }}
                    >
                      <th align="left" style={{ padding: "10px 12px" }}>
                        MA No
                      </th>
                      {!isMix && (
                        <>
                          <th align="left" style={{ padding: "10px 12px" }}>
                            Customer
                          </th>
                          <th align="left" style={{ padding: "10px 12px" }}>
                            CC Min Date
                          </th>
                        </>
                      )}
                      <th
                        style={{
                          padding: "10px 12px",
                          textAlign: "center",
                          width: 90,
                        }}
                      >
                        Select
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {maNumberOptions.length === 0 ? (
                      <tr>
                        <td colSpan={isMix ? 2 : 4}>No MA numbers available</td>
                      </tr>
                    ) : (
                      pageRows.map((o) => {
                        const isSelected = o.value === maFormData.maNumber;
                        return (
                          <tr
                            key={o.value}
                            style={{
                              background: isSelected ? "#eff6ff" : "none",
                              cursor: "pointer",
                              borderBottom: "1px solid #e5e7eb",
                            }}
                            onMouseEnter={(e) => {
                              if (!isSelected)
                                e.currentTarget.style.background = "#f8fafc";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = isSelected
                                ? "#eff6ff"
                                : "none";
                            }}
                            onClick={() => {
                              setMaFormData((prev) => ({
                                ...prev,
                                maNumber: o.value,
                              }));
                              setMaDetailsOpen(false);
                            }}
                          >
                            <td
                              style={{ padding: "10px 12px", fontWeight: 700 }}
                            >
                              {o.label}
                            </td>
                            {!isMix && (
                              <>
                                <td
                                  style={{
                                    padding: "10px 12px",
                                    maxWidth: 260,
                                  }}
                                >
                                  {o.consigneeName || "-"}
                                </td>
                                <td
                                  style={{
                                    padding: "10px 12px",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  {fmtDate(o.ccMinDate)}
                                </td>
                              </>
                            )}
                            <td
                              style={{
                                padding: "10px 12px",
                                textAlign: "center",
                                width: 90,
                              }}
                            >
                              <button
                                type="button"
                                title={isSelected ? "Selected" : "Select"}
                                style={{
                                  ...roundBtn,
                                  cursor: isSelected ? "default" : "pointer",
                                  background: isSelected ? "#2563eb" : "#fff",
                                  boxShadow: isSelected
                                    ? "none"
                                    : "0 2px 6px rgba(37,99,235,0.35)",
                                }}
                              >
                                <FiCheckCircle
                                  size={18}
                                  color={isSelected ? "#fff" : "#2563eb"}
                                  stroke={isSelected ? "#fff" : "#2563eb"}
                                />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}
      {/* {maDetailsOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10002,
          }}
          onClick={() => setMaDetailsOpen(false)}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: 20,
              width: 650,
              maxHeight: "80vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <h3 style={{ margin: 0, fontSize: 16 }}>MA Details</h3>
              <button type="button" onClick={() => setMaDetailsOpen(false)}>
                <FiX />
              </button>
            </div>
            <table
              style={{
                width: "100%",
                fontSize: 13,
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr>
                  <th align="left">MA No</th>
                  <th align="left">Consignee</th>
                  <th align="left">CC Min Date</th>
                </tr>
              </thead>
              <tbody>
                {maNumberOptions.length === 0 ? (
                  <tr>
                    <td colSpan={3}>No MA numbers available</td>
                  </tr>
                ) : (
                  maNumberOptions.map((o) => (
                    <tr
                      key={o.value}
                      style={{
                        background:
                          o.value === maFormData.maNumber ? "#eff6ff" : "none",
                      }}
                    >
                      <td>{o.label}</td>
                      <td>{o.consigneeName || "-"}</td>
                      <td>{fmtDate(o.ccMinDate)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )} */}
      {/* JUMBO QC DETAILS - VIEW ONLY */}
      <JumboQcDecisionModal
        open={qcDecisionModal.open}
        data={qcDecisionModal}
        onClose={handleCancelQcDecision}
      />
    </div>
  );
};

export default JumboSearch;
