import React, { useState, useMemo, useEffect } from "react";
import {
    Card,
    Typography,
    Button,
    TextField,
    IconButton,
    Tooltip,
    Chip
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RollCard from "./RollCard";
import styles from "./JumboRewinding.module.css";

const JumboRewinding = ({ initialRollNo = "", onBack }) => {
    const [jumboSearchInput, setJumboSearchInput] = useState(initialRollNo);
    const [appliedJumboNo, setAppliedJumboNo] = useState(initialRollNo);
    const [rollCardOpen, setRollCardOpen] = useState(false);
    const [selectedRollCard, setSelectedRollCard] = useState(null);

    const [completedRows, setCompletedRows] = useState({});

    // Keep in sync if a different roll is opened from the list screen
    useEffect(() => {
        setJumboSearchInput(initialRollNo);
        setAppliedJumboNo(initialRollNo);
    }, [initialRollNo]);

    // Updated Production Master Roll Records to follow the YYYYMMNNN sequential format
    const [productionData] = useState([
        { rollNo: "202607001", date: "2026-07-09", shift: "A", status: "Active" },
        { rollNo: "202607002", date: "2026-07-09", shift: "A", status: "Active" },
    ]);

    // Updated internal roll references to keep tracking state metrics mapped accurately
    const [assignedMaRecords] = useState([
        {
            id: 1,
            rollNo: "202607001",
            maNumber: "MA-901",
            setNo: "1",
            product: "Kraft Paper Premium",
            gsm: "120",
            childSizes: [90, 125], // Set 1 specific breakdown
            childReelsCount: 2
        },
        {
            id: 2,
            rollNo: "202607001",
            maNumber: "MA-901",
            setNo: "2",
            product: "Kraft Paper Premium",
            gsm: "120",
            childSizes: [90, 125],
            childReelsCount: 2
        },
        {
            id: 3,
            rollNo: "202607001",
            maNumber: "MA-902",
            setNo: "1",
            product: "Fluting Medium",
            gsm: "140",
            childSizes: [100, 100, 110],
            childReelsCount: 3
        }
    ]);

    // Derived unique shortcuts badge list  still keyed by Roll No
    const availableJumbos = useMemo(() => {
        return [...new Set(productionData.map(item => item.rollNo))];
    }, [productionData]);

    // Filters matching sections by Roll No (not MA number)
    const filteredMaSections = useMemo(() => {
        if (!appliedJumboNo) return [];

        return assignedMaRecords.filter(record =>
            record.rollNo.toLowerCase().trim() === appliedJumboNo.toLowerCase().trim()
        );
    }, [appliedJumboNo, assignedMaRecords]);

    const handleSearch = () => {
        setAppliedJumboNo(jumboSearchInput);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const handleRewindAction = (sectionId) => {
        alert(`Rewind Completed`);
    };

    const handleView = (section) => {
        setSelectedRollCard({
            parentRollNo: section.rollNo,
            date: "2026-07-09",
            time: "10:30 AM",
            maNo: section.maNumber,
            shift: "A",
            lotNo: "LOT-001",
            gsm: section.gsm,
            quality: section.product,
            dCom: "-",
            rate: 0,
            remarks: "-",

            rewoundWeight: 1200,
            trimWeight: 25,
            repulpWeight: 10,
            totalWeight: 1235,

            set: {
                setNo: section.setNo,
                lengthSetPoint: 1500,
                weight: 1200,
            },

            items: section.childSizes.map((size, index) => ({
                itemCode: `${section.product} ${index + 1}`,
                gsm: section.gsm,
                sizeA: size,
                sizeB: "-",
                customerName: "Customer",
            })),
        });

        setRollCardOpen(true);
    };

    const handleComplete = (id) => {
        setCompletedRows((prev) => ({
            ...prev,
            [id]: true,
        }));
    };

    return (
        <div className={styles.container}>
            {/* Top Layout Header Layout Info */}
            <div className={styles.pageHeader}>
                <div className={styles.topLeftHeaderGroup}>
                    <div className={styles.titleRow}>
                        {onBack && (
                            <Tooltip title="Back to Roll List">
                                <IconButton size="small" onClick={onBack} className={styles.backButton}>
                                    <ArrowBackIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        )}
                        <Typography className={styles.headerTitle}>
                            Book Rewind
                        </Typography>
                    </div>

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

                        <div className={styles.jumboPrototypeShortcuts}>
                            <span>Quick Select: </span>
                            {availableJumbos.map(no => (
                                <span
                                    key={no}
                                    className={styles.shortcutBadge}
                                    onClick={() => {
                                        setJumboSearchInput(no);
                                        setAppliedJumboNo(no);
                                    }}
                                >
                                    {no}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Target Display Panel Layer */}
            {!appliedJumboNo ? (
                <Card className={styles.fallbackCard}>
                    Please query a target production Jumbo Roll record number to display structural cutting operational segments.
                </Card>
            ) : filteredMaSections.length === 0 ? (
                <Card className={styles.fallbackCard}>
                    No active cutting MA headers or production planning sets could be matched for selection reference: "{appliedJumboNo}".
                </Card>
            ) : (
                <div className={styles.tableContainer}>
                    <table className={styles.maTable}>
                        <thead>
                            <tr>
                                <th>MA No</th>
                                <th>Set No</th>
                                <th>Product</th>
                                <th>GSM</th>
                                <th>Deckle Size</th>
                                <th>Child Reels</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredMaSections.map((section) => (
                                <tr key={section.id}>
                                    <td>{section.maNumber}</td>
                                    <td>{section.setNo}</td>
                                    <td>{section.product}</td>
                                    <td>{section.gsm}</td>
                                    <td>{section.childSizes.join(" + ")}</td>
                                    <td>{section.childReelsCount}</td>

                                    <td>
                                        {completedRows[section.id] ? (
                                            <Chip
                                                label="Completed"
                                                color="success"
                                                size="small"
                                            />
                                        ) : (
                                            <Chip
                                                label="Pending"
                                                color="warning"
                                                size="small"
                                            />
                                        )}
                                    </td>

                                    <td>
                                        <Tooltip title="View Roll Card">
                                            <IconButton
                                                color="primary"
                                                onClick={() => handleView(section)}
                                            >
                                                <VisibilityIcon />
                                            </IconButton>
                                        </Tooltip>

                                        <Tooltip title="Approve">
                                            <span>
                                                <IconButton
                                                    color="success"
                                                    disabled={completedRows[section.id]}
                                                    onClick={() => handleComplete(section.id)}
                                                >
                                                    <CheckCircleIcon />
                                                </IconButton>
                                            </span>
                                        </Tooltip>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <RollCard
                        open={rollCardOpen}
                        onClose={() => setRollCardOpen(false)}
                        data={selectedRollCard}
                        readOnly={true}
                    />
                </div>
            )}
        </div>
    );
};

export default JumboRewinding;
