import React, { useState, useMemo } from "react";
import { FaTruck, FaTimes, FaArrowRight, FaCheckCircle, FaCircle, FaSearch } from "react-icons/fa";
import DataTable from "./DataTable";
import classes from "./ChildReelTracking.module.css";

const TRACKING_STAGES = ["Order", "Planning", "Production", "Conversion", "FG", "Dispatch"];

// Each row now carries a stageQty map -> qty (in MT) completed/available at that stage.
const initialRows = [
    {
        id: 1,
        childReel: "202607001C01",
        maNo: "MA001",
        sizeA: 96.5,
        sizeB: 91.5,
        reelWeight: 19.3,
        grain: "GLW",
        orderNumber: "0446",
        ccDate: "2026-06-06",
        stageIndex: 1,
        stageQty: { Order: 19.3, Planning: 19.3, Production: 0, Conversion: 0, FG: 0, Dispatch: 0 },
    },
    {
        id: 2,
        childReel: "202607001C02",
        maNo: "MA001",
        sizeA: 80,
        sizeB: 78.5,
        reelWeight: 17.9,
        grain: "BDL",
        orderNumber: "0458",
        ccDate: "2026-06-10",
        stageIndex: 2,
        stageQty: { Order: 17.9, Planning: 17.9, Production: 17.9, Conversion: 0, FG: 0, Dispatch: 0 },
    },
    {
        id: 3,
        childReel: "202607001C03",
        maNo: "MA001",
        sizeA: 91.5,
        sizeB: 78.5,
        reelWeight: 17.9,
        grain: "BDL",
        orderNumber: "0458",
        ccDate: "2026-06-12",
        stageIndex: 0,
        stageQty: { Order: 17.9, Planning: 0, Production: 0, Conversion: 0, FG: 0, Dispatch: 0 },
    },
    {
        id: 4,
        childReel: "202607001C04",
        maNo: "MA001",
        sizeA: 58.5,
        sizeB: 58.5,
        reelWeight: 19.3,
        grain: "GSW",
        orderNumber: "0446",
        ccDate: "2026-06-14",
        stageIndex: 4,
        stageQty: { Order: 19.3, Planning: 19.3, Production: 19.3, Conversion: 19.3, FG: 18.9, Dispatch: 0 },
    },
];

const ChildReelTracking = () => {
    const [rows, setRows] = useState(initialRows);
    const [trackingRow, setTrackingRow] = useState(null);
    const [searchInput, setSearchInput] = useState("");

    const handleOpenTracking = (row) => setTrackingRow(row);
    const handleCloseTracking = () => setTrackingRow(null);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
    };

    const filteredRows = useMemo(() => {
        const term = searchInput.trim().toUpperCase();
        if (!term) return rows;
        return rows.filter((row) => row.childReel.toUpperCase().includes(term));
    }, [rows, searchInput]);

    const handleScheduleForConversion = (id) => {
        setRows((prev) =>
            prev.map((row) =>
                row.id === id
                    ? { ...row, stageIndex: Math.max(row.stageIndex, TRACKING_STAGES.indexOf("Conversion")) }
                    : row
            )
        );
    };

    const columns = [
        {
            key: "childReel",
            label: "Child Reel Ref",
            render: (row) => <span className={classes.tag}>{row.childReel}</span>,
        },
        // {
        //     key: "maNo",
        //     label: "MA No",
        //     render: (row) => <span className={classes.tag}>{row.maNo}</span>,
        // },
        {
            key: "sizeA",
            label: "Size A",
            render: (row) => `${row.sizeA} mm`,
        },
        {
            key: "sizeB",
            label: "Size B",
            render: (row) => `${row.sizeB} mm`,
        },
        {
            key: "reelWeight",
            label: "Net Weight",
            render: (row) => <strong>{row.reelWeight} MT</strong>,
        },
        {
            key: "grain",
            label: "Grain Line",
        },
        {
            key: "orderNumber",
            label: "Order No",
        },
        {
            key: "ccDate",
            label: "CC Date",
        },
        {
            key: "status",
            label: "Status",
            render: (row) => (
                <span className={classes.statusPill}>{TRACKING_STAGES[row.stageIndex]}</span>
            ),
        },
        {
            key: "track",
            label: "Track",
            render: (row) => (
                <button
                    className={classes.iconBtn}
                    title="View order tracking status"
                    onClick={() => handleOpenTracking(row)}
                >
                    <FaTruck color="blue" />
                </button>
            ),
        },
        {
            key: "action",
            label: "Action",
            render: (row) => {
                const isScheduled = row.stageIndex >= TRACKING_STAGES.indexOf("Conversion");
                return (
                    <button
                        className={classes.scheduleBtn}
                        title="Schedule reel to move into conversion"
                        onClick={() => handleScheduleForConversion(row.id)}
                        disabled={isScheduled}
                    >
                        {isScheduled ? "Scheduled" : "Schedule"} <FaArrowRight size={11} />
                    </button>
                );
            },
        },
    ];

    return (
        <div className={classes.wrapper}>
            <div className={classes.tableCard}>
                <div className={classes.cardHeader}>
                    <h2 className={classes.heading}>Schedule Conversion</h2>
                    <form onSubmit={handleSearchSubmit} className={classes.searchBox}>
                        <FaSearch className={classes.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search Child Reel No..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            className={classes.searchInput}
                        />
                    </form>
                </div>

                <DataTable
                    columns={columns}
                    data={filteredRows}
                    rowKey={(row) => row.id}
                    emptyMessage={`No child reel found for "${searchInput}"`}
                />
            </div>

            {trackingRow && (
                <div className={classes.modalOverlay} onClick={handleCloseTracking}>
                    <div className={classes.modalCard} onClick={(e) => e.stopPropagation()}>
                        <div className={classes.modalHeader}>
                            <h3>
                                <span className={classes.tag}>{trackingRow.childReel}</span> Order Tracking
                            </h3>
                            <button className={classes.closeBtn} onClick={handleCloseTracking} title="Close">
                                <FaTimes />
                            </button>
                        </div>

                        <div className={classes.timelineWrapper}>
                            {/* Header */}
                            <div className={classes.timelineHeader}>
                                <span className={classes.headerStatus}>Status</span>
                                <span className={classes.headerQty}>Qty</span>
                            </div>

                            <ul className={classes.timeline}>
                                {TRACKING_STAGES.map((stage, index) => {
                                    const done = index <= trackingRow.stageIndex;
                                    const isCurrent = index === trackingRow.stageIndex;
                                    const qty = trackingRow.stageQty?.[stage] ?? 0;

                                    return (
                                        <li
                                            key={stage}
                                            className={`${classes.timelineItem} ${done ? classes.timelineDone : ""
                                                } ${isCurrent ? classes.timelineCurrent : ""}`}
                                        >
                                            <div className={classes.timelineLeft}>
                                                {done ? (
                                                    <FaCheckCircle className={classes.timelineIconDone} />
                                                ) : (
                                                    <FaCircle className={classes.timelineIconPending} />
                                                )}
                                                <span className={classes.timelineLabel}>{stage}</span>
                                            </div>

                                            <span className={classes.timelineQty}>
                                                {qty > 0 ? `${qty} MT` : "-"}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChildReelTracking;