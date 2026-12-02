import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import classes from "./jumbo.module.css";
import { useSelector, useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import Barcode from "react-barcode";
import { FaPrint, FaSpinner, FaTimesCircle } from "react-icons/fa";
import { alertActions } from "../../../store/alert-slice";
import BatchTransferModal from "./BatchTransferModal";
import DataTable from "./DataTable";
import DefectLengthsModal from "./DefectLengthsModal";
import { STATIC_JUMBO_ROLLS, STATIC_BATCH_OPTIONS } from "./jumboRollsData";
import { useFetch } from "use-http";
import api from "../../../Api";
import { generateToken } from "../../../Components/GenerateToken";

const API_BASE_URL = "/api/jumbo-rolls";
const SIMULATED_DELAY_MS = 350;

const simulate = (value) =>
    new Promise((resolve) => {
        setTimeout(() => resolve(value), SIMULATED_DELAY_MS);
    });

const fetchBatchOptions = async () => {
    // return fetch(`${API_BASE_URL}/batch-options`).then((res) => res.json());
    return simulate([...STATIC_BATCH_OPTIONS]);
};

const createJumboRoll = async (payload) => {
    // return fetch(`${API_BASE_URL}`, {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(payload),
    // }).then((res) => res.json());
    return simulate(payload);
};



const FiPlus = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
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
const FiFilter = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
);
// Single "View" action icon (replaces the old dot-menu + Edit/Defects popup)
const FiEye = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);

// ---- Local style tokens (kept inline so no jumbo.module.css edits are required) ----
const DARK_BG = "#1b2534";       // matches the dark navy table header / sidebar theme
const DARK_BG_HOVER = "#26334a";
const DARK_BORDER = "#2f3c52";
// Slightly larger base font size for the table body text.
const TABLE_FONT_SIZE = "14.5px";

const getTodayDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

// Strip a leading "BATCH-" (case-insensitive) so badges only show the number
const stripBatchLabel = (val) => String(val ?? "").replace(/^batch-/i, "");

