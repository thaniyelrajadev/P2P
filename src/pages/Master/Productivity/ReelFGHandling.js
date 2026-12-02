
import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import useFetch from "use-http";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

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

    const [childReels, setChildReels] = useState([]);
    const [locationOptions, setLocationOptions] = useState([]);

    const [searchInput, setSearchInput] = useState("");

    const [isFetching, setIsFetching] = useState(false);
    const [isLoadingLocations, setIsLoadingLocations] = useState(false);
    const [updatingChildId, setUpdatingChildId] = useState(null);

    const showAlert = (message, type = "success") => {
        dispatch(
            alertActions.showAlertHandler({
                showAlert: true,
                alertMessage: message,
                alertVariant: type,
            })
        );
    };

    // Handle API response success.
    const isApiSuccess = (res) => {
        return (
            res === true ||
            res === "true" ||
            res?.data === true ||
            res?.success === true ||
            res?.status === "success"
        );
    };

    // Extract list from API response.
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

    // ------------------------------------------------
    // LOAD LOCATION MASTER OPTIONS
    // ------------------------------------------------

    const fetchLocationOptions = useCallback(async () => {
        try {
            setIsLoadingLocations(true);

            const res = await get("/locationMaster/loadOptions");

            const data = getResponseList(res);

            setLocationOptions(data);
        } catch (error) {
            console.error("Failed to load locations:", error);
            showAlert("Failed to load FG locations.", "danger");
        } finally {
            setIsLoadingLocations(false);
        }
    }, [get]);

    // ------------------------------------------------
    // LOAD PACKED CHILD REELS (STATUS 111)
    // ------------------------------------------------

    const fetchChildReels = useCallback(async (search = "") => {
        try {
            setIsFetching(true);

            

            const res = await post("/jumbo/child-reels", {
                childStatusIdList: [PACKED_STATUS_ID],
                
              });

            const data = getResponseList(res);

            setChildReels(data);
        } catch (error) {
            console.error("Failed to load packed child reels:", error);

            showAlert("Failed to load packed child reels.", "danger");
        } finally {
            setIsFetching(false);
        }
    }, [post]);

    // Initial loading.
    useEffect(() => {
        fetchChildReels();
        fetchLocationOptions();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ------------------------------------------------
    // SEARCH
    // ------------------------------------------------

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        fetchChildReels(searchInput);
    };

    // ------------------------------------------------
    // UPDATE CHILD REEL LOCATION
    // ------------------------------------------------

    const handleLocationChange = async (row, selectedLocationId) => {
        if (!selectedLocationId) {
            return;
        }

        if (updatingChildId !== null) {
            return;
        }

        const previousLocationId = row.locationId;

        // Avoid unnecessary API calls.
        if (
            String(previousLocationId || "") ===
            String(selectedLocationId)
        ) {
            return;
        }

        try {
            setUpdatingChildId(row.rollChildId);

            const res = await post("/rollChildReel/update-location", {
                rollChildId: row.rollChildId,
                locationId: Number(selectedLocationId),
            });

            if (!isApiSuccess(res)) {
                showAlert("Failed to update FG location.", "danger");
                return;
            }

            const selectedLocation = locationOptions.find(
                (item) =>
                    String(item.value) === String(selectedLocationId)
            );

            // Update table only after successful API response.
            setChildReels((prev) =>
                prev.map((item) =>
                    String(item.rollChildId) ===
                    String(row.rollChildId)
                        ? {
                            ...item,
                            locationId: Number(selectedLocationId),
                            locationMaster: {
                                locationId: Number(selectedLocationId),
                                locationName: selectedLocation?.label || "",
                            },
                        }
                        : item
                )
            );

            showAlert(
                `${row.childRefNo || row.jumboNumber} location updated successfully.`,
                "success"
            );
        } catch (error) {
            console.error("Failed to update location:", error);

            showAlert(
                error?.message || "Error updating FG location.",
                "danger"
            );
        } finally {
            setUpdatingChildId(null);
        }
    };

    // ------------------------------------------------
    // TABLE COLUMNS
    // ------------------------------------------------

    const columns = [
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
            label: "Customer Name",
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

        // FG Location
        {
            key: "locationId",
            label: "FG Location",
            render: (row) => {
                const isUpdating =
                    String(updatingChildId) ===
                    String(row.rollChildId);

                return (
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "7px",
                            minWidth: "175px",
                        }}
                    >
                        <FaMapMarkerAlt
                            color="#2563eb"
                            size={13}
                        />

                        <select
                            value={row.locationId || ""}
                            disabled={
                                isLoadingLocations ||
                                updatingChildId !== null
                            }
                            onChange={(e) =>
                                handleLocationChange(
                                    row,
                                    e.target.value
                                )
                            }
                            style={{
                                padding: "6px 9px",
                                borderRadius: "6px",
                                border: "1px solid #ced4da",
                                fontSize: "12px",
                                fontWeight: 600,
                                minWidth: "145px",
                                background: "#eef1f4",
                                color: row.locationId
                                    ? "#2563eb"
                                    : "#64748b",
                                cursor: "pointer",
                                opacity:
                                    updatingChildId !== null &&
                                    !isUpdating
                                        ? 0.6
                                        : 1,
                            }}
                        >
                            <option value="" disabled>
                                Select Location
                            </option>

                            {locationOptions.map((option) => (
                                <option
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </option>
                            ))}
                        </select>

                        {isUpdating && (
                            <span
                                style={{
                                    fontSize: "11px",
                                    color: "#2563eb",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                Saving...
                            </span>
                        )}
                    </div>
                );
            },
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
            <div
                className={classes["master-panel"]}
                style={{ width: "100%" }}
            >
                {/* HEADER */}
                <div className={classes["panel-header"]}>
                    <div>
                        <h2>Book Reel FG</h2>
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
                        padding: "12px 18px",
                        flexWrap: "wrap",
                        gap: "10px",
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
                                columns={columns}
                                data={childReels}
                                rowKey={(row) => row.rollChildId}
                                compact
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
        </div>
    );
};

export default ReelQc;
