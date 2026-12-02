import React, { useState, useMemo } from "react";
import Barcode from "react-barcode";
import { FaPrint, FaSearch, FaMapMarkedAlt, FaArrowLeft, FaFilter } from "react-icons/fa";
import classes from "./ReelQc.module.css";
import palletClasses from "./PalletLocationAllocation.module.css";
import DataTable from "./DataTable";



// API CONFIGURATION

const API_BASE_URL = "/api";

const API_ENDPOINTS = {
    // Child Reel
    childReels: `${API_BASE_URL}/reel-qc/child-reels`,

    // Search
    searchChildReel: (childReelNo) =>
        `${API_BASE_URL}/reel-qc/search/child-reel/${childReelNo}`,

    searchJumboRoll: (rollNo) =>
        `${API_BASE_URL}/reel-qc/search/jumbo-roll/${rollNo}`,

    // Status
    updateStatus: (id) =>
        `${API_BASE_URL}/reel-qc/child-reels/${id}/status`,

    // Allocation
    updateAllocation: (id) =>
        `${API_BASE_URL}/reel-qc/child-reels/${id}/allocation`,

    // Locations
    locations: `${API_BASE_URL}/reel-qc/locations`,

    // Matched stock / existing allocations
    matchedStock: (id) =>
        `${API_BASE_URL}/reel-qc/child-reels/${id}/matched-stock`,
};


// API REQUEST HELPER

const apiRequest = async (url, options = {}) => {
    const response = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        ...options,
    });

    if (!response.ok) {
        throw new Error(
            `API request failed: ${response.status} ${response.statusText}`
        );
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
};

// Integrated Core Reducer Processing Utilities
const groupByMA = (rows) => {
    return rows.reduce((acc, row) => {
        if (!acc[row.maNo]) acc[row.maNo] = [];
        acc[row.maNo].push(row);
        return acc;
    }, {});
};

const groupBySet = (rows) => {
    return rows.reduce((acc, row) => {
        if (!acc[row.setNo]) acc[row.setNo] = [];
        acc[row.setNo].push(row);
        return acc;
    }, {});
};

// Status workflow options for each Child Reel
const STATUS_OPTIONS = ["Prime", "NCP", "Hold"];
const DEFAULT_STATUS = "New";

// Small helper to derive an inline color scheme per status, so we don't need
// to touch the CSS module for this new feature.
const getStatusStyle = (status) => {
    switch (status) {
        case "Prime":
            return { background: "#e6f4ea", color: "#1e7e34", border: "1px solid #b7e1c2" };
        case "NCP":
            return { background: "#fdecea", color: "#c0392b", border: "1px solid #f5c6cb" };
        case "Hold":
            return { background: "#fff8e1", color: "#946200", border: "1px solid #ffe08a" };
        default:
            return { background: "#eef1f4", color: "#495057", border: "1px solid #dee2e6" };
    }
};

const generateLocation = (row) => {
    return LOCATION_OPTIONS[row.id % LOCATION_OPTIONS.length];
};

// "Zone" generator - used as the default Zone value before the user allocates it
const ZONES = ["Zone A", "Zone B", "Zone C", "Zone D"];
const generateZone = (row) => ZONES[row.id % ZONES.length];
const LOCATION_OPTIONS = ["Location 1", "Location 2", "Location 3"];

// Customer Name generator - deterministic per row
const CUSTOMERS = ["ABC Traders", "Global Packaging Co.", "Sunrise Industries", "Metro Corrugators", "Prime Paper Mills"];
const generateCustomer = (row) => CUSTOMERS[row.id % CUSTOMERS.length];

