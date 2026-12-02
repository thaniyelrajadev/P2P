import React, { useState, useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import MAOrderTable from "./MAOrderTable";
import NewMAOrder from "./NewMAOrder";
import {
    MA_ORDER_DATA,
    PRODUCT_GROUP_OPTIONS,
    ORDER_TYPE_OPTIONS,
} from "./staticData";
import "./MAOrderSearch.css";
import TableNew from "../../../Components/NewTable/TableNew";
import { FaTrash, FaUpload, FaSyncAlt, FaTimes } from "react-icons/fa";

/* -------------------------------------------------------------
   TOAST SYSTEM
   Self-contained: useToast hook + ToastContainer component.
   No Redux, no external library needed.
------------------------------------------------------------- */

/** Icon SVGs for each toast variant */
const ToastIcons = {
    success: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
            <polyline points="20 6 9 17 4 12" />
        </svg>
    ),
    danger: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
    ),
    warning: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
    ),
    info: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="8" />
            <line x1="12" y1="12" x2="12" y2="16" />
        </svg>
    ),
};

const TOAST_STYLES = {
    success: { bg: "#f0fdf4", border: "#86efac", color: "#15803d", iconBg: "#dcfce7" },
    danger:  { bg: "#fff1f2", border: "#fda4af", color: "#be123c", iconBg: "#ffe4e6" },
    warning: { bg: "#fffbeb", border: "#fcd34d", color: "#92400e", iconBg: "#fef3c7" },
    info:    { bg: "#eff6ff", border: "#93c5fd", color: "#1d4ed8", iconBg: "#dbeafe" },
};

/** Single toast item */
const Toast = ({ id, message, variant = "success", onRemove }) => {
    const [visible, setVisible] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        // mount ? slide in
        const t = setTimeout(() => setVisible(true), 10);
        // auto-dismiss after 3.5 s
        timerRef.current = setTimeout(() => dismiss(), 3500);
        return () => { clearTimeout(t); clearTimeout(timerRef.current); };
    }, []);

    const dismiss = () => {
        setVisible(false);
        setTimeout(() => onRemove(id), 320); // wait for slide-out
    };

    const s = TOAST_STYLES[variant] || TOAST_STYLES.info;

    return (
        <div
            style={{
                display:       "flex",
                alignItems:    "flex-start",
                gap:           10,
                background:    s.bg,
                border:        `1px solid ${s.border}`,
                borderRadius:  8,
                padding:       "10px 14px 10px 10px",
                boxShadow:     "0 4px 16px rgba(0,0,0,0.10)",
                minWidth:      260,
                maxWidth:      360,
                pointerEvents: "all",
                transform:     visible ? "translateX(0)" : "translateX(110%)",
                opacity:       visible ? 1 : 0,
                transition:    "transform 0.28s cubic-bezier(.4,0,.2,1), opacity 0.28s ease",
                cursor:        "default",
            }}
        >
            {/* icon circle */}
            <div style={{
                width:          30,
                height:         30,
                borderRadius:   "50%",
                background:     s.iconBg,
                color:          s.color,
                display:        "flex",
                alignItems:     "center",
                justifyContent: "center",
                flexShrink:     0,
                marginTop:      1,
            }}>
                {ToastIcons[variant] || ToastIcons.info}
            </div>

            {/* message */}
            <span style={{ flex: 1, fontSize: "0.8rem", fontWeight: 500, color: s.color, lineHeight: 1.45, paddingTop: 6 }}>
                {message}
            </span>

            {/* close */}
            <button
                onClick={dismiss}
                style={{
                    background:  "none",
                    border:      "none",
                    cursor:      "pointer",
                    color:       s.color,
                    opacity:     0.55,
                    padding:     "2px 0 0 6px",
                    lineHeight:  1,
                    flexShrink:  0,
                    fontSize:    16,
                }}
                title="Dismiss"
            >
                <FaTimes color="blue"/>
            </button>
        </div>
    );
};

