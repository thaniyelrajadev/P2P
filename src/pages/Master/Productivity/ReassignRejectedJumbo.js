import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { createPortal } from "react-dom";
import classes from "./ReassignRejectedJumbo.module.css";
import { useForm, Controller } from "react-hook-form";
import useFetch from "use-http";
import api from "../../../Api";
import DataTable from "./DataTable";
import RollSticker, { printRollSticker } from "./RollSticker";
import companyLogo from "../../../images/Srinidhi.jpg";
import { FaPrint, FaEllipsisV } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { alertActions } from "../../../store/alert-slice";
import DefectPopup from "./PopUp/DefectPopup";
import RollWeightPopup from "./PopUp/RollWeightPopup";

// ============================================================
// SVG ICONS
// ============================================================

const FiX = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const FiInfo = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const FiLoader = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={classes["spin-icon"]}
  >
    <line x1="12" y1="2" x2="12" y2="6" />
    <line x1="12" y1="18" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="6" y2="12" />
    <line x1="18" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
  </svg>
);

const FiEdit = () => (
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
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z" />
  </svg>
);

const FiTrash = () => (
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
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const FiPlus = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const FiFilter = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const FiScale = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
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

// ============================================================
// HELPERS
// ============================================================

const getJumboActualWeight = (item) => {
  if (item.actWeightMt != null && item.actWeightMt !== "") {
    return item.actWeightMt;
  }

  if (item.totalWeightMt != null && item.totalWeightMt !== "") {
    return item.totalWeightMt;
  }

  if (item.actualWeight != null && item.actualWeight !== "") {
    return item.actualWeight;
  }

  return null;
};

const getJumboDate = (item) => {
  const raw = item.jumboDate || item.date || "";
  return raw ? String(raw).substring(0, 10) : "";
};

// ============================================================
// COMPONENT
// ============================================================

const ReassignRejectedJumbo = () => {
  const { get, post, response } = useFetch(api, {
    cachePolicy: "no-cache",
  });

  const dispatch = useDispatch();

  // ============================================================
  // MAIN STATES
  // ============================================================

  const [productionLogs, setProductionLogs] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [currentJumbo, setCurrentJumbo] = useState(null);

  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isDefectOpen, setIsDefectOpen] = useState(false);
  const [isWeightOpen, setIsWeightOpen] = useState(false);

  // ============================================================
  // DEFECT STATES
  // ============================================================

  const [defectLoading, setDefectLoading] = useState(false);
  const [defectList, setDefectList] = useState([]);

  // ============================================================
  // ACTUAL WEIGHT STATES
  // ============================================================

  const [editingWeightJumboId, setEditingWeightJumboId] =
    useState(null);

  const [weightInput, setWeightInput] = useState("");
  const [weightSaving, setWeightSaving] = useState(false);

  // ============================================================
  // ROLL ITEM WEIGHT STATES
  // ============================================================

  

  // ============================================================
  // FILTER STATES
  // ============================================================

  const [rollNoFilter, setRollNoFilter] = useState("");
  const [fromDateFilter, setFromDateFilter] = useState("");
  const [toDateFilter, setToDateFilter] = useState("");

  const [appliedFilters, setAppliedFilters] = useState({
    rollNo: "",
    fromDate: "",
    toDate: "",
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterPopupRef = useRef(null);

  // ============================================================
  // ACTION MENU STATES
  // ============================================================

  const [activeMenuItem, setActiveMenuItem] = useState(null);
  const [menuPos, setMenuPos] = useState({
    top: 0,
    left: 0,
  });

  const menuRef = useRef(null);

  // ============================================================
  // ROLL STICKER STATES
  // ============================================================

  const [rollStickerData, setRollStickerData] = useState(null);
  const rollStickerRef = useRef(null);

  // ============================================================
  // FORM: STATUS
  // ============================================================

  const {
    register: registerStatus,
    handleSubmit: handleSubmitStatus,
    control: statusControl,
    formState: {
      isSubmitting: isStatusSubmitting,
      errors: statusErrors,
    },
  } = useForm({
    defaultValues: {
      jumboId: null,
      rollStatusId: "",
      defectReason: "",
    },
  });

  // ============================================================
  // FORM: ROLL WEIGHT
  // ============================================================

  
  // ============================================================
  // FORM: DEFECT
  // ============================================================

  const {
    register: registerDefect,
    handleSubmit: handleSubmitDefect,
    reset: resetDefectForm,
    setValue: setDefectValue,
    watch: watchDefect,
    formState: {
      errors: defectErrors,
      isSubmitting: isDefectSubmitting,
    },
  } = useForm({
    defaultValues: {
      defectLengthId: null,
      jumboId: null,
      startLength: "",
      endLength: "",
      itemLenght: "",
      gsm: "",
      deckleWidth: "",
      actualWeight: "",
      avgGsm: "",
      avgCaliper: "",
      brightness: "",
      noOfHole: "",
      remarks: "",
    },
  });

  const editingDefectId = watchDefect("defectLengthId");

 
  // ============================================================
  // CLICK OUTSIDE: FILTER POPUP
  // ============================================================

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        filterPopupRef.current &&
        !filterPopupRef.current.contains(event.target)
      ) {
        setIsFilterOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ============================================================
  // CLICK OUTSIDE: ACTION MENU
  // ============================================================

  useEffect(() => {
    if (!activeMenuItem) return;

    const handleOutsideClick = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setActiveMenuItem(null);
      }
    };

    const handleScrollOrResize = () => {
      setActiveMenuItem(null);
    };

    document.addEventListener("click", handleOutsideClick, true);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("click", handleOutsideClick, true);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [activeMenuItem]);

  // ============================================================
  // ACTION MENU TOGGLE
  // ============================================================

  const handleToggleActionMenu = (e, item) => {
    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();

    const getItemKey = (i) => i?.jumboId ?? i?.rollNo;

    setActiveMenuItem((prev) => {
      const isSame =
        prev && getItemKey(prev) === getItemKey(item);

      if (isSame) return null;

      const menuWidth = 190;

      let left = rect.right - menuWidth;

      if (left < 8) {
        left = rect.left;
      }

      setMenuPos({
        top: rect.bottom + 6,
        left,
      });

      return item;
    });
  };

  // ============================================================
  // FETCH JUMBO ROLLS
  // ============================================================

  const fetchJumboRolls = useCallback(async () => {
    try {
      const res = await post("/jumbo/search", {
        rollStatusIdList: [65, 83, 87],
      });

      let list = [];

      if (Array.isArray(res)) {
        list = res;
      } else if (res && Array.isArray(res.data)) {
        list = res.data;
      } else if (res && Array.isArray(res.result)) {
        list = res.result;
      }

      setProductionLogs(list);
    } catch (err) {
      console.error("Failed to fetch jumbo rolls:", err);
      setProductionLogs([]);
    }
  }, [post]);

  // ============================================================
  // FETCH STATUS OPTIONS
  // ============================================================

  const fetchStatusOptions = useCallback(async () => {
    try {
      const res = await post(
        "/statusMaster/loadOptionsActive",
        {
          statusType: "comApp",
        }
      );

      if (Array.isArray(res)) {
        setStatusOptions(res);
      }
    } catch (err) {
      console.error("Failed to load status options:", err);
    }
  }, [post]);

  useEffect(() => {
    fetchJumboRolls();
    fetchStatusOptions();
  }, [fetchJumboRolls, fetchStatusOptions]);

  // ============================================================
  // ROLL WEIGHT: FETCH PRODUCT OPTIONS
  // ============================================================

 
  // ============================================================
  // ROLL WEIGHT: OPEN POPUP
  // ============================================================

  const handleOpenWeightPopup = (item) => {
    if (!item || !item.jumboId) return;
  
    setCurrentJumbo(item);
    setIsWeightOpen(true);
  };
  
  // ============================================================
  // FILTERED JUMBO ROLLS
  // ============================================================

  const filteredProductionLogs = React.useMemo(() => {
    const {
      rollNo,
      fromDate,
      toDate,
    } = appliedFilters;

    return productionLogs.filter((item) => {
      const itemRollNo = String(
        item.jumboNumber || item.rollNo || ""
      ).toLowerCase();

      const rollMatch =
        !rollNo ||
        itemRollNo.includes(rollNo.toLowerCase());

      const itemDate = getJumboDate(item);

      const fromMatch =
        !fromDate ||
        (itemDate && itemDate >= fromDate);

      const toMatch =
        !toDate ||
        (itemDate && itemDate <= toDate);

      return rollMatch && fromMatch && toMatch;
    });
  }, [productionLogs, appliedFilters]);

  // ============================================================
  // FILTER SEARCH
  // ============================================================

  const handleSearch = (e) => {
    e.preventDefault();

    setAppliedFilters({
      rollNo: rollNoFilter.trim(),
      fromDate: fromDateFilter,
      toDate: toDateFilter,
    });

    setIsFilterOpen(false);
  };

  // ============================================================
  // FILTER RESET
  // ============================================================

  const handleResetFilters = () => {
    setRollNoFilter("");
    setFromDateFilter("");
    setToDateFilter("");

    setAppliedFilters({
      rollNo: "",
      fromDate: "",
      toDate: "",
    });

    setIsFilterOpen(false);
  };

  // ============================================================
  // UPDATE JUMBO STATUS
  // ============================================================

  const onSaveStatus = async (formData) => {
    try {
      const payload = {
        jumboId: formData.jumboId,
        rollStatusId: Number(formData.rollStatusId),
        defectReason: formData.defectReason || "",
      };

      const res = await post(
        "/jumbo/update-status",
        payload
      );

      if (response.ok || res !== undefined) {
        setIsStatusOpen(false);
        fetchJumboRolls();
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  // ============================================================
  // ACTUAL WEIGHT: START EDIT
  // ============================================================

  const handleStartEditWeight = (item) => {
    setEditingWeightJumboId(item.jumboId);

    const currentWeight = getJumboActualWeight(item);

    setWeightInput(
      currentWeight != null
        ? String(currentWeight)
        : ""
    );
  };

  // ============================================================
  // ACTUAL WEIGHT: SAVE
  // ============================================================

  const handleSaveWeight = async (item) => {
    if (weightSaving || weightInput === "") return;

    const enteredWeight = Number(weightInput);

    if (
      !Number.isFinite(enteredWeight) ||
      enteredWeight < 0
    ) {
      alert("Please enter a valid actual weight.");
      return;
    }

    setWeightSaving(true);

    try {
      const payload = {
        jumboId: item.jumboId,
        actWeightMt: enteredWeight,
      };

      const res = await post(
        "/jumbo/update-actual-weight",
        payload
      );

      if (response.ok || res !== undefined) {
        setProductionLogs((prev) =>
          prev.map((row) =>
            row.jumboId === item.jumboId
              ? {
                  ...row,
                  actWeightMt: enteredWeight,
                }
              : row
          )
        );

        setEditingWeightJumboId(null);
        setWeightInput("");
      }
    } catch (err) {
      console.error("Failed to save actual weight:", err);
    } finally {
      setWeightSaving(false);
    }
  };

  // ============================================================
  // FETCH DEFECTS
  // ============================================================

  const fetchDefectsForJumbo = async (jumboId) => {
    setDefectLoading(true);

    try {
      const res = await get(
        `/rolldefects/by-jumbo/${jumboId}?_t=${new Date().getTime()}`
      );

      if (Array.isArray(res)) {
        setDefectList([...res]);
      } else {
        setDefectList([]);
      }
    } catch (err) {
      console.error("Failed to load defects:", err);
      setDefectList([]);
    } finally {
      setDefectLoading(false);
    }
  };

  // ============================================================
  // BOOK ROLL
  // ============================================================

  const handleBookRoll = async (item) => {
    const confirmed = window.confirm(
      "Do you want to book the roll?"
    );

    if (!confirmed) return;

    try {
      const payload = {
        jumboId: item.jumboId,
      };

      const res = await post(
        "/jumbo/book-roll",
        payload
      );

      if (response.ok || res !== undefined) {
        await fetchJumboRolls();
      }
    } catch (err) {
      console.error("Failed to book roll:", err);
    }
  };

  // ============================================================
  // OPEN DEFECT POPUP
  // ============================================================

  const handleOpenDefectPopup = (item) => {
    setCurrentJumbo(item);
    setIsDefectOpen(true);

    resetDefectForm({
      defectLengthId: null,
      jumboId: item.jumboId,
      startLength: "",
      endLength: "",
      calWeight: "",
      remarks: "",
    });

    fetchDefectsForJumbo(item.jumboId);
  };

  // ============================================================
  // SAVE DEFECT
  // ============================================================

  const onSaveDefect = async (formData) => {
    try {
      const payload = {
        defectLengthId: formData.defectLengthId || null,

        jumboId: currentJumbo.jumboId,

        startLength: Number(formData.startLength),

        endLength: Number(formData.endLength),

        calWeight:
          formData.calWeight !== "" &&
          formData.calWeight != null
            ? Number(formData.calWeight)
            : null,

        avgGsm:
          formData.avgGsm !== "" &&
          formData.avgGsm != null
            ? Number(formData.avgGsm)
            : null,

        avgCaliper:
          formData.avgCaliper !== "" &&
          formData.avgCaliper != null
            ? Number(formData.avgCaliper)
            : null,

        brightness:
          formData.brightness !== "" &&
          formData.brightness != null
            ? Number(formData.brightness)
            : null,

        noOfHole:
          formData.noOfHole !== "" &&
          formData.noOfHole != null
            ? Number(formData.noOfHole)
            : null,

        remarks: formData.remarks || "",
      };

      const res = await post(
        "/rolldefects/save",
        payload
      );

      if (response.ok || res !== undefined) {
        resetDefectForm({
          defectLengthId: null,
          jumboId: currentJumbo.jumboId,
          startLength: "",
          endLength: "",
          calWeight: "",
          remarks: "",
          avgGsm: "",
          avgCaliper: "",
          brightness: "",
          noOfHole: "",
        });

        await fetchDefectsForJumbo(currentJumbo.jumboId);
      }
    } catch (err) {
      console.error("Failed to save defect length:", err);
    }
  };

  // ============================================================
  // EDIT DEFECT
  // ============================================================

  const handleEditDefect = (entry) => {
    setDefectValue(
      "defectLengthId",
      entry.defectLengthId
    );

    setDefectValue("jumboId", entry.jumboId);

    setDefectValue(
      "startLength",
      entry.startLength ?? ""
    );

    setDefectValue(
      "endLength",
      entry.endLength ?? ""
    );

    setDefectValue(
      "calWeight",
      entry.calWeight ?? entry.actualWeight ?? ""
    );

    setDefectValue("avgGsm", entry.avgGsm ?? "");
    setDefectValue("avgCaliper", entry.avgCaliper ?? "");
    setDefectValue("brightness", entry.brightness ?? "");
    setDefectValue("noOfHole", entry.noOfHole ?? "");

    setDefectValue("remarks", entry.remarks || "");
  };

  // ============================================================
  // DELETE DEFECT
  // ============================================================

  const handleDeleteDefect = async (defectLengthId) => {
    try {
      const res = await post(
        `/rolldefects/delete/${defectLengthId}`,
        {}
      );

      if (response.ok || res !== undefined) {
        if (editingDefectId === defectLengthId) {
          resetDefectForm({
            defectLengthId: null,
            jumboId: currentJumbo.jumboId,
            startLength: "",
            endLength: "",
            calWeight: "",
            remarks: "",
            avgGsm: "",
            avgCaliper: "",
            brightness: "",
            noOfHole: "",
          });
        }

        await fetchDefectsForJumbo(currentJumbo.jumboId);
      }
    } catch (err) {
      console.error("Failed to delete defect length:", err);
    }
  };

  // ============================================================
  // ROLL STICKER DATA
  // ============================================================

  const getRollStickerData = (item) => {
    const firstItem =
      Array.isArray(item?.items) && item.items.length > 0
        ? item.items[0]
        : {};

    const rollNo =
      item?.jumboNumber ||
      item?.rollNo ||
      "-";

    const lotNo =
      item?.batchNo ||
      item?.lotNo ||
      firstItem?.batchNo ||
      "-";

    const date = item?.jumboDate
      ? String(item.jumboDate).substring(0, 10)
      : item?.date || "-";

    const product =
      item?.product ||
      item?.quality ||
      firstItem?.product ||
      firstItem?.quality ||
      "-";

    const gsm = item?.gsm ?? firstItem?.gsm ?? "-";

    const deckleWidth = item?.deckleWidth ?? "-";

    return {
      company: "SRIPATHI",
      parentRollNo: rollNo,
      lotNo: lotNo,
      date: date,
      quality: product,
      gsm: gsm,
      rate: deckleWidth,
      actWeightMt: item?.actWeightMt ?? null,
      calWeight: item?.calWeight ?? null,
    };
  };

  // ============================================================
  // PRINT ROLL STICKER
  // ============================================================

  const handlePrintRollSticker = (e, item) => {
    if (e) e.stopPropagation();

    if (!item) {
      alert("Roll information is not available.");
      return;
    }

    const stickerData = getRollStickerData(item);

    if (
      !stickerData.parentRollNo ||
      stickerData.parentRollNo === "-"
    ) {
      alert("Roll number is not available.");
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
        console.error(
          "Failed to print Roll Sticker:",
          error
        );
      } finally {
        setRollStickerData(null);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [rollStickerData]);

  // ============================================================
  // MAIN TABLE COLUMNS
  // ============================================================

  const mainColumns = [
    {
      key: "rollNo",
      label: "Roll No",
      render: (item) => (
        <span className={classes["roll-badge"]}>
          {item.jumboNumber || item.rollNo || "-"}
        </span>
      ),
    },

    {
      key: "batchNo",
      label: "Lot No",
      render: (item) => {
        const lotNo = String(item.batchNo || "-")
          .split(",")
          .map((value) => value.trim())
          .join(", ");

        return (
          <div
            style={{
              width: "140px",
              maxWidth: "140px",
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              lineHeight: 1.5,
              fontSize: "12px",
            }}
          >
            {lotNo}
          </div>
        );
      },
    },

    {
      key: "date",
      label: "Date",
      render: (item) =>
        item.jumboDate
          ? String(item.jumboDate).substring(0, 10)
          : item.date || "-",
    },

    {
      key: "shift",
      label: "Shift",
      render: (item) => (
        <strong>{item.shift || "A"}</strong>
      ),
    },

    {
      key: "startTime",
      label: "Start Time",
      render: (item) => item.startTime || "-",
    },

    {
      key: "endTime",
      label: "End Time",
      render: (item) => item.endTime || "-",
    },

    {
      key: "actualWeight",
      label: "Actual Weight (MT)",
      render: (item) => {
        const actualWeight = getJumboActualWeight(item);

        return editingWeightJumboId === item.jumboId ? (
          <div
            style={{
              display: "inline-flex",
              gap: "4px",
              alignItems: "center",
            }}
          >
            <input
              type="number"
              step="0.001"
              min="0"
              autoFocus
              value={weightInput}
              onChange={(e) =>
                setWeightInput(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSaveWeight(item);
                }
              }}
              placeholder="Enter weight"
              style={{
                width: "90px",
                padding: "4px 6px",
                borderRadius: "4px",
                border: "1px solid #198754",
                fontSize: "13px",
              }}
            />

            <button
              type="button"
              disabled={
                weightSaving ||
                weightInput === ""
              }
              onClick={() => handleSaveWeight(item)}
              title="Enter"
              style={{
                padding: "4px 8px",
                border: "none",
                borderRadius: "4px",
                background: "#198754",
                color: "#fff",
                fontSize: "12px",
                fontWeight: "600",
                cursor:
                  weightSaving || weightInput === ""
                    ? "not-allowed"
                    : "pointer",
              }}
            >
              {weightSaving ? "..." : "Enter"}
            </button>
          </div>
        ) : (
          <span
            onClick={() => handleStartEditWeight(item)}
            title="Click to enter actual weight"
            style={{
              cursor: "pointer",
              display: "inline-block",
              minWidth: "40px",
              padding: "2px 6px",
              borderRadius: "4px",
              border: "1px dashed #ccc",
              color:
                actualWeight != null
                  ? "inherit"
                  : "#999",
            }}
          >
            {actualWeight != null
              ? actualWeight
              : "Click to enter"}
          </span>
        );
      },
    },

    {
      key: "bookedWeightMt",
      label: "B.Wgt",
      render: (item) => item.bookedWeightMt || "-",
    },

    {
      key: "defectReason",
      label: "Defect Reason",
      render: (item) => item.defectReason || "-",
    },

    {
      key: "status",
      label: "Status",
      render: (item) => {
        const canBookRoll =
          Number(item.isAllBatchAccessible) === 1;

        return (
          <span
            className={classes["status-tag"]}
            onClick={() => {
              /* if (!canBookRoll) {
                dispatch(
                  alertActions.showAlertHandler({
                    showAlert: true,
                    alertMessage:
                      "This roll cannot be booked because one or more LOT are not having MA, Please Contact Planing Team To Release MA",
                    alertVariant: "danger",
                  })
                );

                return;
              } */

              handleBookRoll(item);
            }}
            // style={{
            //   cursor: canBookRoll
            //     ? "pointer"
            //     : "not-allowed",
            //   opacity: canBookRoll ? 1 : 0.5,
            // }}

            style={{
              cursor:  "pointer",
              opacity: 1,
            }}
            title={
              canBookRoll
                ? "Click to book roll"
                : "Booking disabled: one or more batches are not scheduled"
            }
          >
            {item.statusMaster?.statusName ||
              item.status ||
              "OPEN"}
          </span>
        );
      },
    },

    {
      key: "remarks",
      label: "Remarks",
      render: (item) => item.remarks || "-",
    },

    {
      key: "actions",
      label: "Actions",
      align: "center",
      nowrap: true,
      render: (item) => (
        <button
          type="button"
          className={classes["dot-menu-btn"] || ""}
          onClick={(e) =>
            handleToggleActionMenu(e, item)
          }
          title="Actions"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "6px",
          }}
        >
          <FaEllipsisV color="#2563eb" />
        </button>
      ),
    },
  ];

  // ============================================================
  // DEFECT TABLE COLUMNS
  // ============================================================

  const defectColumns = [
    {
      key: "startLength",
      label: "Start Length",
      render: (entry) => entry.startLength ?? "-",
    },
    {
      key: "endLength",
      label: "End Length",
      render: (entry) => entry.endLength ?? "-",
    },
    {
      key: "avgGsm",
      label: "Avg. GSM",
      render: (entry) => entry.avgGsm ?? "-",
    },
    {
      key: "avgCaliper",
      label: "Avg. Caliper",
      render: (entry) => entry.avgCaliper ?? "-",
    },
    {
      key: "brightness",
      label: "Brightness",
      render: (entry) => entry.brightness ?? "-",
    },
    {
      key: "noOfHole",
      label: "No. of Hole",
      render: (entry) => entry.noOfHole ?? "-",
    },
    {
      key: "remarks",
      label: "Remarks",
      render: (entry) => entry.remarks || "-",
    },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (entry) => (
        <div
          style={{
            display: "inline-flex",
            gap: "6px",
          }}
        >
          <button
            type="button"
            className={classes["icon-btn"]}
            title="Edit"
            onClick={() => handleEditDefect(entry)}
          >
            <FiEdit />
          </button>

          <button
            type="button"
            className={`${classes["icon-btn"]} ${classes["danger"]}`}
            title="Delete"
            onClick={() =>
              handleDeleteDefect(entry.defectLengthId)
            }
          >
            <FiTrash />
          </button>
        </div>
      ),
    },
  ];


  return (
    <div className={classes["jumbo-dashboard"]}>
      <div
        className={`${classes["master-panel"]} ${classes["panel-full"]}`}
      >
        {/* ======================================================
            HEADER
        ====================================================== */}

        <div
          className={classes["panel-header"]}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h2>Book Roll</h2>
          </div>

          {/* FILTER BUTTON */}

          <div
            ref={filterPopupRef}
            style={{ position: "relative" }}
          >
            <button
              type="button"
              onClick={() =>
                setIsFilterOpen((prev) => !prev)
              }
              title={
                isFilterOpen
                  ? "Hide filters"
                  : "Show filters"
              }
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "36px",
                height: "36px",
                border: "1px solid #dee2e6",
                borderRadius: "6px",
                background: isFilterOpen
                  ? "#e7f1ff"
                  : "#fff",
                color: isFilterOpen
                  ? "#0d6efd"
                  : "#495057",
                cursor: "pointer",
              }}
            >
              <FiFilter />
            </button>

            {/* FILTER POPUP */}

            {isFilterOpen && (
              <form
                onSubmit={handleSearch}
                style={{
                  position: "absolute",
                  top: "44px",
                  right: 0,
                  zIndex: 50,
                  width: "320px",
                  padding: "14px",
                  border: "1px solid #dee2e6",
                  borderRadius: "8px",
                  background: "#fff",
                  boxShadow:
                    "0 10px 28px rgba(0, 0, 0, 0.16)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label
                    style={{
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    Roll No
                  </label>

                  <input
                    type="text"
                    placeholder="Search Roll No"
                    value={rollNoFilter}
                    onChange={(e) =>
                      setRollNoFilter(e.target.value)
                    }
                    style={{
                      padding: "8px 10px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      fontSize: "13px",
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label
                    style={{
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    From Date
                  </label>

                  <input
                    type="date"
                    value={fromDateFilter}
                    onChange={(e) =>
                      setFromDateFilter(e.target.value)
                    }
                    style={{
                      padding: "8px 10px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      fontSize: "13px",
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <label
                    style={{
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    To Date
                  </label>

                  <input
                    type="date"
                    value={toDateFilter}
                    onChange={(e) =>
                      setToDateFilter(e.target.value)
                    }
                    style={{
                      padding: "8px 10px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      fontSize: "13px",
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: "8px",
                  }}
                >
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    style={{
                      padding: "8px 14px",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      background: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Reset
                  </button>

                  <button
                    type="submit"
                    style={{
                      padding: "8px 16px",
                      border: "none",
                      borderRadius: "4px",
                      background: "#0d6efd",
                      color: "#fff",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Search
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* ======================================================
            MAIN TABLE
        ====================================================== */}

        <DataTable
          columns={mainColumns}
          data={filteredProductionLogs}
          rowKey={(item) =>
            item.jumboId || item.jumboNumber
          }
          emptyMessage={
            productionLogs.length === 0
              ? "No Jumbo Rolls found."
              : "No rolls match the selected filters."
          }
        />
      </div>

      {/* ======================================================
          HIDDEN ROLL STICKER TEMPLATE
      ====================================================== */}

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

      {/* ======================================================
          ACTION MENU
      ====================================================== */}

      {activeMenuItem &&
        createPortal(
          <div
            ref={menuRef}
            className={classes["action-popup"] || ""}
            style={{
              position: "fixed",
              top: menuPos.top,
              left: menuPos.left,
              zIndex: 9999,
              background: "#fff",
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              boxShadow:
                "0 4px 14px rgba(0,0,0,0.12)",
              minWidth: 190,
              overflow: "hidden",
            }}
          >
            {(() => {
              const item = activeMenuItem;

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

              return (
                <>
                  <button
                    type="button"
                    style={menuItemStyle}
                    onClick={() => {
                      handleOpenDefectPopup(item);
                      setActiveMenuItem(null);
                    }}
                  >
                    <FiInfo />
                    <span>Defect Lengths</span>
                  </button>

                  <button
                    type="button"
                    style={menuItemStyle}
                    onClick={() => {
                      handleOpenWeightPopup(item);
                      setActiveMenuItem(null);
                    }}
                  >
                    <FiScale />
                    <span>Weight Details</span>
                  </button>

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
                </>
              );
            })()}
          </div>,
          document.body
        )}

      {/* ======================================================
          STATUS POPUP
      ====================================================== */}

      {isStatusOpen && (
        <div
          className={classes["popup-overlay"]}
          onClick={() => setIsStatusOpen(false)}
        >
          <div
            className={classes["popup-box"]}
            style={{ maxWidth: "440px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={classes["popup-header"]}>
              <strong>
                Update Status {" "}
                {currentJumbo?.jumboNumber ||
                  currentJumbo?.rollNo}
              </strong>

              <button
                type="button"
                onClick={() => setIsStatusOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                }}
              >
                <FiX />
              </button>
            </div>

            <div className={classes["popup-body"]}>
              <form
                onSubmit={handleSubmitStatus(onSaveStatus)}
                className={classes["status-form"]}
              >
                <input
                  type="hidden"
                  {...registerStatus("jumboId")}
                />

                <div className={classes["form-group"]}>
                  <label className={classes["form-label"]}>
                    Status
                  </label>

                  <Controller
                    name="rollStatusId"
                    control={statusControl}
                    rules={{
                      required: "Status is required",
                    }}
                    render={({ field }) => (
                      <select
                        {...field}
                        value={field.value ?? ""}
                        className={classes["form-select"]}
                      >
                        <option value="">
                          Select Status
                        </option>

                        {statusOptions.map((st) => (
                          <option
                            key={st.value}
                            value={String(st.value)}
                          >
                            {st.label}
                          </option>
                        ))}
                      </select>
                    )}
                  />

                  {statusErrors.rollStatusId && (
                    <span className={classes["field-error"]}>
                      {statusErrors.rollStatusId.message}
                    </span>
                  )}
                </div>

                <div className={classes["form-group"]}>
                  <label className={classes["form-label"]}>
                    Defect Reason
                  </label>

                  <textarea
                    rows={3}
                    placeholder="Enter remarks..."
                    {...registerStatus("defectReason")}
                    className={classes["form-textarea"]}
                  />
                </div>

                <div className={classes["popup-footer"]}>
                  <button
                    type="button"
                    onClick={() => setIsStatusOpen(false)}
                    className={classes["btn-cancel"]}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isStatusSubmitting}
                    className={classes["btn-save"]}
                  >
                    {isStatusSubmitting
                      ? "Saving..."
                      : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================
          DEFECT POPUP
      ====================================================== */}

      <DefectPopup
        isOpen={isDefectOpen}
        onClose={() => setIsDefectOpen(false)}
        currentJumbo={currentJumbo}
      />

      {/* ======================================================
          WEIGHT POPUP
      ====================================================== */}

     

<RollWeightPopup
  isOpen={isWeightOpen}
  onClose={() => setIsWeightOpen(false)}
  currentJumbo={currentJumbo}
  onChanged={fetchJumboRolls}
/>
      
    </div>
  );
};

export default ReassignRejectedJumbo;