// Dynamic child reel set builder tracking parent roll signature strings
const createSet = (maNo, setNo, productGroup, product, gsm, rowsPerSet, startId, ccDates, parentRollNo) => {
    const template = [
        { sizeA: 96.5, sizeB: 91.5, grain: "GLW", reelWeight: 19.3, orderNumber: "0446" },
        { sizeA: 80, sizeB: 78.5, grain: "BDL", reelWeight: 17.9, orderNumber: "0458" },
        { sizeA: 91.5, sizeB: 78.5, grain: "BDL", reelWeight: 17.9, orderNumber: "0458" },
        { sizeA: 58.5, sizeB: 58.5, grain: "GSW", reelWeight: 19.3, orderNumber: "0446" },
        { sizeA: 72.5, sizeB: 70.0, grain: "GLW", reelWeight: 18.6, orderNumber: "0471" },
        { sizeA: 64.0, sizeB: 61.5, grain: "BDL", reelWeight: 16.4, orderNumber: "0483" },
    ];
    const activeRows = Array.from({ length: rowsPerSet }, (_, i) => template[i % template.length]);
    const dynamicDeckle = activeRows.map(row => row.sizeA).join("+");

    return activeRows.map((row, index) => {
        const sequenceIndex = index + 1;
        const childReelTag = `${parentRollNo}C${String(sequenceIndex).padStart(2, "0")}`;

        return {
            id: startId + index,
            maNo,
            setNo,
            productGroup,
            product,
            gsm,
            childReel: childReelTag,
            ccDate: ccDates[index] || ccDates[ccDates.length - 1] || ccDates[0],
            deckle: dynamicDeckle,
            ...row,
        };
    });
};

