import React, { useMemo, useState } from "react";
import classes from "./ManageHoldReels.module.css";
import RollCard from "./ReelCard";
import { FaExclamationTriangle, FaLayerGroup, FaSearch } from "react-icons/fa";
import DataTable from "./DataTable";


const MOCK_HOLD_RECORDS = [
    {
        id: 1,
        reelNo: "202607001-01",
        maNumber: "MA001",
        gsm: "80",
        currentSet: "1",
        speed: "450",
        theoreticalDraw: "12",
        shift: "A",
        parentReelNo: "20072607A",
        lotNo: "26072002",
        quality: "GLD",
        dCom: "62+65+89+62",
        idOd: "3/100",
        rate: 278.0,
        set: { setNo: 1, lengthSetPoint: 2800.0, weight: 1946.0 },
        rewoundWeight: 1946.0,
        trimWeight: 49.0,
        repulpWeight: 0.0,
        totalWeight: 1946.0,
        remarks: "Production Booking",
        hRemarks: "Edge trimming uneven, sent for hold check",
        date: "04/07/2026",
        time: "08:00",
        qcStatus: "Hold",
        qcNote: "",
        items: [
            { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
            { itemCode: "GLD250BDL06500800P", gsm: 250, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
            { itemCode: "GLD250REL08900000P", gsm: 250, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
        ],
    },
    {
        id: 2,
        reelNo: "202607001-02",
        maNumber: "MA002",
        gsm: "100",
        currentSet: "2",
        speed: "420",
        theoreticalDraw: "11",
        shift: "A",
        parentReelNo: "20072607A",
        lotNo: "26072003",
        quality: "GLD",
        dCom: "70+95",
        idOd: "3/100",
        rate: 265.0,
        set: { setNo: 2, lengthSetPoint: 2600.0, weight: 1780.0 },
        rewoundWeight: 1780.0,
        trimWeight: 40.0,
        repulpWeight: 0.0,
        totalWeight: 1780.0,
        remarks: "Production Booking",
        hRemarks: "Edge cut off-tolerance, needs re-check",
        date: "04/07/2026",
        time: "08:15",
        qcStatus: "Re-work",
        qcNote: "Item edge cut off-tolerance, re-check before dispatch.",
        items: [
            { itemCode: "GLD100REL07000000P", gsm: 100, sizeA: 70.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
            { itemCode: "GLD100REL09500000P", gsm: 100, sizeA: 95.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
        ],
    },
    {
        id: 3,
        reelNo: "202607002-01",
        maNumber: "MA003",
        gsm: "120",
        currentSet: "3",
        speed: "430",
        theoreticalDraw: "13",
        shift: "B",
        parentReelNo: "20072607B",
        lotNo: "26072004",
        quality: "GLD",
        dCom: "62+65+89",
        idOd: "3/100",
        rate: 270.0,
        set: { setNo: 3, lengthSetPoint: 2700.0, weight: 1890.0 },
        rewoundWeight: 1890.0,
        trimWeight: 45.0,
        repulpWeight: 0.0,
        totalWeight: 1890.0,
        remarks: "Production Booking",
        hRemarks: "Weight variation observed, on hold for QC",
        date: "04/07/2026",
        time: "09:00",
        qcStatus: "Hold",
        qcNote: "",
        items: [
            { itemCode: "GLD120REL06200000P", gsm: 120, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
            { itemCode: "GLD120BDL06500800P", gsm: 120, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
            { itemCode: "GLD120REL08900000P", gsm: 120, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
        ],
    },
    {
        id: 4,
        reelNo: "202607003-01",
        maNumber: "MA004",
        gsm: "140",
        currentSet: "4",
        speed: "410",
        theoreticalDraw: "10",
        shift: "C",
        parentReelNo: "20072607C",
        lotNo: "26072005",
        quality: "GLD",
        dCom: "62+89",
        idOd: "3/100",
        rate: 280.0,
        set: { setNo: 4, lengthSetPoint: 2900.0, weight: 2010.0 },
        rewoundWeight: 2010.0,
        trimWeight: 52.0,
        repulpWeight: 0.0,
        totalWeight: 2010.0,
        remarks: "Production Booking",
        hRemarks: "Surface mark noticed near core, held for review",
        date: "04/07/2026",
        time: "09:30",
        qcStatus: "Hold",
        qcNote: "",
        items: [
            { itemCode: "GLD140REL06200000P", gsm: 140, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
            { itemCode: "GLD140REL08900000P", gsm: 140, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
        ],
    },
];

const STATUS_BADGE_STYLES = {
    Hold: { background: "#fff5f5", color: "#e03131" },
    "Re-work": { background: "#fff3bf", color: "#e8590c" },
    Prime: { background: "#e6fcf5", color: "#0ca678" },
    NCP: { background: "#fff5f5", color: "#e03131" },
    Mix: { background: "#e7f5ff", color: "#1971c2" },
};

const buildRollCardData = (rec) => ({
    parentRollNo: rec.parentReelNo,
    date: rec.date,
    time: rec.time,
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
    qcStatus: rec.qcStatus,
    qcNote: rec.qcNote,
});

const ManageHoldReels = ({ initialRecords = MOCK_HOLD_RECORDS }) => {
    const [records, setRecords] = useState(initialRecords);
    const [searchTerm, setSearchTerm] = useState("");
    const [rollCardData, setRollCardData] = useState(null);
    const [rollCardOpen, setRollCardOpen] = useState(false);
    const [activeRecordId, setActiveRecordId] = useState(null);
    const [showHistory, setShowHistory] = useState(false);
    const [editingStatus, setEditingStatus] = useState(null);

    const holdRecords = useMemo(() => records.filter((rec) => rec.qcStatus === "Hold"), [records]);
    const clearedRecords = useMemo(() => records.filter((rec) => rec.qcStatus !== "Hold"), [records]);

    const filteredHoldRecords = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();
        if (!term) return holdRecords;
        return holdRecords.filter(
            (rec) =>
                rec.reelNo.toLowerCase().includes(term) ||
                rec.maNumber.toLowerCase().includes(term) ||
                rec.parentReelNo.toLowerCase().includes(term)
        );
    }, [holdRecords, searchTerm]);

    const handleViewRollCard = (rec) => {
        setActiveRecordId(rec.id);
        setRollCardData(buildRollCardData(rec));
        setRollCardOpen(true);
    };

    const handleItemsChange = (updatedItems) => {
        if (!activeRecordId) return;
        setRecords((prev) =>
            prev.map((rec) => (rec.id === activeRecordId ? { ...rec, items: updatedItems } : rec))
        );
        setRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
    };

    const handleSaveQc = ({ status, qcNote, items }) => {
        if (!activeRecordId) return;
        setRecords((prev) =>
            prev.map((rec) =>
                rec.id === activeRecordId ? { ...rec, qcStatus: status, qcNote, items } : rec
            )
        );
        setRollCardOpen(false);
        setActiveRecordId(null);
        setRollCardData(null);
    };
    const holdColumns = [
        {
            key: "reelNo",
            label: "Reel No",
            render: (rec) => <span className={classes["roll-badge"]}>{rec.reelNo}</span>,
        },
        { key: "parentReelNo", label: "Parent Reel No" },
        { key: "lotNo", label: "Lot No" },
        { key: "quality", label: "Quality" },
        { key: "gsm", label: "GSM" },
        { key: "currentSet", label: "Ass Set" },
        { key: "speed", label: "Speed" },
        { key: "shift", label: "Shift", render: (rec) => <strong>{rec.shift}</strong> },
        { key: "hRemarks", label: "Remarks", render: (rec) => rec.hRemarks || "-" },
        {
            key: "qcStatus",
            label: "QC Status",
            render: (rec) =>
                editingStatus === rec.id ? (
                    <select
                        autoFocus
                        className={classes.statusSelect}
                        value={rec.qcStatus}
                        onChange={(e) => {
                            const value = e.target.value;
                            setRecords((prev) =>
                                prev.map((row) => (row.id === rec.id ? { ...row, qcStatus: value } : row))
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
                        <option value="Hold">Hold</option>
                        <option value="Prime">Prime</option>
                        <option value="NCP">NCP</option>
                        <option value="Mix">Mix</option>
                    </select>
                ) : (
                    <span
                        className={classes.statusBadge}
                        style={STATUS_BADGE_STYLES[rec.qcStatus]}
                        onClick={() => setEditingStatus(rec.id)}
                    >
                        {rec.qcStatus}
                    </span>
                ),
        },
        {
            key: "action",
            label: "Action",
            width: "1%",
            nowrap: true,
            render: (rec) => (
                <button
                    type="button"
                    className={classes["btn-review"]}
                    title="Open Reel Card"
                    onClick={() => handleViewRollCard(rec)}
                >
                    <FaLayerGroup color="blue" /> View
                </button>
            ),
        },
    ];

    const historyColumns = [
        {
            key: "reelNo",
            label: "Reel No",
            render: (rec) => <span className={classes["roll-badge"]}>{rec.reelNo}</span>,
        },
        {
            key: "maNumber",
            label: "MA No",
            render: (rec) => <span className={classes["ma-tag"]}>{rec.maNumber}</span>,
        },
        {
            key: "qcStatus",
            label: "QC Status",
            render: (rec) => (
                <span className={classes["status-badge"]} style={STATUS_BADGE_STYLES[rec.qcStatus] || {}}>
                    {rec.qcStatus}
                </span>
            ),
        },
        {
            key: "qcNote",
            label: "QC Remarks",
            render: (rec) => rec.qcNote || "-",
        },
    ];
    return (
        <div className={classes["mhr-screen"]}>
            {/* Single screen: child reel details list */}
            <div className={classes["master-panel"]}>
                <div className={classes["mhr-header"]}>
                    <div>
                        <h2>
                            <FaExclamationTriangle color="blue" className={classes["mhr-header-icon"]} /> Manage Hold Reels
                        </h2>
                        <p className={classes.subtitle}>QC Handling &middot; {holdRecords.length} on Hold</p>
                    </div>

                    <div className={classes["search-box"]}>
                        <FaSearch />
                        <input
                            type="text"
                            placeholder="Search Reel No / Parent Reel / MA No..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <DataTable
                    columns={holdColumns}
                    data={filteredHoldRecords}
                    rowKey={(rec) => rec.id}
                    rowClassName={() => classes["mhr-row"]}
                    emptyMessage={
                        holdRecords.length === 0
                            ? "No child reels are currently on Hold."
                            : `No Hold reels match "${searchTerm}".`
                    }
                />

                {clearedRecords.length > 0 && (
                    <div className={classes["mhr-history"]}>
                        <button
                            type="button"
                            className={classes["btn-toggle-history"]}
                            onClick={() => setShowHistory((prev) => !prev)}
                        >
                            {showHistory ? "Hide" : "Show"} Cleared This Session ({clearedRecords.length})
                        </button>

                        {showHistory && (
                            <DataTable
                                columns={historyColumns}
                                data={clearedRecords}
                                rowKey={(rec) => rec.id}
                                rowClassName={() => classes["mhr-row"]}
                                onRowClick={(rec) => handleViewRollCard(rec)}
                            />
                        )}
                    </div>
                )}
            </div>

            {/* Popup card on icon click  no MA summary panel */}
            <RollCard
                data={rollCardData}
                open={rollCardOpen}
                onClose={() => {
                    setRollCardOpen(false);
                    setActiveRecordId(null);
                    setRollCardData(null);
                }}
                onItemsChange={handleItemsChange}
                qcMode
                onSaveQc={handleSaveQc}
            />
        </div>
    );
};

export default ManageHoldReels;