/** Container  fixed top-right stack */
const ToastContainer = ({ toasts, onRemove }) => (
    <div style={{
        position:      "fixed",
        top:           20,
        right:         20,
        zIndex:        99999,
        display:       "flex",
        flexDirection: "column",
        gap:           10,
        pointerEvents: "none",
    }}>
        {toasts.map((t) => (
            <Toast key={t.id} {...t} onRemove={onRemove} />
        ))}
    </div>
);

/** Hook  returns { toasts, toast } where toast(msg, variant) fires a notification */
let _toastId = 0;
const useToast = () => {
    const [toasts, setToasts] = useState([]);

    const toast = useCallback((message, variant = "success") => {
        const id = ++_toastId;
        setToasts((prev) => [...prev, { id, message, variant }]);
    }, []);

    const remove = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return { toasts, toast, removeToast: remove };
};

/* -------------------------------------------------------------
   Simulated fetch
------------------------------------------------------------- */
const simulateGet = (data, delay = 300) =>
    new Promise((res) => setTimeout(() => res(data), delay));

/* -------------------------------------------------------------
   Set definitions
------------------------------------------------------------- */
const SETS = {
    1: {
        label: "Set 1  Paper products",
        color: "#185fa5", bg: "#e6f1fb", border: "#85b7eb", textColor: "#0c447c",
        maNumbers: ["MA-2024-001", "MA-2024-004", "MA-2024-007", "MA-2024-010"],
    },
    2: {
        label: "Set 2  Tissue products",
        color: "#0f6e56", bg: "#e1f5ee", border: "#5dcaa5", textColor: "#085041",
        maNumbers: ["MA-2024-002", "MA-2024-005", "MA-2024-008", "MA-2024-012"],
    },
    3: {
        label: "Set 3  Packaging products",
        color: "#854f0b", bg: "#faeeda", border: "#ef9f27", textColor: "#633806",
        maNumbers: ["MA-2024-003", "MA-2024-006", "MA-2024-009", "MA-2024-011"],
    },
};

const INITIAL_FILTERS = {
    maDateFrom: "", maDateTo: "", productGroup: "", productName: "", gsm: "",
};

