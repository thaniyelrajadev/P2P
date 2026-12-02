
import React, { useState, useMemo } from "react";
import {
    Card,
    Typography,
    Button,
    TextField,
    IconButton,
    Tooltip,
    Chip
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import VisibilityIcon from "@mui/icons-material/Visibility";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close";
import RollCard from "./RollCard";
import DataTable from "./DataTable";
import styles from "./ManageRollRework.module.css";
import { useSelector } from "react-redux";

// API configuration
const API_BASE_URL = "/api/book-rewind";

const fetchRollRecords = async () => {
    const response = await fetch(`${API_BASE_URL}/rolls`);

    if (!response.ok) {
        throw new Error("Failed to fetch roll records");
    }

    return response.json();
};

const fetchMaRecords = async (rollNo) => {
    const response = await fetch(
        `${API_BASE_URL}/rolls/${rollNo}/ma-records`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch MA records");
    }

    return response.json();
};

// Machines available for selection once a row's Status is "Completed"
const MACHINE_OPTIONS = ["Rewinder 1", "Rewinder 2", "Rewinder 3"];

const MAX_DEFAULT_ROWS = 4;

// Width of the right-side rearrange panel when open
const SIDE_PANEL_WIDTH = 340;

// Shared "pretty select" styling for the Status / Machine cells so they
// stop looking like bare native <select> elements.
const statusSelectSx = (isCompleted) => ({
    minWidth: 128,
    "& .MuiOutlinedInput-root": {
        borderRadius: "20px",
        backgroundColor: isCompleted ? "#e8f5e9" : "#fff4e5",
        transition: "background-color 0.2s ease, border-color 0.2s ease",
        "& fieldset": {
            borderColor: isCompleted ? "#a5d6a7" : "#ffcc80"
        },
        "&:hover fieldset": {
            borderColor: isCompleted ? "#66bb6a" : "#ffa726"
        }
    },
    "& .MuiInputBase-input": {
        color: isCompleted ? "#2e7d32" : "#ed6c02",
        fontWeight: 700,
        fontSize: "13.5px",
        padding: "7px 30px 7px 14px"
    }
});

const machineSelectSx = (hasValue) => ({
    minWidth: 140,
    "& .MuiOutlinedInput-root": {
        borderRadius: "8px",
        backgroundColor: hasValue ? "#eef2ff" : "#fafafa",
        "& fieldset": {
            borderColor: hasValue ? "#c5cae9" : "#e0e0e0"
        },
        "&:hover fieldset": {
            borderColor: hasValue ? "#7986cb" : "#bdbdbd"
        }
    },
    "& .MuiInputBase-input": {
        color: hasValue ? "#283593" : "#9e9e9e",
        fontWeight: hasValue ? 600 : 400,
        fontStyle: hasValue ? "normal" : "italic",
        fontSize: "13.5px",
        padding: "7px 30px 7px 14px"
    }
});

const BookRewind = () => {
    const [jumboSearchInput, setJumboSearchInput] = useState("");
    const [appliedJumboNo, setAppliedJumboNo] = useState("");

    const [viewStage, setViewStage] = useState("roll");
    const [selectedRollCard, setSelectedRollCard] = useState(null);
    const [selectedRollCardSectionId, setSelectedRollCardSectionId] = useState(null);
    const [rowStatus, setRowStatus] = useState({});
    const [rowMachine, setRowMachine] = useState({});
    // Final chosen deckle size ORDER per MA row, e.g. { 3: [110, 100, 100] }
    const [finalDeckleSizes, setFinalDeckleSizes] = useState({});

    // Deckle Size rearrange side-panel state  built only from that row's own data
    const [deckleSizePopup, setDeckleSizePopup] = useState({
        open: false,
        sectionId: null,
        order: [] // [{ value, key }]
    });

    const [rollRecords] = useState([
        {
            rollNo: "202607001",
            date: "2026-07-04",
            time: "08:00",
            shift: "A",
            startTime: "08:00",
            endTime: "16:00",
            cWeight: 1200,
            aWeight: 1185,
            deckleWidth: 100,
            editable: true
        },
        {
            rollNo: "202607002",
            date: "2026-07-04",
            time: "08:15",
            shift: "A",
            startTime: "08:00",
            endTime: "16:00",
            cWeight: 1250,
            aWeight: 1220,
            deckleWidth: 120,
            editable: true
        },
        {
            rollNo: "202607003",
            date: "2026-07-04",
            time: "09:00",
            shift: "A",
            startTime: "08:00",
            endTime: "16:00",
            cWeight: 1180,
            aWeight: 1160,
            deckleWidth: 110,
            editable: false
        }
    ]);

    // MA / cutting sections, mapped by Roll No
    const [assignedMaRecords] = useState([
        {
            id: 1,
            rollNo: "202607001",
            maNumber: "MA-901",
            setNo: "1",
            product: "Kraft Paper Premium",
            gsm: "120",
            childSizes: [90, 125],
            deckleWidth: 100,
            totalLength: 1500
        },
        {
            id: 2,
            rollNo: "202607001",
            maNumber: "MA-901",
            setNo: "2",
            product: "Kraft Paper Premium",
            gsm: "120",
            childSizes: [90, 125],
            deckleWidth: 100,
            totalLength: 1500
        },
        {
            id: 3,
            rollNo: "202607001",
            maNumber: "MA-902",
            setNo: "1",
            product: "Fluting Medium",
            gsm: "140",
            childSizes: [100, 100, 110],
            deckleWidth: 120,
            totalLength: 1800
        },
        {
            id: 4,
            rollNo: "202607002",
            maNumber: "MA-905",
            setNo: "1",
            product: "Test Liner",
            gsm: "150",
            childSizes: [120],
            deckleWidth: 120,
            totalLength: 1400
        }
    ]);

    // Default list shown without needing a search  first few roll records,
    // filtered down further if the user types something into search
    const visibleRollRecords = useMemo(() => {
        const query = jumboSearchInput.trim().toLowerCase();
        const base = query
            ? rollRecords.filter(r => r.rollNo.toLowerCase().includes(query))
            : rollRecords;
        return base.slice(0, MAX_DEFAULT_ROWS);
    }, [rollRecords, jumboSearchInput]);

    // The single selected roll's info row (once an Action icon is clicked)
    const selectedRoll = useMemo(() => {
        if (!appliedJumboNo) return null;
        return rollRecords.find(
            r => r.rollNo.toLowerCase().trim() === appliedJumboNo.toLowerCase().trim()
        ) || null;
    }, [appliedJumboNo, rollRecords]);

    // MA sections for the selected roll (shown only after the icon is clicked)
    const filteredMaSections = useMemo(() => {
        if (!appliedJumboNo) return [];
        return assignedMaRecords.filter(record =>
            record.rollNo.toLowerCase().trim() === appliedJumboNo.toLowerCase().trim()
        );
    }, [appliedJumboNo, assignedMaRecords]);

    const handleSearch = () => {
        // Search just filters the default list now; it no longer gates the table
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const handleOpenMaTable = (rollNo) => {
        setAppliedJumboNo(rollNo);
        setViewStage("ma");
    };

    // Builds the Roll Card data shape for a given MA/cutting section  shared
    // by handleView (first open) and handleNextRollCard (cycling through).
    const buildRollCardData = (section) => ({
        parentRollNo: section.rollNo,
        date: selectedRoll?.date || "-",
        time: selectedRoll?.time || "-",
        maNo: section.maNumber,
        shift: selectedRoll?.shift || "-",
        lotNo: "LOT-001",
        gsm: section.gsm,
        quality: section.product,
        dCom: "DC-2026-0417",
        rate: section.deckleWidth || 0,
        idOd: "76 / 1500",
        remarks: "No visible defects observed during cutting.",

        rewoundWeight: selectedRoll?.cWeight || 0,
        trimWeight: 25,
        repulpWeight: 10,
        totalWeight: selectedRoll?.aWeight || 0,

        set: {
            setNo: section.setNo,
            lengthSetPoint: section.totalLength,
            weight: selectedRoll?.cWeight || 0,
        },

        qcNote: "Reviewed against standard QC checklist; no deviations found.",
        qcStatus: "Prime",

        items: section.childSizes.map((size, index) => ({
            itemCode: `${section.product} ${index + 1}`,
            gsm: section.gsm,
            sizeA: size,
            sizeB: "-",
            customerName: "Customer",
        })),
    });

    const handleView = (section) => {
        setSelectedRollCardSectionId(section.id);
        setSelectedRollCard(buildRollCardData(section));
        setViewStage("card");
    };

    // Cycle to the next MA section's Roll Card (wraps around to the first
    // one after the last), without leaving the "card" view stage.
    const handleNextRollCard = () => {
        if (selectedRollCardSectionId == null || filteredMaSections.length === 0) return;

        const currentIndex = filteredMaSections.findIndex(
            (section) => section.id === selectedRollCardSectionId
        );
        if (currentIndex === -1) return;

        const nextIndex = (currentIndex + 1) % filteredMaSections.length;
        const nextSection = filteredMaSections[nextIndex];
        if (!nextSection) return;

        setSelectedRollCardSectionId(nextSection.id);
        setSelectedRollCard(buildRollCardData(nextSection));
    };

    // Fired only from the Completed button inside the Roll Card (opened via the eye icon).
    // The card stays open afterwards so the user can keep reviewing / hit Next.
    const handleCompleteFromRollCard = () => {
        if (selectedRollCardSectionId == null) return;
        setRowStatus((prev) => ({
            ...prev,
            [selectedRollCardSectionId]: "Completed",
        }));
    };

    const handleStatusChange = (id, value) => {
        setRowStatus((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleMachineChange = (id, value) => {
        setRowMachine((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    // Build the rearrange side panel strictly from this row's own deckle size data
    const openDeckleSizePopup = (section) => {
        const currentOrder = finalDeckleSizes[section.id]?.length
            ? finalDeckleSizes[section.id]
            : section.childSizes;

        setDeckleSizePopup({
            open: true,
            sectionId: section.id,
            order: currentOrder.map((value, index) => ({
                value,
                key: `${section.id}-${value}-${index}`
            }))
        });
    };

    const closeDeckleSizePopup = () => {
        setDeckleSizePopup({ open: false, sectionId: null, order: [] });
    };

    const handleChipDragStart = (e, index) => {
        e.dataTransfer.setData("text/plain", String(index));
    };

    const handleChipDragOver = (e) => {
        e.preventDefault();
    };

    const handleChipDrop = (e, dropIndex) => {
        e.preventDefault();
        const dragIndex = Number(e.dataTransfer.getData("text/plain"));
        if (Number.isNaN(dragIndex) || dragIndex === dropIndex) return;

        setDeckleSizePopup((prev) => {
            const updated = [...prev.order];
            const [moved] = updated.splice(dragIndex, 1);
            updated.splice(dropIndex, 0, moved);
            return { ...prev, order: updated };
        });
    };

    const saveDeckleSizeSelection = () => {
        setFinalDeckleSizes((prev) => ({
            ...prev,
            [deckleSizePopup.sectionId]: deckleSizePopup.order.map((item) => item.value),
        }));
        closeDeckleSizePopup();
    };

    // Column config for the Roll-level table (screen 1), built with the shared DataTable
    const rollColumns = useMemo(() => ([
        {
            key: "rollNo",
            label: "Roll No",
            render: (row) => <span className={styles.rollBadge}>{row.rollNo}</span>
        },
        { key: "date", label: "Date" },
        { key: "time", label: "Time" },
        {
            key: "shift",
            label: "Shift",
            render: (row) => <span className={styles.shiftCell}>{row.shift}</span>
        },
        { key: "startTime", label: "Start Time" },
        { key: "endTime", label: "End Time" },
        { key: "cWeight", label: "C.Weight" },
        { key: "aWeight", label: "A.Weight" },
        { key: "deckleWidth", label: "Deckle Width" },
        {
            key: "rollCard",
            label: "Roll Card",
            align: "center",
            render: (row) => (
                <Tooltip title={row.editable ? "View MA Details" : "No active MA"}>
                    <span>
                        <IconButton
                            color="primary"
                            disabled={!row.editable}
                            onClick={() => handleOpenMaTable(row.rollNo)}
                        >
                            <DescriptionIcon />
                        </IconButton>
                    </span>
                </Tooltip>
            )
        }
    ]), []);

    // Column config for the MA / cutting-sections table (screen 2)
    const maColumns = useMemo(() => ([
        { key: "maNumber", label: "MA No" },
        { key: "setNo", label: "Set No" },
        { key: "product", label: "Product" },
        { key: "gsm", label: "GSM" },
        {
            key: "deckleSize",
            label: "Deckle Size",
            render: (section) => (
                <span
                    className={styles.deckleSizeCell}
                    onClick={() => openDeckleSizePopup(section)}
                    style={{ cursor: "pointer" }}
                >
                    {(finalDeckleSizes[section.id]?.length
                        ? finalDeckleSizes[section.id]
                        : section.childSizes
                    ).join(" + ")}
                </span>
            )
        },
        { key: "deckleWidth", label: "Deckle Width" },
        { key: "totalLength", label: "Total Length" },
        {
            key: "status",
            label: "Status",
            render: (section) => {
                const isCompleted = (rowStatus[section.id] || "In Progress") === "Completed";
                return (
                    <TextField
                        select
                        size="small"
                        value={rowStatus[section.id] || "Pending"}
                        onChange={(e) => handleStatusChange(section.id, e.target.value)}
                        SelectProps={{ native: true }}
                        sx={statusSelectSx(isCompleted)}
                    >
                        <option value="Pending">In Progress</option>
                        <option value="Completed">Completed</option>
                    </TextField>
                );
            }
        },
        {
            key: "machine",
            label: "Machine",
            render: (section) => (
                <TextField
                    select
                    size="small"
                    value={rowMachine[section.id] || ""}
                    onChange={(e) => handleMachineChange(section.id, e.target.value)}
                    SelectProps={{ native: true }}
                    sx={machineSelectSx(Boolean(rowMachine[section.id]))}
                >
                    <option value="" disabled>
                        Select Machine
                    </option>
                    {MACHINE_OPTIONS.map((machine) => (
                        <option key={machine} value={machine}>
                            {machine}
                        </option>
                    ))}
                </TextField>
            )
        },
        {
            key: "action",
            label: "Action",
            align: "center",
            render: (section) => (
                <Tooltip title="View Roll Card">
                    <IconButton color="primary" onClick={() => handleView(section)}>
                        <VisibilityIcon />
                    </IconButton>
                </Tooltip>
            )
        }
    ]), [rowStatus, rowMachine, finalDeckleSizes]);
    const activityTittle = useSelector((state) => state.sideBar?.activityTittle);

    return (
        <div className={styles.container}>
            {/* Top Layout Header  title left, search pinned to the right corner */}
            <div className={styles.pageHeader}>
                <Typography className={styles.headerTitle}>
                    Manage Rewind
                </Typography>

                <div className={styles.inputSearchWrapper}>
                    <div className={styles.searchActionRow}>
                        <TextField
                            label="Search Jumbo Roll"
                            size="small"
                            placeholder="e.g. 202607001"
                            value={jumboSearchInput}
                            onChange={(e) => setJumboSearchInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className={styles.jumboRollInput}
                            sx={{
                                '& .MuiInputBase-input': {
                                    padding: '8.5px 14px',
                                }
                            }}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleSearch}
                            className={styles.searchButton}
                            disableElevation
                        >
                            Search Plan
                        </Button>
                    </div>
                </div>
            </div>

            {/* Sliding panel viewport  screen 1: roll list, screen 2: MA table (full width) */}
            <div className={styles.slideViewport}>
                <div
                    className={styles.slideTrack}
                    style={{
                        width: "300%",
                        transform:
                            viewStage === "card"
                                ? "translateX(-66.666%)"
                                : viewStage === "ma"
                                    ? "translateX(-33.333%)"
                                    : "translateX(0%)"
                    }}
                >
                    {/* Screen 1  Roll-level table */}
                    <div className={styles.slidePanel} style={{ width: "33.333%" }}>
                        <div className={`${styles.tableContainer} ${styles.rollTableWrap}`}>
                            <DataTable
                                columns={rollColumns}
                                data={visibleRollRecords}
                                rowKey={(row) => row.rollNo}
                                emptyMessage={`No roll records matched "${jumboSearchInput}".`}
                            />
                        </div>
                    </div>
                    {/* Screen 2  MA / cutting sections table, slides in full width */}
                    <div className={styles.slidePanel} style={{ width: "33.333%" }}>
                        <div className={styles.maScreenHeader}>
                            <Tooltip title="Back to Roll List">
                                <IconButton
                                    size="small"
                                    onClick={() => setViewStage("roll")}
                                    className={styles.backButton}
                                >
                                    <ArrowBackIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Typography className={styles.maScreenTitle}>
                                Roll NO- {selectedRoll?.rollNo || appliedJumboNo} - Roll Card List
                            </Typography>
                        </div>

                        {/* Row: table (shrinks) + rearrange side panel (slides in from right) */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-start",
                                width: "100%",
                                overflow: "hidden"
                            }}
                        >
                            <div
                                style={{
                                    flex: 1,
                                    minWidth: 0,
                                    transition: "flex-basis 0.25s ease, width 0.25s ease"
                                }}
                            >
                                <div
                                    className={`${styles.tableContainer} ${styles.maTableWrap}`}
                                    style={{ overflowX: "auto" }}
                                >
                                    <DataTable
                                        columns={maColumns}
                                        data={filteredMaSections}
                                        rowKey={(section) => section.id}
                                        rowClassName={(section) =>
                                            deckleSizePopup.open && deckleSizePopup.sectionId === section.id
                                                ? styles.activeMaRow
                                                : ""
                                        }
                                        emptyMessage={`No active cutting MA headers or production planning sets could be matched for selection reference: "${appliedJumboNo}".`}
                                    />
                                </div>
                            </div>

                            {/* Right-side rearrange panel  pushes/shrinks the table instead of overlaying it */}
                            <div
                                style={{
                                    width: deckleSizePopup.open ? SIDE_PANEL_WIDTH : 0,
                                    minWidth: deckleSizePopup.open ? SIDE_PANEL_WIDTH : 0,
                                    maxWidth: deckleSizePopup.open ? SIDE_PANEL_WIDTH : 0,
                                    overflow: "hidden",
                                    transition: "width 0.25s ease, min-width 0.25s ease",
                                    borderLeft: deckleSizePopup.open ? "1px solid #e0e0e0" : "none",
                                    height: "fit-content",
                                    flexShrink: 0
                                }}
                            >
                                <div
                                    style={{
                                        width: SIDE_PANEL_WIDTH,
                                        padding: "16px",
                                        boxSizing: "border-box"
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            marginBottom: 8
                                        }}
                                    >
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                            Rearrange Deckle Sizes
                                        </Typography>
                                        <IconButton size="small" onClick={closeDeckleSizePopup}>
                                            <CloseIcon fontSize="small" />
                                        </IconButton>
                                    </div>

                                    <Typography variant="body2" sx={{ mb: 1.5, color: "#666" }}>
                                        Drag the values below to reorder this row's Deckle Size (e.g. 100 + 100 + 110)
                                    </Typography>

                                    <div className={styles.deckleDropZone}>
                                        {deckleSizePopup.order.length === 0 ? (
                                            <span className={styles.deckleDropZoneEmpty}>
                                                No deckle size data for this row
                                            </span>
                                        ) : (
                                            deckleSizePopup.order.map((item, index) => (
                                                <div
                                                    key={item.key}
                                                    draggable
                                                    onDragStart={(e) => handleChipDragStart(e, index)}
                                                    onDragOver={handleChipDragOver}
                                                    onDrop={(e) => handleChipDrop(e, index)}
                                                    style={{ cursor: "grab", display: "inline-block" }}
                                                >
                                                    <Chip
                                                        label={item.value}
                                                        color="primary"
                                                        variant="outlined"
                                                    />
                                                </div>
                                            ))
                                        )}
                                    </div>

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "flex-end",
                                            gap: 8,
                                            marginTop: 16
                                        }}
                                    >
                                        <Button onClick={closeDeckleSizePopup}>Cancel</Button>
                                        <Button
                                            variant="contained"
                                            onClick={saveDeckleSizeSelection}
                                            disabled={deckleSizePopup.order.length === 0}
                                        >
                                            Save
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Screen 3  Roll Card, slides in within the same table width */}
                    <div className={styles.slidePanel} style={{ width: "33.333%" }}>
                        <RollCard
                            data={selectedRollCard}
                            open={viewStage === "card"}
                            onClose={() => setViewStage("ma")}
                            onNextRollCard={handleNextRollCard}
                            readOnly={true}
                            embedded
                            showCompleteButton
                            onComplete={handleCompleteFromRollCard}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookRewind;