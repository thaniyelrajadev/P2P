
import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import useFetch from "use-http";
import {
    FaSearch,
    FaMapMarkedAlt,
    FaArrowLeft,
    FaSave,
} from "react-icons/fa";

import classes from "./BookChildReel.module.css";
import DataTable from "./DataTable";

import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";

const PACKED_STATUS_ID = 111;

const ReelQc = () => {
    const dispatch = useDispatch();

    const { post, get } = useFetch(api, {
        cachePolicy: "no-cache",
    });

    // ------------------------------------------------
    // STATE
    // ------------------------------------------------

    const [childReels, setChildReels] = useState([]);
    const [zoneOptions, setZoneOptions] = useState([]);

    const [searchInput, setSearchInput] = useState("");

    const [selectedChildRow, setSelectedChildRow] = useState(null);
    const [selectedZoneId, setSelectedZoneId] = useState("");

    const [matchedStock, setMatchedStock] = useState([]);

    const [currentView, setCurrentView] = useState("list");

    const [isFetching, setIsFetching] = useState(false);
    const [isLoadingZones, setIsLoadingZones] = useState(false);
    const [isLoadingStock, setIsLoadingStock] = useState(false);
    const [isSavingZone, setIsSavingZone] = useState(false);

    // ------------------------------------------------
    // ALERT
    // ------------------------------------------------

    const showAlert = useCallback(
        (message, type = "success") => {
            dispatch(
                alertActions.showAlertHandler({
                    showAlert: true,
                    alertMessage: message,
                    alertVariant: type,
                })
            );
        },
        [dispatch]
    );

    // ------------------------------------------------
    // RESPONSE HELPERS
    // ------------------------------------------------

    const isApiSuccess = (res) => {
        return (
            res === true ||
            res === "true" ||
            res?.data === true ||
            res?.success === true ||
            res?.status === "success"
        );
    };

    const getResponseList = (res) => {
        if (Array.isArray(res)) {
            return res;
        }

        if (Array.isArray(res?.data)) {
            return res.data;
        }

        if (Array.isArray(res?.data?.data)) {
            return res.data.data;
        }

        return [];
    };

    // Read the actual child status name from StatusMaster.
    const getChildStatusName = (row) => {
        return (
            row.statusMaster?.statusName ||
            row.statusMaster?.name ||
            row.statusMaster?.status ||
            "-"
        );
    };

    const getZoneName = (row) => {
        return (
            row.zoneMaster?.zoneName ||
            row.zoneName ||
            "-"
        );
    };

    const getLocationName = (row) => {
        return (
            row.locationMaster?.locationName ||
            row.locationName ||
            "-"
        );
    };

    // ------------------------------------------------
    // LOAD ZONE MASTER OPTIONS
    // GET /zoneMaster/loadOptions
    // ------------------------------------------------

    const fetchZoneOptions = useCallback(async () => {
        try {
            setIsLoadingZones(true);

            const res = await get("/zoneMaster/loadOptions");

            const data = getResponseList(res);

            setZoneOptions(data);
        } catch (error) {
            console.error("Failed to load zones:", error);

            showAlert("Failed to load Zone Master options.", "danger");
        } finally {
            setIsLoadingZones(false);
        }
    }, [get, showAlert]);

    // ------------------------------------------------
    // LOAD PACKED CHILD REELS
    // POST /rollChildReel/search-packed
    // ------------------------------------------------

    const fetchChildReels = useCallback(
        async (search = "") => {
            try {
                setIsFetching(true);

               

                const res = await post("/jumbo/child-reels", {
                    childStatusIdList: [PACKED_STATUS_ID],
                    
                  });

                const data = getResponseList(res);

                setChildReels(data);
            } catch (error) {
                console.error("Failed to load packed child reels:", error);

                showAlert(
                    "Failed to load packed child reels.",
                    "danger"
                );
            } finally {
                setIsFetching(false);
            }
        },
        [post, showAlert]
    );

    // ------------------------------------------------
    // INITIAL LOAD
    // ------------------------------------------------

    useEffect(() => {
        fetchChildReels();
        fetchZoneOptions();
    }, [fetchChildReels, fetchZoneOptions]);

    // ------------------------------------------------
    // SEARCH
    // ------------------------------------------------

    const handleSearchSubmit = (e) => {
        e.preventDefault();

        fetchChildReels(searchInput);
    };

    // ------------------------------------------------
    // LOAD EXISTING ALLOCATED STOCK FOR SAME ORDER
    // POST /rollChildReel/search-zone-stock
    // ------------------------------------------------

    const handleAllocate = async (row) => {
        setSelectedChildRow(row);

        // Retain the currently allocated zone when reopening.
        setSelectedZoneId(
            row.zoneId != null ? String(row.zoneId) : ""
        );

        setMatchedStock([]);
        setCurrentView("allocation");

        try {
            setIsLoadingStock(true);

            const res = await post("/rollChildReel/search-zone-stock", {
                rollChildId: row.rollChildId,
            });

            const data = getResponseList(res);

            setMatchedStock(data);
        } catch (error) {
            console.error("Failed to load existing allocated stock:", error);

            showAlert(
                error?.message ||
                    "Failed to load existing allocated child reels.",
                "danger"
            );
        } finally {
            setIsLoadingStock(false);
        }
    };

    // ------------------------------------------------
    // SAVE ZONE ALLOCATION
    // POST /rollChildReel/update-zone
    // ------------------------------------------------

    const handleSaveZone = async () => {
        if (!selectedChildRow) {
            return;
        }

        if (!selectedZoneId) {
            showAlert("Please select a Zone.", "danger");
            return;
        }

        try {
            setIsSavingZone(true);

            const res = await post("/rollChildReel/update-zone", {
                rollChildId: selectedChildRow.rollChildId,
                zoneId: Number(selectedZoneId),
            });

            if (!isApiSuccess(res)) {
                showAlert("Failed to allocate Zone.", "danger");
                return;
            }

            const selectedOption = zoneOptions.find(
                (option) =>
                    String(option.value) === String(selectedZoneId)
            );

            const updatedRow = {
                ...selectedChildRow,
                zoneId: Number(selectedZoneId),
                zoneMaster: {
                    zoneId: Number(selectedZoneId),
                    zoneName: selectedOption?.label || "",
                },
            };

            // Update the selected row.
            setSelectedChildRow(updatedRow);

            // Update the main table without reloading the page.
            setChildReels((prev) =>
                prev.map((item) =>
                    String(item.rollChildId) ===
                    String(selectedChildRow.rollChildId)
                        ? {
                              ...item,
                              zoneId: Number(selectedZoneId),
                              zoneMaster: updatedRow.zoneMaster,
                          }
                        : item
                )
            );

            showAlert(
                `${selectedChildRow.childRefNo || selectedChildRow.jumboNumber} Zone allocated successfully.`,
                "success"
            );

            // Refresh reference stock after allocation.
            const stockRes = await post(
                "/rollChildReel/search-zone-stock",
                {
                    rollChildId: selectedChildRow.rollChildId,
                }
            );

            setMatchedStock(getResponseList(stockRes));
        } catch (error) {
            console.error("Failed to allocate zone:", error);

            showAlert(
                error?.message || "Error while allocating Zone.",
                "danger"
            );
        } finally {
            setIsSavingZone(false);
        }
    };

    // ------------------------------------------------
    // LIST TABLE COLUMNS
    // ------------------------------------------------

    const reelColumns = [
        {
            key: "childRefNo",
            label: "Child Reel Ref",
            render: (row) => (
                <span className={classes["ma-tag"]}>
                    {row.childRefNo || "-"}
                </span>
            ),
        },
        {
            key: "manufacturingAdviceNo",
            label: "MA No",
            render: (row) => row.manufacturingAdviceNo || "-",
        },
        {
            key: "setNumber",
            label: "Set No",
            render: (row) => row.setNumber || "-",
        },
        {
            key: "consigneeName",
            label: "Customer",
            render: (row) => row.consigneeName || "-",
        },
        {
            key: "product",
            label: "Product",
            render: (row) => row.product || "-",
        },
        {
            key: "sizeA",
            label: "Size A",
            render: (row) =>
                row.sizeA != null ? `${row.sizeA} mm` : "-",
        },
        {
            key: "sizeB",
            label: "Size B",
            render: (row) =>
                row.sizeB != null ? `${row.sizeB} mm` : "-",
        },
        {
            key: "gsm",
            label: "GSM",
            render: (row) => row.gsm || "-",
        },
        {
            key: "actWeight",
            label: "Act. Wgt",
            render: (row) =>
                row.actWeight != null
                    ? `${row.actWeight} MT`
                    : "-",
        },
        {
            key: "orderNumber",
            label: "Order No",
            render: (row) => row.orderNumber || "-",
        },
        {
            key: "statusMaster",
            label: "Status",
            render: (row) => (
                <span
                    style={{
                        display: "inline-block",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        background: "#e6f4ea",
                        color: "#1e7e34",
                        border: "1px solid #b7e1c2",
                        fontSize: "11px",
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                    }}
                >
                    {getChildStatusName(row)}
                </span>
            ),
        },
        {
            key: "locationMaster",
            label: "FG Location",
            render: (row) => (
                <span style={{ whiteSpace: "nowrap" }}>
                    {getLocationName(row)}
                </span>
            ),
        },
        {
            key: "zoneMaster",
            label: "Zone",
            render: (row) => (
                <span
                    style={{
                        color: row.zoneId ? "#2563eb" : "#64748b",
                        fontWeight: row.zoneId ? 700 : 500,
                    }}
                >
                    {getZoneName(row)}
                </span>
            ),
        },
        {
            key: "action",
            label: "Action",
            render: (row) => (
                <button
                    type="button"
                    onClick={() => handleAllocate(row)}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "7px 12px",
                        border: "1px solid #2563eb",
                        borderRadius: "6px",
                        background: "#eff6ff",
                        color: "#1d4ed8",
                        fontSize: "12px",
                        fontWeight: 700,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                    }}
                >
                    <FaMapMarkedAlt />
                    Allocate
                </button>
            ),
        },
    ];

    // ------------------------------------------------
    // SELECTED CHILD REEL TABLE
    // ------------------------------------------------

    const allocationColumns = [
        {
            key: "childRefNo",
            label: "Child Reel Ref",
            render: (row) => row.childRefNo || "-",
        },
        {
            key: "manufacturingAdviceNo",
            label: "MA No",
            render: (row) => row.manufacturingAdviceNo || "-",
        },
        {
            key: "consigneeName",
            label: "Customer",
            render: (row) => row.consigneeName || "-",
        },
        {
            key: "product",
            label: "Product",
            render: (row) => row.product || "-",
        },
        {
            key: "gsm",
            label: "GSM",
            render: (row) => row.gsm || "-",
        },
        {
            key: "size",
            label: "Size",
            render: (row) =>
                row.sizeA != null && row.sizeB != null
                    ? `${row.sizeA} × ${row.sizeB}`
                    : "-",
        },
        {
            key: "actWeight",
            label: "Act. Wgt",
            render: (row) =>
                row.actWeight != null
                    ? `${row.actWeight} MT`
                    : "-",
        },
        {
            key: "orderNumber",
            label: "Order No",
            render: (row) => row.orderNumber || "-",
        },
        {
            key: "zone",
            label: "Select Zone",
            render: () => (
                <select
                    value={selectedZoneId}
                    disabled={isLoadingZones || isSavingZone}
                    onChange={(e) =>
                        setSelectedZoneId(e.target.value)
                    }
                    style={{
                        minWidth: "170px",
                        padding: "7px 10px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "6px",
                        background: "#fff",
                        color: "#1e40af",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                    }}
                >
                    <option value="">Select Zone</option>

                    {zoneOptions.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>
            ),
        },
    ];

    // ------------------------------------------------
    // EXISTING ALLOCATED STOCK TABLE
    // ------------------------------------------------

    const stockColumns = [
        {
            key: "childRefNo",
            label: "Child Reel Ref",
            render: (row) => row.childRefNo || "-",
        },
        {
            key: "manufacturingAdviceNo",
            label: "MA No",
            render: (row) => row.manufacturingAdviceNo || "-",
        },
        {
            key: "consigneeName",
            label: "Customer",
            render: (row) => row.consigneeName || "-",
        },
        {
            key: "product",
            label: "Product",
            render: (row) => row.product || "-",
        },
        {
            key: "gsm",
            label: "GSM",
            render: (row) => row.gsm || "-",
        },
        {
            key: "size",
            label: "Size",
            render: (row) =>
                row.sizeA != null && row.sizeB != null
                    ? `${row.sizeA} × ${row.sizeB}`
                    : "-",
        },
        {
            key: "actWeight",
            label: "Act. Wgt",
            render: (row) =>
                row.actWeight != null
                    ? `${row.actWeight} MT`
                    : "-",
        },
        {
            key: "orderNumber",
            label: "Order No",
            render: (row) => row.orderNumber || "-",
        },
        {
            key: "locationMaster",
            label: "Location",
            render: (row) => getLocationName(row),
        },
        {
            key: "zoneMaster",
            label: "Zone",
            render: (row) => (
                <span
                    style={{
                        color: "#2563eb",
                        fontWeight: 700,
                    }}
                >
                    {getZoneName(row)}
                </span>
            ),
        },
    ];

    // ------------------------------------------------
    // UI
    // ------------------------------------------------

    return (
        <div
            className={classes["jumbo-dashboard"]}
            style={{
                flexDirection: "column",
                overflowY: "auto",
                height: "auto",
            }}
        >
            {/* ============================================
                LIST VIEW
            ============================================ */}

            {currentView === "list" && (
                <div
                    className={classes["master-panel"]}
                    style={{ width: "100%" }}
                >
                    {/* HEADER */}
                    <div className={classes["panel-header"]}>
                        <div>
                            <h2>Mark Reel Zone</h2>
                        </div>

                        <form
                            onSubmit={handleSearchSubmit}
                            className={classes["search-container-box"]}
                        >
                            <input
                                type="text"
                                placeholder="Search or Scan Child Reel..."
                                value={searchInput}
                                onChange={(e) =>
                                    setSearchInput(e.target.value)
                                }
                                className={
                                    classes["search-input-field"]
                                }
                            />

                            <button
                                type="submit"
                                disabled={isFetching}
                                className={
                                    classes["search-btn-trigger"]
                                }
                            >
                                <FaSearch
                                    style={{ marginRight: "4px" }}
                                />
                                Search
                            </button>
                        </form>
                    </div>

                    {/* SUMMARY */}
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: "10px",
                            padding: "12px 18px",
                        }}
                    >
                        <span
                            style={{
                                fontSize: "13px",
                                fontWeight: 600,
                                color: "#475569",
                            }}
                        >
                            Packed Child Reels
                        </span>

                        <span
                            style={{
                                background: "#e6f4ea",
                                color: "#1e7e34",
                                border: "1px solid #b7e1c2",
                                padding: "5px 12px",
                                borderRadius: "20px",
                                fontSize: "12px",
                                fontWeight: 700,
                            }}
                        >
                            Total: {childReels.length}
                        </span>
                    </div>

                    {/* LOADING */}
                    {isFetching && (
                        <p
                            style={{
                                padding: "15px",
                                color: "#2563eb",
                                fontWeight: 600,
                            }}
                        >
                            Loading packed child reels...
                        </p>
                    )}

                    {/* TABLE */}
                    {!isFetching && (
                        <div className={classes.previewContainer}>
                            <div
                                className={classes.tableCard}
                                style={{
                                    width: "100%",
                                    overflowX: "auto",
                                }}
                            >
                                <DataTable
                                    columns={reelColumns}
                                    data={childReels}
                                    rowKey={(row) => row.rollChildId}
                                    compact
                                    emptyMessage="No packed child reels found."
                                />

                                {childReels.length === 0 && (
                                    <p
                                        style={{
                                            textAlign: "center",
                                            padding: "20px",
                                            color: "#64748b",
                                        }}
                                    >
                                        No packed child reels found.
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ============================================
                ALLOCATION VIEW
            ============================================ */}

            {currentView === "allocation" && selectedChildRow && (
                <>
                    {/* FIRST TABLE: SELECTED CHILD REEL */}
                    <div
                        className={classes["master-panel"]}
                        style={{
                            width: "100%",
                            marginBottom: "18px",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: "10px",
                                padding: "16px 18px",
                            }}
                        >
                            <div>
                                <h3 style={{ margin: 0 }}>
                                    Allocate Zone
                                </h3>

                                <p
                                    style={{
                                        margin: "5px 0 0",
                                        fontSize: "12px",
                                        color: "#64748b",
                                    }}
                                >
                                    Select a zone for the current child reel.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setCurrentView("list")}
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "7px",
                                    padding: "8px 14px",
                                    border: "1px solid #64748b",
                                    borderRadius: "6px",
                                    background: "#fff",
                                    color: "#475569",
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    cursor: "pointer",
                                }}
                            >
                                <FaArrowLeft />
                                Back
                            </button>
                        </div>

                        <div
                            className={classes.previewContainer}
                            style={{ padding: "0 15px 15px" }}
                        >
                            <div
                                className={classes.tableCard}
                                style={{
                                    width: "100%",
                                    overflowX: "auto",
                                }}
                            >
                                <DataTable
                                    columns={allocationColumns}
                                    data={[selectedChildRow]}
                                    rowKey={(row) => row.rollChildId}
                                    compact
                                />
                            </div>
                        </div>

                        {/* SAVE BUTTON */}
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "flex-end",
                                padding: "0 18px 16px",
                            }}
                        >
                            <button
                                type="button"
                                onClick={handleSaveZone}
                                disabled={
                                    isSavingZone ||
                                    isLoadingZones ||
                                    !selectedZoneId
                                }
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "7px",
                                    padding: "9px 18px",
                                    border: "none",
                                    borderRadius: "6px",
                                    background:
                                        isSavingZone ||
                                        !selectedZoneId
                                            ? "#94a3b8"
                                            : "#2563eb",
                                    color: "#fff",
                                    fontSize: "13px",
                                    fontWeight: 700,
                                    cursor:
                                        isSavingZone ||
                                        !selectedZoneId
                                            ? "not-allowed"
                                            : "pointer",
                                }}
                            >
                                <FaSave />

                                {isSavingZone
                                    ? "Saving..."
                                    : "Save Allocation"}
                            </button>
                        </div>
                    </div>

                    {/* SECOND TABLE: ALREADY ALLOCATED CHILD REELS */}
                    <div
                        className={classes["master-panel"]}
                        style={{ width: "100%" }}
                    >
                        <div style={{ padding: "16px 18px" }}>
                            <h3 style={{ margin: 0 }}>
                                Existing Allocated Stock - Same Order
                            </h3>

                            <p
                                style={{
                                    margin: "5px 0 0",
                                    fontSize: "12px",
                                    color: "#64748b",
                                }}
                            >
                                Existing child reels with the same order
                                number and an allocated zone and location.
                            </p>
                        </div>

                        {isLoadingStock && (
                            <p
                                style={{
                                    padding: "12px 18px",
                                    color: "#2563eb",
                                    fontWeight: 600,
                                }}
                            >
                                Loading existing allocated stock...
                            </p>
                        )}

                        {!isLoadingStock && (
                            <div
                                className={classes.previewContainer}
                                style={{ padding: "0 15px 15px" }}
                            >
                                <div
                                    className={classes.tableCard}
                                    style={{
                                        width: "100%",
                                        overflowX: "auto",
                                    }}
                                >
                                    <DataTable
                                        columns={stockColumns}
                                        data={matchedStock}
                                        rowKey={(row) => row.rollChildId}
                                        compact
                                        emptyMessage="No existing allocated child reels found for this order."
                                    />

                                    {matchedStock.length === 0 && (
                                        <p
                                            style={{
                                                textAlign: "center",
                                                padding: "20px",
                                                color: "#64748b",
                                            }}
                                        >
                                            No existing allocated child reels
                                            found for this order.
                                        </p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default ReelQc;