/* -------------------------------------------------------------
   MAOrderSearch
------------------------------------------------------------- */
function MAOrderSearch() {
    const dispatch = useDispatch();
    const { toasts, toast, removeToast } = useToast();

    /* Redux modal state */
    const [showModal, selectedForm] = useSelector((s) => [
        s.modalProps.showModal,
        s.modalProps.selectedForm,
    ]);

    const [data, setData]         = useState([]);
    const [loading, setLoading]   = useState(false);
    const [activeSet, setActiveSet] = useState(0);

    /* -- load on mount -- */
    const loadInitialData = useCallback(async () => {
        setLoading(true);
        try {
            const result = await simulateGet(MA_ORDER_DATA);
            setData([...result]);
        } catch {
            toast("Failed to load data", "danger");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { loadInitialData(); }, []);

    /* -- filter logic -- */
    const applyFilters = (source, f) =>
        source.filter((item) => {
            const matchDF = !f.maDateFrom || item.maDate >= f.maDateFrom;
            const matchDT = !f.maDateTo   || item.maDate <= f.maDateTo;
            const matchPG = !f.productGroup || item.productGroup === f.productGroup;
            const matchPN = !f.productName  || item.productName.toLowerCase().includes(f.productName.toLowerCase().trim());
            const matchGSM = !f.gsm || item.gsm === f.gsm.trim();
            return matchDF && matchDT && matchPG && matchPN && matchGSM;
        });

    const handleFilterApply = (values) => {
        setLoading(true);
        try {
            let source = [...MA_ORDER_DATA];
            if (activeSet > 0)
                source = source.filter((r) => SETS[activeSet].maNumbers.includes(r.maNumber));
            const filtered = applyFilters(source, values);
            setData(filtered);
            toast(`Filter applied  ${filtered.length} record(s) found`, "success");
        } catch {
            toast("Filter failed", "danger");
        } finally {
            setLoading(false);
        }
    };

    const handleFilterReset = () => {
        let source = [...MA_ORDER_DATA];
        if (activeSet > 0)
            source = source.filter((r) => SETS[activeSet].maNumbers.includes(r.maNumber));
        setData(source);
        toast("Filter cleared", "info");
    };

    /* -- set logic -- */
    const handleSetApply = (setNum) => {
        setActiveSet(setNum);
        if (setNum === 0) {
            setData([...MA_ORDER_DATA]);
            toast("Set cleared", "info");
        } else {
            const filtered = MA_ORDER_DATA.filter((r) => SETS[setNum].maNumbers.includes(r.maNumber));
            setData(filtered);
            toast(`${SETS[setNum].label} applied`, "success");
        }
    };

    /* -- row color -- */
    const getRowStyle = (item) => {
        if (activeSet === 0) return {};
        const s = SETS[activeSet];
        return s.maNumbers.includes(item.maNumber)
            ? { backgroundColor: s.bg, borderLeft: `3px solid ${s.color}` }
            : {};
    };

    /* -- duplicate check -- */
    const isValid = (entry, currentData) => {
        return !currentData.find(
            (p) =>
                p.maNumber.toLowerCase().trim() === entry.maNumber.toLowerCase().trim() &&
                p.maNumber !== entry._originalMaNumber
        );
    };

    /* -- save (Add) -- */
    const saveDetails = async (entry) => {
        if (!isValid(entry, data)) {
            toast("Duplicate MA Number  not allowed", "danger");
            dispatch(modalActions.hideModalHandler());
            return;
        }
        try {
            setData((prev) => [...prev, { ...entry, id: Date.now() }]);
            toast("MA Order saved successfully", "success");
        } catch {
            toast("Failed to save", "danger");
        }
        dispatch(modalActions.hideModalHandler());
    };

    /* -- edit (Update) -- */
    const editDetails = async (entry) => {
        try {
            setData((prev) =>
                prev.map((p) => p.maNumber === entry.maNumber ? { ...p, ...entry } : p)
            );
            toast("MA Order updated successfully", "success");
        } catch {
            toast("Failed to update", "danger");
        }
        dispatch(modalActions.hideModalHandler());
    };

    /* -- delete -- */
    const deleteRecord = (item) => {
        if (!window.confirm(`Delete MA Order "${item.maNumber}"?`)) return;
        setData((prev) => prev.filter((p) => p.maNumber !== item.maNumber));
        toast(`MA Order "${item.maNumber}" deleted`, "warning");
    };

    /* -- schedule production -- */
    const scheduleProduction = (item) => {
        // Replace this with your real API call when ready
        toast(
            `"${item.maNumber}" sent to Schedule Production successfully`,
            "success"
        );
    };

    /* -- modal handlers -- */
    const showFormHandler = (item, action) => () => {
        if (action === "Add") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: {},
                    modalWidth: "90%",
                    modalLeft: "15%",
                    selectedForm: (
                        <NewMAOrder
                            selectedItem={{}}
                            saveDetails={saveDetails}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        // if (action === "Edit") {
        //     dispatch(
        //         modalActions.showModalHandler({
        //             selectedData: { ...item },
        //             modalWidth: "55%",
        //             modalLeft: "22%",
        //             selectedForm: (
        //                 <NewMAOrder
        //                     selectedItem={{ ...item, _originalMaNumber: item.maNumber }}
        //                     saveDetails={editDetails}
        //                     onCancel={() => dispatch(modalActions.hideModalHandler())}
        //                 />
        //             ),
        //             showModal: true,
        //         })
        //     );
        // }
        // if (action === "Delete")   { deleteRecord(item); }
        if (action === "Schedule") { scheduleProduction(item); }
    };

    /* -- search template -- */
    const searchTemplate = {
        fields: [
            // { title: "MA Number",     name: "maNumber",     type: "text",   contains: "text",   placeholder: "Search MA Number" },
            { title: "Product Group", name: "productGroup", type: "select", contains: "select", options: PRODUCT_GROUP_OPTIONS },
            { title: "Product Name",  name: "productName",  type: "text",   contains: "text",   placeholder: "Search Product Name" },
            { title: "GSM",           name: "gsm",          type: "text",   contains: "text",   placeholder: "Search GSM" },
            // { title: "Customer Name", name: "customerName", type: "text",   contains: "text",   placeholder: "Search Customer" },
            // { title: "Order Type",    name: "orderType",    type: "select", contains: "select", options: ORDER_TYPE_OPTIONS },
            { title: "CC Date From",  name: "ccDateFrom",   type: "date",   contains: "date" },
            { title: "CC Date To",    name: "ccDateTo",     type: "date",   contains: "date" },
            // { title: "Order Number",  name: "orderNumber",  type: "text",   contains: "text",   placeholder: "Search Order Number" },
            // { title: "CC Date From",  name: "ccDateFrom",   type: "date",   contains: "date" },
        ],
    };

    const onSearchSubmit = async (values) => {
        setLoading(true);
        try {
            const filtered = MA_ORDER_DATA.filter((item) => {
                const matchMA   = !values.maNumber     || item.maNumber.toLowerCase().includes(values.maNumber.toLowerCase());
                const matchPG   = !values.productGroup || item.productGroup === values.productGroup;
                const matchPN   = !values.productName  || item.productName.toLowerCase().includes(values.productName.toLowerCase());
                const matchCust = !values.customerName || item.customerName.toLowerCase().includes(values.customerName.toLowerCase());
                const matchOT   = !values.orderType    || item.orderType === values.orderType;
                const matchON   = !values.orderNumber  || item.orderNumber.toLowerCase().includes(values.orderNumber.toLowerCase());
                const matchDF   = !values.maDateFrom   || item.maDate >= values.maDateFrom;
                const matchDT   = !values.maDateTo     || item.maDate <= values.maDateTo;
                const matchCF   = !values.ccDateFrom   || item.ccDate >= values.ccDateFrom;
                return matchMA && matchPG && matchPN && matchCust && matchOT && matchON && matchDF && matchDT && matchCF;
            });
            setData([...filtered]);
            toast(`${filtered.length} record(s) found`, "info");
        } catch {
            toast("Search failed", "danger");
        } finally {
            setLoading(false);
        }
    };

    /* -- filter popup config -- */
    const filterConfig = {
        rowwise: 2,
        fields: [
            { title: "MA Date From",  name: "maDateFrom",  type: "date",   contains: "date",   defaultValue: "" },
            { title: "MA Date To",    name: "maDateTo",    type: "date",   contains: "date",   defaultValue: "" },
            { title: "Product Group", name: "productGroup",                contains: "select", defaultValue: "",
              options: [
                  { value: "", label: "All" },
                  { value: "Paper",     label: "Paper" },
                  { value: "Tissue",    label: "Tissue" },
                  { value: "Packaging", label: "Packaging" },
              ],
            },
            { title: "Product Name",  name: "productName", type: "text",   contains: "text",   placeholder: "e.g. Kraft Paper", defaultValue: "" },
            { title: "GSM",           name: "gsm",         type: "text",   contains: "text",   placeholder: "e.g. 80",          defaultValue: "" },
        ],
    };

    /* -- excel export -- */
    const handleExcelExport = async () => {
        try {
            const headers = [
                "MA Number","MA Date","Product Group","Product Name","Item Code",
                "GSM","Size A","Size B","UoM","Mode of Packing","Qty",
                "Customer Name","Order Number","Order Type","Core Id","Reel OD","Deckle","CC Date",
            ];
            const rows = data.map((r) => [
                r.maNumber, r.maDate, r.productGroup, r.productName, r.itemCode,
                r.gsm, r.sizeA, r.sizeB, r.uom, r.modeOfPacking, r.qty,
                r.customerName, r.orderNumber, r.orderType, r.coreId, r.reelOD, r.deckle, r.ccDate,
            ]);
            const csv  = [headers, ...rows].map((r) => r.join(",")).join("\n");
            const blob = new Blob([csv], { type: "text/csv" });
            const url  = URL.createObjectURL(blob);
            Object.assign(document.createElement("a"), { href: url, download: "MAOrders.csv" }).click();
            URL.revokeObjectURL(url);
            toast("Exported successfully", "success");
        } catch {
            toast("Export failed", "danger");
        }
    };

    /* -- dropdown options -- */
    const dropdownOptions = [
        {
            label: "Import CSV",
            onClick: () => toast("Connect to your file upload handler", "info"),
            icon: <FaUpload size={12} />,
        },
        {
            label: "Bulk Delete",
            onClick: () => toast("Select rows to enable bulk delete", "warning"),
            icon: <FaTrash size={12} />,
        },
        {
            label: "Refresh",
            onClick: () => { setActiveSet(0); loadInitialData(); },
            icon: <FaSyncAlt size={12} />,
        },
        { type: "separator" },
        {
            label: "Set 1  Paper",
            onClick: () => handleSetApply(1),
            icon: <span style={{ display:"inline-block", width:10, height:10, borderRadius:"50%", background:SETS[1].color, flexShrink:0 }} />,
        },
        {
            label: "Set 2  Tissue",
            onClick: () => handleSetApply(2),
            icon: <span style={{ display:"inline-block", width:10, height:10, borderRadius:"50%", background:SETS[2].color, flexShrink:0 }} />,
        },
        {
            label: "Set 3  Packaging",
            onClick: () => handleSetApply(3),
            icon: <span style={{ display:"inline-block", width:10, height:10, borderRadius:"50%", background:SETS[3].color, flexShrink:0 }} />,
        },
        {
            label: "Clear Set",
            onClick: () => handleSetApply(0),
            icon: <span style={{ display:"inline-block", width:10, height:10, borderRadius:"50%", border:"1.5px solid #94a3b8", flexShrink:0 }} />,
        },
    ];

    /* -- active set badge props -- */
    const activeSetProps = activeSet > 0 ? {
        activeSetLabel:     SETS[activeSet].label,
        activeSetColor:     SETS[activeSet].color,
        activeSetBg:        SETS[activeSet].bg,
        activeSetTextColor: SETS[activeSet].textColor,
        activeSetBorder:    SETS[activeSet].border,
        onClearSet:         () => handleSetApply(0),
    } : {};

    /* -- render -- */
    return (
        <div className="ma-container">

            {/* Toast stack  top right, fixed */}
            <ToastContainer toasts={toasts} onRemove={removeToast} />

            {/* Modal */}
            {showModal && selectedForm}

            {/* Loading overlay */}
            {loading && (
                <div className="ma-loading">
                    <div className="ma-spinner" />
                </div>
            )}

            <TableNew
                cols={MAOrderTable(showFormHandler)}
                data={data}
                rows={25}
                title="MA Order"
                showPlusCircle={true}
                handleAddClick={showFormHandler({}, "Add")}
                showExcelIcon={true}
                handleExcelIcon={handleExcelExport}
                template={searchTemplate}
                rowwise={3}
                onSubmit={onSearchSubmit}
                onCancel={() => loadInitialData()}
                buttonName="Search"
                onRowClick={(item) => showFormHandler(item, "Edit")()}
                dropdownOptions={dropdownOptions}
                rowStyle={getRowStyle}
                // filterConfig={filterConfig}
                // onFilterApply={handleFilterApply}
                // onFilterReset={handleFilterReset}
                {...activeSetProps}
            />
        </div>
    );
}

export default MAOrderSearch;