const ReelQc = () => {

    const [productionLogs] = useState([
        { rollNo: "202607001", date: "2026-07-04", time: "08:00", shift: "A", startTime: "08:00", endTime: "16:00", theoreticalProduction: 1200, actualProduction: 1185, status: "Active" },
        { rollNo: "202607002", date: "2026-07-04", time: "08:15", shift: "A", startTime: "08:00", endTime: "16:00", theoreticalProduction: 1250, actualProduction: 1220, status: "Active" },
        { rollNo: "202607003", date: "2026-07-04", time: "09:00", shift: "A", startTime: "08:00", endTime: "16:00", theoreticalProduction: 1180, actualProduction: 1160, status: "Active" },
    ]);


    const masterDummyData = useMemo(() => {
        return [
            ...createSet("MA001", 1, "DUPLEX BOARD", "NANO AST", 300, 6, 101,
                ["2026-06-06", "2026-06-10", "2026-06-12", "2026-06-14", "2026-06-16", "2026-06-18"], "202607001"),
            ...createSet("MA001", 2, "DUPLEX BOARD", "NANO AST", 300, 2, 113, ["2026-06-06", "2026-06-10"], "202607001"),
            ...createSet("MA005", 1, "LINER BOARD", "WHITE TOP", 200, 4, 501, ["2026-03-20", "2026-03-22"], "202607001"),
            ...createSet("MA005", 2, "LINER BOARD", "WHITE TOP", 200, 2, 505, ["2026-03-20", "2026-03-22"], "202607001"),
            ...createSet("MA010", 1, "RECYCLED BOARD", "TESTLINER", 150, 3, 1001, ["2026-04-05"], "202607001"),

            ...createSet("MA003", 1, "KRAFT PAPER", "KRAFT GOLD", 250, 3, 301, ["2026-01-01", "2026-01-05"], "202607002"),
            ...createSet("MA003", 2, "KRAFT PAPER", "KRAFT GOLD", 250, 3, 304, ["2026-01-01", "2026-01-05"], "202607002"),
            ...createSet("MA004", 1, "KRAFT PAPER", "ECO LINE", 180, 2, 401, ["2026-02-12"], "202607002"),

            ...createSet("MA001", 1, "DUPLEX BOARD", "NANO AST", 300, 2, 105, ["2026-06-06", "2026-06-10"], "202607003"),
            ...createSet("MA005", 1, "LINER BOARD", "WHITE TOP", 200, 2, 507, ["2026-03-20", "2026-03-22"], "202607003")
        ];
    }, []);

    const [searchInput, setSearchInput] = useState("");
    const [selectedRoll, setSelectedRoll] = useState(null);
    const [scannedChildId, setScannedChildId] = useState(null);

    // Actual Weight defaults to the row's Net Weight
    const [actualWeights, setActualWeights] = useState(() => {
        const initial = {};
        masterDummyData.forEach((row) => {
            initial[row.id] = row.reelWeight.toFixed(1);
        });
        return initial;
    });
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState("");

    const [reelStatuses, setReelStatuses] = useState({});
    const [editingStatusId, setEditingStatusId] = useState(null);
    const [statusEditValue, setStatusEditValue] = useState(STATUS_OPTIONS[0]);

    const [currentView, setCurrentView] = useState("list");
    const [selectedChildRow, setSelectedChildRow] = useState(null);
    const [selectedZone, setSelectedZone] = useState("");
    const [selectedLocation, setSelectedLocation] = useState("");
    const [showSticker, setShowSticker] = useState(false);

    const [reelLocations, setReelLocations] = useState({
        102: "Location 2",
        103: "Location 1",
    });
    const [reelZones, setReelZones] = useState({
        102: "Zone B",
        103: "Zone A",
    });

    const [showFilterPopup, setShowFilterPopup] = useState(false);
    const [filterStatus, setFilterStatus] = useState("");
    const [filterOrderNo, setFilterOrderNo] = useState("");

    // Primary Location dropdown shown near the filter icon (separate from the
    // filter popup). Selecting a location loads only the Child Reels
    // allocated to that location.
    const [locationQuickFilter, setLocationQuickFilter] = useState("");

    const handleSaveWeight = (id) => {
        setActualWeights((prev) => ({ ...prev, [id]: editValue || "0" }));
        setEditingId(null);
    };

    const handleOpenStatusEditor = (row) => {
        const current = reelStatuses[row.id];
        setStatusEditValue(current && STATUS_OPTIONS.includes(current) ? current : STATUS_OPTIONS[0]);
        setEditingStatusId(row.id);
    };

    const handleSaveStatus = (id) => {
        setReelStatuses((prev) => ({ ...prev, [id]: statusEditValue }));
        setEditingStatusId(null);
    };

    const handleStatusKeyDown = (e, id) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSaveStatus(id);
        } else if (e.key === "Escape") {
            e.preventDefault();
            setEditingStatusId(null);
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const term = searchInput.trim().toUpperCase();

        if (!term) {
            setSelectedRoll(null);
            setScannedChildId(null);
            return;
        }

        const childMatch = masterDummyData.find(
            (row) => row.childReel.trim().toUpperCase() === term
        );

        if (childMatch) {
            const parentRollNo = childMatch.childReel.split("C")[0];
            setSelectedRoll(parentRollNo);
            setScannedChildId(childMatch.id);
            return;
        }

        const match = productionLogs.find(
            (log) => log.rollNo.trim().toUpperCase() === term
        );
        if (match) {
            setSelectedRoll(match.rollNo);
            setScannedChildId(null);
        } else {
            setSelectedRoll(null);
            setScannedChildId(null);
            alert("Not found! Use Jumbo Roll No. (202607001, 202607002, 202607003) or a valid Child Reel No.");
        }
    };

    const masterDataWithRoll = useMemo(() => {
        return masterDummyData.map((row) => ({
            ...row,
            rollNo: row.childReel.split("C")[0],
        }));
    }, [masterDummyData]);
    const scopedRows = useMemo(() => {
        let rows = masterDataWithRoll;

        if (scannedChildId) {
            const child = rows.find((row) => row.id === scannedChildId);
            if (child) {
                rows = rows.filter(
                    (row) => row.rollNo === child.rollNo && row.maNo === child.maNo && row.setNo === child.setNo
                );
            }
        } else if (selectedRoll) {
            rows = rows.filter((row) => row.rollNo === selectedRoll);
        }

        return rows;
    }, [masterDataWithRoll, selectedRoll, scannedChildId]);

    // Applies the Status/Order No filters (chosen in the filter popup) PLUS
    // the primary Location quick-filter on top of scopedRows.
    const filteredScopedRows = useMemo(() => {
        return scopedRows.filter((row) => {
            const rowStatus = reelStatuses[row.id] || DEFAULT_STATUS;
            const rowLocation = reelLocations[row.id];

            const statusMatch = !filterStatus || rowStatus === filterStatus;
            const orderNoMatch = !filterOrderNo || row.orderNumber === filterOrderNo;
            const locationQuickMatch = !locationQuickFilter || rowLocation === locationQuickFilter;

            return statusMatch && orderNoMatch && locationQuickMatch;
        });
    }, [scopedRows, filterStatus, filterOrderNo, locationQuickFilter, reelStatuses, reelLocations]);

    const orderNoOptions = useMemo(() => {
        const set = new Set(masterDummyData.map((row) => row.orderNumber));
        return Array.from(set);
    }, [masterDummyData]);

    const handleAllocate = (row) => {
        setSelectedChildRow(row);
        setSelectedZone(reelZones[row.id] || "");
        setSelectedLocation(reelLocations[row.id] || "");
        setCurrentView("allocation");
    };

    const handleZoneChange = (zone) => {
        setSelectedZone(zone);
    };

    const handleLocationChange = (loc) => {
        setSelectedLocation(loc);
    };

    const handleSave = () => {
        if (!selectedZone || !selectedLocation) {
            alert("Select Zone & Location");
            return;
        }
        setReelZones((prev) => ({ ...prev, [selectedChildRow.id]: selectedZone }));
        setReelLocations((prev) => ({ ...prev, [selectedChildRow.id]: selectedLocation }));
        setShowSticker(true);
    };

    const matchedLocations = useMemo(() => {
        if (!selectedChildRow) return [];
        return masterDataWithRoll.filter((row) =>
            row.id !== selectedChildRow.id &&
            row.product === selectedChildRow.product &&
            row.gsm === selectedChildRow.gsm &&
            reelZones[row.id] &&
            reelLocations[row.id]
        );
    }, [selectedChildRow, masterDataWithRoll, reelZones, reelLocations]);

    const generateChildBarcodeValue = (row, location) => {
        return `CRRef:${row.childReel}|Loc:${location}`;
    };

    // ----- LIST VIEW COLUMNS -----
    const reelColumns = [
        {
            key: "childReel",
            label: "Child Reel Ref",
            nowrap: true,
            render: (row) => <span className={classes['ma-tag']}>{row.childReel}</span>,
        },
        { key: "product", label: "Product Name" },
        {
            key: "customerName",
            label: "Customer Name",
            render: (row) => generateCustomer(row),
        },
        { key: "sizeA", label: "Size A", align: "center", widthClass: "w-sm", render: (row) => `${row.sizeA} ` },
        { key: "sizeB", label: "Size B", align: "center", widthClass: "w-sm", render: (row) => `${row.sizeB} ` },
        {
            key: "gsm",
            label: "GSM",
            align: "center",
            widthClass: "w-sm",
            render: (row) => `${row.gsm} `,
        },
        {
            key: "actWgt",
            label: "Act Wgt",
            render: (row) => `${row.reelWeight.toFixed(1)} `,
        },
        { key: "orderNumber", label: "Order No" },
        { key: "ccDate", label: "CC Date" },
        {
            key: "status",
            label: "Status",
            render: (row) => {
                const isEditing = editingStatusId === row.id;
                const currentStatus = reelStatuses[row.id] || DEFAULT_STATUS;
                return isEditing ? (
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <select
                            value={statusEditValue}
                            onChange={(e) => setStatusEditValue(e.target.value)}
                            onKeyDown={(e) => handleStatusKeyDown(e, row.id)}
                            autoFocus
                            style={{ padding: '4px 6px', borderRadius: '6px', border: '1px solid #ced4da', fontSize: '12px' }}
                        >
                            {STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                        <button
                            className={classes['save-weight-btn']}
                            onClick={() => handleSaveStatus(row.id)}
                        >
                            Save
                        </button>
                    </div>
                ) : (
                    <span
                        onClick={() => handleOpenStatusEditor(row)}
                        title="Click to change status"
                        style={{
                            padding: '4px 10px',
                            borderRadius: '12px',
                            fontSize: '11px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'inline-block',
                            ...getStatusStyle(currentStatus),
                        }}
                    >
                        {currentStatus}
                    </span>
                );
            },
        },
        {
            key: "action",
            label: "Zone",
            align: "center",
            widthClass: "w-lg",
            render: (row) => (
                <button
                    className={palletClasses.allocateBtn}
                    onClick={() => handleAllocate(row)}
                >
                    <FaMapMarkedAlt />
                    Allocate
                </button>
            ),
        },
    ];

    // ----- ALLOCATION VIEW COLUMNS (single Child Reel being allocated) -----
    const allocationColumns = selectedChildRow ? [
        { key: "childReel", label: "Child ReelNo", nowrap: true },
        {
            key: "customerName",
            label: "Customer",
            render: (row) => generateCustomer(row),
        },
        { key: "product", label: "Product" },
        {
            key: "gsm",
            label: "GSM",
            align: "center",
            widthClass: "w-sm",
            render: (row) => `${row.gsm}`,
        },
        
        {
            key: "size",
            label: "Size",
            align: "center",
            widthClass: "w-md",
            render: (row) => `${row.sizeA} × ${row.sizeB}`,
        },
        {
            key: "zone",
            label: "Zone",
            widthClass: "w-md",
            render: () => (
                <select
                    className={palletClasses.selectField}
                    value={selectedZone}
                    onChange={(e) => handleZoneChange(e.target.value)}
                >
                    <option value="">Select Zone</option>
                    {ZONES.map((zone) => (
                        <option key={zone} value={zone}>
                            {zone}
                        </option>
                    ))}
                </select>
            ),
        },
    ] : [];

    // ----- "EXISTING STOCK OF SAME PRODUCT" COLUMNS -----
    const stockColumns = [
        { key: "childReel", label: "Child ReelNo", nowrap: true },
        {
            key: "customerName",
            label: "Customer",
            render: (row) => generateCustomer(row),
        },
        { key: "product", label: "Product" },
        {
            key: "gsm",
            label: "GSM",
            align: "center",
            widthClass: "w-sm",
            render: (row) => `${row.gsm}`,
        },
        {
            key: "size",
            label: "Size",
            align: "center",
            widthClass: "w-md",
            render: (row) => `${row.sizeA} × ${row.sizeB}`,
        },
        { key: "location", label: "Location", render: (row) => reelLocations[row.id] },
        { key: "zone", label: "Zone", render: (row) => reelZones[row.id] },
    ];

    return (
        <div className={classes['jumbo-dashboard']} style={{ flexDirection: 'column', overflowY: 'auto', height: 'auto' }}>

            {currentView === "list" && (
                <>
                    {/* SECTION 1: Control Panel Header & Search */}
                    <div className={classes['master-panel']} style={{ width: '100%' }}>
                        <div className={classes['panel-header']}>
                            <div>
                                <h2>Mark Reel Zone</h2>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', position: 'relative' }}>
                                    <form onSubmit={handleSearchSubmit} className={classes['search-container-box']}>
                                        <input
                                            type="text"
                                            placeholder="Search Jumbo Roll No. or Scan Child Reel..."
                                            value={searchInput}
                                            onChange={(e) => setSearchInput(e.target.value)}
                                            className={classes['search-input-field']}
                                        />
                                        <button type="submit" className={classes['search-btn-trigger']}>
                                            <FaSearch style={{ marginRight: '4px' }} /> Search
                                        </button>
                                    </form>

                                    {/* Primary Location dropdown, placed right next to the filter icon */}
                                    <select
                                        value={locationQuickFilter}
                                        onChange={(e) => setLocationQuickFilter(e.target.value)}
                                        title="Select Location"
                                        style={{
                                            height: '38px',
                                            padding: '4px 10px',
                                            borderRadius: '6px',
                                            border: '1px solid #ced4da',
                                            fontSize: '13px',
                                            background: locationQuickFilter ? '#e7f1ff' : '#fff',
                                            color: locationQuickFilter ? '#1976d2' : '#495057',
                                            fontWeight: 600,
                                            cursor: 'pointer',
                                            minWidth: '140px',
                                        }}
                                    >
                                        <option value="">Select Location</option>
                                        {LOCATION_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>

                                    <button
                                        type="button"
                                        title="Filter"
                                        onClick={() => setShowFilterPopup((prev) => !prev)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            width: '36px',
                                            height: '36px',
                                            borderRadius: '6px',
                                            border: '1px solid #ced4da',
                                            background: showFilterPopup || filterStatus || filterOrderNo ? '#e7f1ff' : '#fff',
                                            color: '#1976d2',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        <FaFilter size={14} color="blue" />
                                    </button>

                                    {showFilterPopup && (
                                        <div
                                            style={{
                                                position: 'absolute',
                                                top: '44px',
                                                right: 0,
                                                zIndex: 20,
                                                background: '#fff',
                                                border: '1px solid #ced4da',
                                                borderRadius: '8px',
                                                boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                                                padding: '14px',
                                                width: '220px',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '10px',
                                            }}
                                        >
                                            <div>
                                                <label style={{ fontSize: '12px', fontWeight: 600, color: '#495057' }}>
                                                    Status
                                                </label>
                                                <select
                                                    value={filterStatus}
                                                    onChange={(e) => setFilterStatus(e.target.value)}
                                                    style={{
                                                        width: '100%',
                                                        marginTop: '4px',
                                                        padding: '6px 8px',
                                                        borderRadius: '6px',
                                                        border: '1px solid #ced4da',
                                                        fontSize: '12px',
                                                    }}
                                                >
                                                    <option value="">All Statuses</option>
                                                    {STATUS_OPTIONS.map((opt) => (
                                                        <option key={opt} value={opt}>{opt}</option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div>
                                                <label style={{ fontSize: '12px', fontWeight: 600, color: '#495057' }}>
                                                    Order No
                                                </label>
                                                <select
                                                    value={filterOrderNo}
                                                    onChange={(e) => setFilterOrderNo(e.target.value)}
                                                    style={{
                                                        width: '100%',
                                                        marginTop: '4px',
                                                        padding: '6px 8px',
                                                        borderRadius: '6px',
                                                        border: '1px solid #ced4da',
                                                        fontSize: '12px',
                                                    }}
                                                >
                                                    <option value="">All Order Nos</option>
                                                    {orderNoOptions.map((opt) => (
                                                        <option key={opt} value={opt}>{opt}</option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setFilterStatus("");
                                                        setFilterOrderNo("");
                                                    }}
                                                    style={{
                                                        border: 'none',
                                                        background: 'transparent',
                                                        color: '#6c757d',
                                                        fontSize: '12px',
                                                        cursor: 'pointer',
                                                    }}
                                                >
                                                    Clear
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setShowFilterPopup(false)}
                                                    style={{
                                                        border: 'none',
                                                        background: '#1976d2',
                                                        color: '#fff',
                                                        fontSize: '12px',
                                                        padding: '6px 12px',
                                                        borderRadius: '6px',
                                                        cursor: 'pointer',
                                                    }}
                                                >
                                                    Apply
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>


                    {!locationQuickFilter && (
                        <p className={classes.infoText} style={{ paddingLeft: "15px" }}>
                            Please select a Location above to load Child Reels.
                        </p>
                    )}

                    {locationQuickFilter && filteredScopedRows.length > 0 && (() => {
                        const rowsToShow = scannedChildId
                            ? filteredScopedRows.filter((row) => row.id === scannedChildId)
                            : filteredScopedRows;

                        return (
                            <>
                                {scannedChildId && (
                                    <p className={classes.infoText}>
                                        Showing scanned Child Reel's Set only.{" "}
                                        <span
                                            style={{ cursor: 'pointer', textDecoration: 'underline' }}
                                            onClick={() => setScannedChildId(null)}
                                        >
                                            Show full Set
                                        </span>
                                    </p>
                                )}

                                <div
                                    className={classes.tableCard}
                                    style={{ width: "100%", paddingLeft: "15px", paddingRight: "15px" }}
                                >
                                    <DataTable
                                        columns={reelColumns}
                                        data={rowsToShow}
                                        rowKey={(row) => row.id}
                                        compact
                                        emptyMessage="No Child Reels found."
                                    />
                                </div>
                            </>
                        );
                    })()}

                    {locationQuickFilter && filteredScopedRows.length === 0 && (
                        <p className={classes.infoText} style={{ paddingLeft: "15px" }}>
                            No Child Reels found for the selected location.
                        </p>
                    )}
                </>
            )}

            {currentView === "allocation" && selectedChildRow && (
                <>
                    <div
                        className={palletClasses.matchCard}
                        style={{
                            marginLeft: "16px",
                            marginRight: "16px",
                            marginTop: "20px",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: "12px",
                            }}
                        >
                            <h4 style={{ margin: 0 }}>Allocate Zone</h4>

                            <button
                                className={palletClasses.backBtn}
                                onClick={() => setCurrentView("list")}
                                title="Back"
                            >
                                <FaArrowLeft />
                                Back
                            </button>
                        </div>

                        <DataTable
                            columns={allocationColumns}
                            data={[selectedChildRow]}
                            rowKey={(row) => row.id}
                        />
                    </div>

                    <div
                        className={palletClasses.matchCard}
                        style={{
                            marginLeft: "16px",
                            marginRight: "16px",
                        }}
                    >
                        <h4>Existing Stock of Order No</h4>

                        <DataTable
                            columns={stockColumns}
                            data={matchedLocations}
                            rowKey={(row) => row.id}
                            emptyMessage="No Existing Stock Found for Order Number"
                        />
                    </div>
                </>
            )}

            {showSticker && selectedChildRow && (
                <div className={palletClasses.finalizedLabelOverlay}>
                    <div className={palletClasses.smallSticker}>
                        <div className={palletClasses.profileHeader}>
                            <h4>Location Sticker</h4>
                            <button onClick={() => setShowSticker(false)}>×</button>
                        </div>

                        <div className={palletClasses.smallStickerBody}>
                            <div className={palletClasses.locationBox}>
                                <div className={palletClasses.locationLabel}>
                                    Storage Location
                                </div>
                                <div className={palletClasses.locationValue}>
                                    {selectedLocation}
                                </div>
                                <div className={palletClasses.zoneValue}>
                                    {selectedZone}
                                </div>
                            </div>

                            <hr />

                            <table>
                                <tbody>
                                    <tr>
                                        <td>Child Reel</td>
                                        <td>{selectedChildRow.childReel}</td>
                                    </tr>
                                    <tr>
                                        <td>Order</td>
                                        <td>{selectedChildRow.orderNumber}</td>
                                    </tr>
                                    <tr>
                                        <td>Product</td>
                                        <td>{selectedChildRow.product}</td>
                                    </tr>
                                    <tr>
                                        <td>Size</td>
                                        <td>{selectedChildRow.sizeA} × {selectedChildRow.sizeB}</td>
                                    </tr>
                                </tbody>
                            </table>

                            <div className={palletClasses.barcodeSection}>
                                <Barcode
                                    value={generateChildBarcodeValue(selectedChildRow, selectedLocation)}
                                    width={1.2}
                                    height={45}
                                    fontSize={10}
                                />
                            </div>

                            <button
                                className={palletClasses.printButton}
                                onClick={() => window.print()}
                            >
                                <FaPrint />
                                Print Sticker
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReelQc;