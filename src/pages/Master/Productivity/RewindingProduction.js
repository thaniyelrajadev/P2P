import React, { useMemo, useState } from "react";
import {
    Card,
    Typography,
    Button,
    TextField
} from "@mui/material";

import dummyData from "./dummyData";
import {
    groupByMA,
    groupBySet,
    getMAHeader
} from "./helpers";
import styles from "./ViewProduction.module.css"; 
import ViewProductionPreview from "./ViewProductionPreview";

const RewindingProduction = () => {
    const [jumboSearchInput, setJumboSearchInput] = useState("");
    const [appliedJumboNo, setAppliedJumboNo] = useState("");
    const [showPreview, setShowPreview] = useState(false);
    const [previewRows, setPreviewRows] = useState([]);
    const [previewHeader, setPreviewHeader] = useState(null);

    // Get unique jumbo numbers for the prototype cheat-sheet list
    const prototypeAvailableJumbos = useMemo(() => {
        return [...new Set(dummyData.map(row => row.jumboRollNo).filter(Boolean))];
    }, []);

    /**
     * Group Data by MA Number and filter rows by Jumbo Roll Number prototype match
     */
    const filteredGroupedMA = useMemo(() => {
        if (!appliedJumboNo) {
            return groupByMA(dummyData);
        }
        
        const filteredData = dummyData.filter(row => 
            String(row.jumboRollNo || "")
                .toLowerCase()
                .includes(appliedJumboNo.toLowerCase())
        );
        return groupByMA(filteredData);
    }, [appliedJumboNo]);

    const handleSearch = () => {
        setAppliedJumboNo(jumboSearchInput);
    };

    /**
     * Open Preview for a specific Set
     */
    const handleViewSet = (setRows, maRows) => {
        setPreviewRows(setRows);
        setPreviewHeader(getMAHeader(maRows));
        setShowPreview(true);
    };

    if (showPreview) {
        return (
            <ViewProductionPreview
                rows={previewRows}
                header={previewHeader}
                onBack={() => setShowPreview(false)}
            />
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <div className={styles.topLeftHeaderGroup}>
                    <Typography className={styles.headerTitle}>
                        Rewinding Screen Production
                    </Typography>
                    
                    {/* Input Field Container with built-in clickable prototype examples directly underneath */}
                    <div className={styles.inputSearchWrapper}>
                        <TextField
                            label="Jumbo Roll Number"
                            size="small"
                            placeholder="Enter Jumbo No."
                            value={jumboSearchInput}
                            onChange={(e) => setJumboSearchInput(e.target.value)}
                            className={styles.jumboRollInput}
                            sx={{
                                '& .MuiInputBase-input': {
                                    padding: '8.5px 14px',
                                }
                            }}
                        />
                        <div className={styles.jumboPrototypeShortcuts}>
                            <span>Click to copy: </span>
                            {prototypeAvailableJumbos.map(no => (
                                <span 
                                    key={no} 
                                    className={styles.shortcutBadge}
                                    onClick={() => setJumboSearchInput(no)}
                                >
                                    {no}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Search Bar Controls */}
            <Card className={styles.searchCard}>
                <Typography variant="body2" color="textSecondary">
                    {appliedJumboNo ? `Showing results for Jumbo Roll: ${appliedJumboNo}` : "Enter a Jumbo Roll number or click search to browse all available assignments."}
                </Typography>
                <Button variant="contained" onClick={handleSearch}>
                    Search
                </Button>
            </Card>

            {/* Flatten and Map out each individual matching Set */}
            {Object.keys(filteredGroupedMA).length === 0 ? (
                <Card style={{ padding: '24px', textAlign: 'center', color: '#666' }}>
                    No matching production plan details found for this Jumbo Roll Number.
                </Card>
            ) : (
                Object.entries(filteredGroupedMA).map(([maNo, maRows]) => {
                    const groupedSets = groupBySet(maRows);

                    return Object.entries(groupedSets).map(([setNo, setRows]) => {
                        const header = getMAHeader(maRows);
                        const deckleSize = setRows[0]?.deckle || "N/A";
                        const childReelsCount = setRows.length;

                        return (
                            <Card
                                key={`${maNo}_set_${setNo}`}
                                className={styles.maHeader}
                                style={{ borderLeftColor: '#4caf50' }}
                            >
                                {/* Left Side Info */}
                                <div className={styles.maLeft}>
                                    <span className={styles.maNo}>
                                        {maNo}
                                    </span>
                                    <div style={{ display: "flex", flexDirection: "column" }}>
                                        <span className={styles.maProduct}>
                                            {header.product}
                                        </span>
                                        <span style={{ fontSize: "13px", color: "#666", fontWeight: "bold" }}>
                                            Set No: {setNo}
                                        </span>
                                    </div>
                                </div>

                                {/* Middle Core Specs & Deckle Size */}
                                <div className={styles.maRight}>
                                    <div>
                                        <span>GSM</span>
                                        <strong>{header.gsm}</strong>
                                    </div>
                                    <div>
                                        <span>Deckle (Cutting Size)</span>
                                        <strong style={{ color: "#d32f2f" }}>{deckleSize}</strong>
                                    </div>
                                    <div>
                                        <span>Child Reels</span>
                                        <strong>{childReelsCount}</strong>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <div className={styles.maAction}>
                                    <Button
                                        variant="contained"
                                        color="success"
                                        onClick={() => handleViewSet(setRows, maRows)}
                                    >
                                        Rewind
                                    </Button>
                                </div>
                            </Card>
                        );
                    });
                })
            )}
        </div>
    );
};

export default RewindingProduction;