const JumboSearch = () => {
    const { get, post, put, loading } = useFetch(api);
    
    const dispatch = useDispatch();
    // const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const activityId = useSelector((state) => state.sideBar.activityId);

    const [data, setData] = useState([]);
    const [batchOptions, setBatchOptions] = useState([]);
    const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    // ---- Date range filter (From Date / To Date) ----
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [appliedFromDate, setAppliedFromDate] = useState("");
    const [appliedToDate, setAppliedToDate] = useState("");
    const filterRef = useRef(null);

    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [drawerMode, setDrawerMode] = useState("production"); // 'production' | 'barcodeView'
    const [savedRollInfo, setSavedRollInfo] = useState(null);

    // ---- Rows that have already been sent/rewound successfully (disabled) ----
    const [sentRollIds, setSentRollIds] = useState(() => new Set());
    const [sendingRollId, setSendingRollId] = useState(null);
    const [isSending,setIsSending]=useState(false);
    // ---- Defect Lengths modal state ----
    const [isDefectModalOpen, setIsDefectModalOpen] = useState(false);
    const [defectTargetItem, setDefectTargetItem] = useState(null);
    const [batchTooltip, setBatchTooltip] = useState(null);
    const plantId = "1";
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors },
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

    const selectedBatchNos = watch("batchNos") || [];

    const showAlert = (message, type = "success") => {
        dispatch(
            alertActions.showAlertHandler({
                showAlert: true,
                alertMessage: message,
                alertVariant: type,
            })
        );
    };

    // ---- Dynamic data load (dummy API today, real backend later  no other
    //      code needs to change when jumboRollsApi.js starts hitting a real endpoint) ----
    useEffect(() => {
        let isMounted = true;

        const loadData = async () => {
            setInitialLoading(true);
            try {
                const [rolls, batches] = await Promise.all([
                    fetchJumboRolls(),
                    fetchBatchOptions(),
                ]);
                if (isMounted) {
                    setData(rolls);
                    setBatchOptions(batches);
                }
            } catch (err) {
                if (isMounted) {
                    showAlert("Failed to load Jumbo Roll data", "danger");
                }
            } finally {
                if (isMounted) setInitialLoading(false);
            }
        };

        loadData();
        return () => {
            isMounted = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


/* const fetchJumboRolls = async () => {
    // return fetch(`${API_BASE_URL}`).then((res) => res.json());
    return simulate([...STATIC_JUMBO_ROLLS]);
};
 */



const fetchJumboRolls = async () => {
    try {
    
  
      const res = await post("/jumbo/search", {
        _t: Date.now(),
        plantId: plantId,
        
        "random" : generateToken()
      });
  console.log("result ====>", res)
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

    const handleBatchMouseEnter = (e, text) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setBatchTooltip({
            text,
            top: rect.top - 8, // above the cell
            left: rect.left + rect.width / 2,
        });
    };

    const handleBatchMouseLeave = () => setBatchTooltip(null);

    const handleOpenAddForm = () => {
        reset({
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
        setSavedRollInfo(null);
        setDrawerMode("production");
        setIsPanelOpen(true);
    };

    const handleRemoveBatchBadge = (batchToRemove) => {
        const updated = selectedBatchNos.filter((b) => b !== batchToRemove);
        setValue("batchNos", updated, { shouldValidate: true });
    };

    const generateTimeOptions = (interval = 30) => {
        const options = [];
        for (let minutes = 0; minutes < 24 * 60; minutes += interval) {
            const hh24 = Math.floor(minutes / 60);
            const mm = String(minutes % 60).padStart(2, "0");
            const period = hh24 >= 12 ? "PM" : "AM";
            let hh12 = hh24 % 12;
            if (hh12 === 0) hh12 = 12;
            const label = `${String(hh12).padStart(2, "0")}:${mm} ${period}`;
            options.push(label);
        }
        return options;
    };
    const TIME_OPTIONS = generateTimeOptions(30);

    const onSubmitProduction = async (formData) => {
        if (!selectedBatchNos || selectedBatchNos.length === 0) {
            showAlert("Please select at least one Batch Number", "danger");
            return;
        }

        // setLoading(true);

        const batchNoStr = selectedBatchNos.join(",");
        const cWeightNum = formData.cWeight ? Number(formData.cWeight) : null;
        const aWeightNum = formData.aWeight ? Number(formData.aWeight) : null;
        const deckleNum = formData.deckleWidth ? Number(formData.deckleWidth) : null;

        const nextId = data.reduce((max, item) => Math.max(max, item.jumboId || 0), 0) + 1;
        const generatedNumber = `JR-2026-${String(nextId).padStart(4, "0")}`;

        const newRoll = {
            jumboId: nextId,
            jumboNumber: generatedNumber,
            jumboDate: formData.date,
            shift: formData.shift,
            startTime: formData.startTime,
            endTime: formData.endTime,
            totalWeightMt: cWeightNum,
            actWeightMt: aWeightNum,
            deckleWidth: deckleNum,
            remarks: formData.remarks,
            batchNos: selectedBatchNos,
            batchNo: batchNoStr,
        };

        try {
            // Dummy API call today  swap the implementation inside
            // jumboRollsApi.js for a real POST once the backend exists.
            const saved = await createJumboRoll(newRoll);

            setData((prev) => [...prev, saved]);
            setBatchOptions((prev) => Array.from(new Set([...prev, ...selectedBatchNos])));

            showAlert(`Jumbo Roll ${generatedNumber} created successfully!`);
            setSavedRollInfo({ rollNo: generatedNumber, qty: formData.aWeight });
            setDrawerMode("barcodeView");
        } catch (err) {
            showAlert("Failed to create Jumbo Roll. Please try again.", "danger");
        } finally {
            // setLoading(false);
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
            <div class="qty">Qty: ${qty || "-"}</div>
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

    const getItemDateString = (item) =>
        item.jumboDate ? String(item.jumboDate).substring(0, 10) : item.date || "";

    const filteredData = data.filter((item) => {
        const matchesSearch = (item.jumboNumber || item.rollNo || "")
            .toLowerCase()
            .includes(searchTerm.trim().toLowerCase());

        if (!matchesSearch) return false;

        if (appliedFromDate || appliedToDate) {
            const itemDate = getItemDateString(item);
            if (!itemDate) return false;
            if (appliedFromDate && itemDate < appliedFromDate) return false;
            if (appliedToDate && itemDate > appliedToDate) return false;
        }

        return true;
    });

    const getItemKey = (item) => item?.jumboId ?? item?.rollNo;
    const isRowSent = (item) => sentRollIds.has(getItemKey(item));

    // Style applied to every cell of a row once it has been sent/rewound,
    // so the whole row reads as disabled rather than just the button.
    const getRowCellStyle = (item) =>
        isRowSent(item)
            ? { opacity: 0.5, pointerEvents: "none", filter: "grayscale(15%)" }
            : {};

    // ---- Date filter popover: close on outside click ----
    useEffect(() => {
        if (!isFilterOpen) return;

        const handleOutsideClick = (e) => {
            if (filterRef.current && !filterRef.current.contains(e.target)) {
                setIsFilterOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick, true);
        return () => document.removeEventListener("mousedown", handleOutsideClick, true);
    }, [isFilterOpen]);

    const handleApplyDateFilter = () => {
        setAppliedFromDate(fromDate);
        setAppliedToDate(toDate);
        setIsFilterOpen(false);
    };

    const handleClearDateFilter = () => {
        setFromDate("");
        setToDate("");
        setAppliedFromDate("");
        setAppliedToDate("");
        setIsFilterOpen(false);
    };

    const isDateFilterActive = Boolean(appliedFromDate || appliedToDate);

    // ---- Defect Lengths modal handlers ----
    const handleOpenDefectModal = (item) => {
        setDefectTargetItem(item);
        setIsDefectModalOpen(true);
    };
    const handleCloseDefectModal = () => {
        setIsDefectModalOpen(false);
        setDefectTargetItem(null);
    };

    // ---- Send Rewind: dummy API call, then disable the row on success ----
    const handleSendRewind = async (e, item) => {
        e.stopPropagation();
       const rollNumber = item?.jumboNumber;
      
       setIsSending(true);
        try {
          
          const payload = {
            jumboId: item?.jumboId,
            jumboNumber: item?.jumboNumber,
          };
    
          const res = await post("/jumbo/updateStatus", payload);
    
          if (res) {
            showAlert(`Roll ${rollNumber} has been successfully sent to Rewind`, "success");
            await fetchJumboRolls();
          
          } else {
            showAlert("Failed to Save. Please try again.", "danger");
          }
        } catch (err) {
            showAlert(`Failed to send/rewind Roll ${rollNumber}. Please try again.`, "danger");
        } finally {
            setIsSending(false);
        }
    };

    // ---- DataTable column config ----
    const columns = [
        {
            key: "rollNo",
            label: "Roll No",
            render: (item) => (
                <span style={getRowCellStyle(item)}>
                    <span className={classes["roll-badge"]} style={{ fontSize: TABLE_FONT_SIZE }}>
                        {item.jumboNumber || item.rollNo || "-"}
                    </span>
                </span>
            ),
        },
        {
            key: "date",
            label: "Date",
            render: (item) => (
                <span style={{ ...getRowCellStyle(item), fontSize: TABLE_FONT_SIZE }}>
                    {item.jumboDate ? String(item.jumboDate).substring(0, 10) : item.date || "-"}
                </span>
            ),
        },
        {
            key: "batches",
            label: "Batches",
            render: (item) => {
                const batchList = Array.isArray(item.batchNos)
                    ? item.batchNos
                    : (item.batchNo || "")
                        .split(",")
                        .map((b) => b.trim())
                        .filter(Boolean);

                if (batchList.length === 0) {
                    return (
                        <span className={classes["col-batches"]} style={{ ...getRowCellStyle(item), fontSize: TABLE_FONT_SIZE }}>
                            -
                        </span>
                    );
                }

                const displayLabel = stripBatchLabel(batchList[0]);
                const extraCount = batchList.length - 1;
                const tooltipText = batchList.map(stripBatchLabel).join(", ");

                return (
                    <span
                        className={classes["col-batches"]}
                        style={{
                            ...getRowCellStyle(item),
                            cursor: "default",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            fontSize: TABLE_FONT_SIZE,
                        }}
                        onMouseEnter={(e) => handleBatchMouseEnter(e, tooltipText)}
                        onMouseLeave={handleBatchMouseLeave}
                    >
                        {displayLabel}
                        {extraCount > 0 && (
                            <span
                                style={{
                                    background: DARK_BG,
                                    color: "#fff",
                                    borderRadius: 4,
                                    padding: "1px 6px",
                                    fontSize: 11.5,
                                    fontWeight: 700,
                                }}
                            >
                                +{extraCount}
                            </span>
                        )}
                    </span>
                );
            },
        },
        {
            key: "shift",
            label: "Shift",
            render: (item) => (
                <strong style={{ ...getRowCellStyle(item), fontSize: TABLE_FONT_SIZE }}>
                    {item.shift || "A"}
                </strong>
            ),
        },
        {
            key: "startTime",
            label: "Start Time",
            render: (item) => (
                <span style={{ ...getRowCellStyle(item), fontSize: TABLE_FONT_SIZE }}>
                    {item.startTime || "-"}
                </span>
            ),
        },
        {
            key: "endTime",
            label: "End Time",
            render: (item) => (
                <span style={{ ...getRowCellStyle(item), fontSize: TABLE_FONT_SIZE }}>
                    {item.endTime || "-"}
                </span>
            ),
        },
        {
            key: "aWeight",
            label: "A.Wgt (MT)",
            render: (item) => (
                <span style={{ ...getRowCellStyle(item), fontSize: TABLE_FONT_SIZE }}>
                    {item.actWeightMt || item.totalWeightMt || item.aWeight || "-"}
                </span>
            ),
        },
        {
            key: "deckleWidth",
            label: "Deckle ",
            render: (item) => (
                <span style={{ ...getRowCellStyle(item), fontSize: TABLE_FONT_SIZE }}>
                    {item.deckleWidth || "-"}
                </span>
            ),
        },{
            key: "StatusMaster?.StatusName",
            label: "Status",
            render: (item) => (
                <span style={{ ...getRowCellStyle(item), fontSize: TABLE_FONT_SIZE }}>
                    {item?.statusMaster?.statusName || "-"}
                </span>
            ),
        },
        {
            key: "status",
            label: "Rewind",
            align: "center",
            nowrap: true,
            render: (item) => {
                const isSent = item?.rollStatusId === 88;
                const canSendRewind = item?.rollStatusId === 81;
        
                return (
                    <button
                        type="button"
                        className={classes["status-sendrewind-btn"]}
                        disabled={!canSendRewind || isSending}
                        onClick={(e) => handleSendRewind(e, item)}
                        title={
                            isSent
                                ? "Already sent"
                                : canSendRewind
                                    ? "Send / Rewind"
                                    : "Not available"
                        }
                        style={{
                            fontSize: TABLE_FONT_SIZE,
                            opacity: !canSendRewind || isSending ? 0.55 : 1,
                            cursor:
                                !canSendRewind || isSending
                                    ? "not-allowed"
                                    : "pointer",
                        }}
                    >
                        {isSending
                            ? "Sending..."
                            : canSendRewind
                                ? "Send Rewind"
                                : isSent
                                    ? "Sent"
                                    : "N/A"}
                    </button>
                );
            },
        },
        {
            key: "actions",
            label: "Defects",
            align: "center",
            nowrap: true,
            render: (item) => {
                const disabled = isRowSent(item);
                return (
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleOpenDefectModal(item);
                        }}
                        title="View"
                        disabled={disabled}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            fontSize: TABLE_FONT_SIZE,
                            fontWeight: 600,
                            color: disabled ? "#94a3b8" : "#298cc5ff",
                            background: "none",
                            border: `1px solid ${disabled ? "#e2e8f0" : "#add1f3ff"}`,
                            borderRadius: 8,
                            padding: "4px 12px",
                            cursor: disabled ? "not-allowed" : "pointer",
                            opacity: disabled ? 0.6 : 1,
                        }}
                    >
                        <FiEye />
                    </button>
                );
            },
        },
    ];

    return (
        <div className={classes["jumbo-dashboard"]}>
            {/* Master View Layout Table */}
            <div
                className={`${classes["master-panel"]} ${isPanelOpen && drawerMode !== "production"
                    ? classes["panel-collapsed"]
                    : isPanelOpen && drawerMode === "production"
                        ? classes["panel-half"]
                        : ""
                    }`}
            >
                <div className={classes["panel-header"]}>
                    <div>
                        <h2>Plan Rewind</h2>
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

                        {/* ---- Date range filter (icon + popover) ---- */}
                        <div style={{ position: "relative" }} ref={filterRef}>
                            <button
                                type="button"
                                onClick={() => {
                                    setFromDate(appliedFromDate);
                                    setToDate(appliedToDate);
                                    setIsFilterOpen((prev) => !prev);
                                }}
                                title="Filter by date"
                                style={{
                                    width: 34,
                                    height: 34,
                                    minWidth: 34,
                                    borderRadius: 6,
                                    background: isDateFilterActive ? DARK_BG : "#fff",
                                    border: `1px solid ${isDateFilterActive ? DARK_BG : "#d7dde5"}`,
                                    color: isDateFilterActive ? "#fff" : "#475569",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    cursor: "pointer",
                                    position: "relative",
                                }}
                            >
                                <FiFilter />
                                {isDateFilterActive && (
                                    <span
                                        style={{
                                            position: "absolute",
                                            top: -4,
                                            right: -4,
                                            width: 8,
                                            height: 8,
                                            borderRadius: "50%",
                                            background: "#22c55e",
                                            border: "1px solid #fff",
                                        }}
                                    />
                                )}
                            </button>

                            {isFilterOpen && (
                                <div
                                    style={{
                                        position: "absolute",
                                        top: "calc(100% + 8px)",
                                        right: 0,
                                        zIndex: 50,
                                        background: "#fff",
                                        border: "1px solid #e0e0e0",
                                        borderRadius: 8,
                                        boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
                                        padding: 14,
                                        width: 260,
                                    }}
                                >
                                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                        <div>
                                            <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4, color: "#334155" }}>
                                                From Date
                                            </label>
                                            <input
                                                type="date"
                                                value={fromDate}
                                                max={toDate || undefined}
                                                onChange={(e) => setFromDate(e.target.value)}
                                                style={{
                                                    width: "100%",
                                                    height: 34,
                                                    padding: "0 8px",
                                                    border: "1px solid #cbd5e1",
                                                    borderRadius: 6,
                                                    fontSize: 13,
                                                    boxSizing: "border-box",
                                                }}
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 4, color: "#334155" }}>
                                                To Date
                                            </label>
                                            <input
                                                type="date"
                                                value={toDate}
                                                min={fromDate || undefined}
                                                onChange={(e) => setToDate(e.target.value)}
                                                style={{
                                                    width: "100%",
                                                    height: 34,
                                                    padding: "0 8px",
                                                    border: "1px solid #cbd5e1",
                                                    borderRadius: 6,
                                                    fontSize: 13,
                                                    boxSizing: "border-box",
                                                }}
                                            />
                                        </div>

                                        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }}>
                                            <button
                                                type="button"
                                                onClick={handleClearDateFilter}
                                                style={{
                                                    padding: "6px 12px",
                                                    fontSize: 12.5,
                                                    fontWeight: 600,
                                                    background: "#fff",
                                                    border: "1px solid #cbd5e1",
                                                    borderRadius: 6,
                                                    color: "#475569",
                                                    cursor: "pointer",
                                                }}
                                            >
                                                Clear
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleApplyDateFilter}
                                                style={{
                                                    padding: "6px 14px",
                                                    fontSize: 12.5,
                                                    fontWeight: 600,
                                                    background: DARK_BG,
                                                    border: `1px solid ${DARK_BG}`,
                                                    borderRadius: 6,
                                                    color: "#fff",
                                                    cursor: "pointer",
                                                }}
                                            >
                                                Apply
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {Number(activityId) === 224 && (
                            <button className={classes["btn-primary"]} onClick={handleOpenAddForm}>
                                <FiPlus /> Create New Roll
                            </button>
                        )}
                    </div>
                </div>

                <DataTable
                    columns={columns}
                    data={filteredData}
                    rowKey={getItemKey}
                    emptyMessage={
                        initialLoading
                            ? "Loading jumbo rolls..."
                            : 'No rolls found. Click "Create New Roll" to add one.'
                    }
                />

                {/* Hidden barcodes kept in DOM for print generation (one per row) */}
                <div style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
                    {filteredData.map((item, index) => {
                        const rollNumber = item.jumboNumber || item.rollNo || `ROLL-${index}`;
                        return (
                            <Barcode
                                key={rollNumber}
                                id={`barcode-jumbo-${rollNumber}`}
                                value={rollNumber}
                                width={1.2}
                                height={40}
                                fontSize={10}
                            />
                        );
                    })}
                </div>
            </div>

            {/* Batch tooltip, rendered outside the table via portal so it's never clipped */}
            {batchTooltip &&
                createPortal(
                    <div
                        style={{
                            position: "fixed",
                            top: batchTooltip.top,
                            left: batchTooltip.left,
                            transform: "translate(-50%, -100%)",
                            background: DARK_BG,
                            color: "#fff",
                            padding: "6px 10px",
                            borderRadius: 6,
                            fontSize: 12.5,
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                            boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
                            zIndex: 10000,
                            pointerEvents: "none",
                        }}
                    >
                        {batchTooltip.text}
                        <div
                            style={{
                                position: "absolute",
                                top: "100%",
                                left: "50%",
                                transform: "translateX(-50%)",
                                width: 0,
                                height: 0,
                                borderLeft: "5px solid transparent",
                                borderRight: "5px solid transparent",
                                borderTop: `5px solid ${DARK_BG}`,
                            }}
                        />
                    </div>,
                    document.body
                )}

            <DefectLengthsModal
                isOpen={isDefectModalOpen}
                onClose={handleCloseDefectModal}
                jumboId={defectTargetItem?.jumboId}
                rollNo={defectTargetItem?.jumboNumber}
                activityId={activityId}
            />

            {/* Right Side Drawer Panel */}
            <div className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`}>
                <div className={`${classes["panel-header"]} ${classes["border-bottom"]}`}>
                    <h3 style={{ margin: 0, fontSize: 16, lineHeight: 1.3 }}>
                        {drawerMode === "production" ? "Create Roll" : `Roll Saved: ${savedRollInfo?.rollNo}`}
                    </h3>
                    <button
                        className={classes["btn-close"]}
                        onClick={() => {
                            setIsPanelOpen(false);
                            setSavedRollInfo(null);
                        }}
                    >
                        <FiX />
                    </button>
                </div>

                {drawerMode === "production" && (
                    <form onSubmit={handleSubmit(onSubmitProduction)} className={classes["production-form"]}>
                        <input type="hidden" {...register("jumboId")} />
                        <input type="hidden" {...register("version")} />
                        <input type="hidden" {...register("rollNo")} />

                        <div className={classes["form-grid"]}>
                            <div className={classes["form-group"]}>
                                <label>
                                    Production Date <span className={classes["required-star"]}>*</span>
                                </label>
                                <input type="date" {...register("date", { required: "Date is required" })} />
                                {errors.date && <span className={classes["error-text"]}>{errors.date.message}</span>}
                            </div>

                            <div className={classes["form-group"]}>
                                <label>
                                    Shift <span className={classes["required-star"]}>*</span>
                                </label>
                                <select {...register("shift", { required: "Shift is required" })}>
                                    <option value="A">Shift A</option>
                                    <option value="B">Shift B</option>
                                    <option value="C">Shift C</option>
                                </select>
                            </div>

                            {/* ---- Batch Numbers: icon-trigger next to the heading, dark-theme, scrollable badge list ---- */}
                            <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    <label style={{ margin: 0 }}>
                                        Batch Numbers <span className={classes["required-star"]}>*</span>
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setIsBatchModalOpen(true)}
                                        title="Select Batches"
                                        style={{
                                            width: 26,
                                            height: 26,
                                            minWidth: 26,
                                            borderRadius: 6,
                                            background: DARK_BG,
                                            border: `1px solid ${DARK_BORDER}`,
                                            color: "#fff",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            cursor: "pointer",
                                            transition: "background 0.15s ease",
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget.style.background = DARK_BG_HOVER)}
                                        onMouseLeave={(e) => (e.currentTarget.style.background = DARK_BG)}
                                    >
                                        <FiPlus />
                                    </button>
                                </div>

                                {selectedBatchNos.length > 0 ? (
                                    <div
                                        style={{
                                            display: "flex",
                                            flexWrap: "wrap",
                                            gap: 6,
                                            maxHeight: 84, // ~ two rows visible, extra rows scroll
                                            overflowY: "auto",
                                            padding: 6,
                                            marginTop: 8,
                                            border: "1px solid #d7dde5",
                                            borderRadius: 8,
                                        }}
                                    >
                                        {selectedBatchNos.map((batch) => (
                                            <span
                                                key={batch}
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 6,
                                                    padding: "4px 8px",
                                                    background: DARK_BG,
                                                    color: "#fff",
                                                    borderRadius: 5,
                                                    fontSize: 12,
                                                    fontWeight: 600,
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                {stripBatchLabel(batch)}
                                                <FaTimesCircle
                                                    style={{ cursor: "pointer", opacity: 0.8 }}
                                                    onClick={() => handleRemoveBatchBadge(batch)}
                                                />
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <div style={{ marginTop: 8, fontSize: 13, color: "#94a3b8" }}>
                                        No batches chosen
                                    </div>
                                )}

                                <input
                                    type="hidden"
                                    {...register("batchNos", {
                                        validate: (val) => (val && val.length > 0) || "Please select at least one batch",
                                    })}
                                />
                                {errors.batchNos && <span className={classes["error-text"]}>{errors.batchNos.message}</span>}
                            </div>

                            <div className={classes["form-group"]}>
                                <label>
                                    Start Time <span className={classes["required-star"]}>*</span>
                                </label>
                                <select {...register("startTime", { required: "Start Time is required" })}>
                                    <option value="">Select Start Time</option>
                                    {TIME_OPTIONS.map((t) => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                                {errors.startTime && <span className={classes["error-text"]}>{errors.startTime.message}</span>}
                            </div>

                            <div className={classes["form-group"]}>
                                <label>
                                    End Time <span className={classes["required-star"]}>*</span>
                                </label>
                                <select {...register("endTime", { required: "End Time is required" })}>
                                    <option value="">Select End Time</option>
                                    {TIME_OPTIONS.map((t) => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                                {errors.endTime && <span className={classes["error-text"]}>{errors.endTime.message}</span>}
                            </div>

                            <div className={classes["form-group"]}>
                                <label>C.Weight (MT)</label>
                                <input type="number" step="0.001" placeholder="Calculated Weight" {...register("cWeight")} />
                            </div>

                            <div className={`${classes["form-group"]} `}>
                                <label>
                                    Deckle Width (cm) <span className={classes["required-star"]}>*</span>
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    placeholder="Deckle Width"
                                    {...register("deckleWidth", { required: "Deckle Width is required" })}
                                />
                                {errors.deckleWidth && <span className={classes["error-text"]}>{errors.deckleWidth.message}</span>}
                            </div>

                            <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
                                <label>Remarks</label>
                                <input type="text" placeholder="Enter remarks..." {...register("remarks")} />
                            </div>
                        </div>

                        <div className={classes["form-actions"]}>
                            <button type="button" className={classes["btn-secondary"]} onClick={() => setIsPanelOpen(false)}>
                                Cancel
                            </button>
                            <button type="submit" disabled={loading} className={classes["btn-save"]}>
                                {loading ? <FaSpinner className="fa-spin" /> : null}
                                {loading ? "Creating..." : "Create Roll"}
                            </button>
                        </div>
                    </form>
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

            <BatchTransferModal
                isOpen={isBatchModalOpen}
                onClose={() => setIsBatchModalOpen(false)}
                batchOptions={batchOptions}
                initialSelected={selectedBatchNos}
                onApply={(updatedBatches) => setValue("batchNos", updatedBatches, { shouldValidate: true })}
            />
        </div>
    );
};

export default JumboSearch;
