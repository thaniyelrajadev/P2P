import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import useFetch from "use-http";
import { useReactToPrint } from "react-to-print";

import {
  FaSearch,
  FaBoxOpen,
  FaCheckCircle,
  FaUndo,
  FaExclamationCircle,
  FaPrint,
} from "react-icons/fa";

import classes from "./BookChildReel.module.css";
import DataTable from "./DataTable";
import ReelSticker from "./ReelSticker";

import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";

const ReelQc = () => {

  const LOGO_SRC = "/logo.png";

const printAreaRef = useRef(null);
const [printJob, setPrintJob] = useState(null);


  const dispatch = useDispatch();

  const { post } = useFetch(api, {
    cachePolicy: "no-cache",
  });

  const PACK_STATUS_ID = 110;
  const PACKED_STATUS_ID = 111;

  const [childReels, setChildReels] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  // Keep search loading separate from status-update loading.
  const [isFetching, setIsFetching] = useState(false);
  const [processingChildId, setProcessingChildId] = useState(null);

  // Bottom-right notification.
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  const showToast = (message, type = "success") => {
    setToast({
      message,
      type,
    });

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);


  const toReelStickerData = (row) => {
    const qcType =
      row.jumboMixItemId != null
        ? "Mix"
        : "Prime";
  
    const location =
      row.locationMaster?.locationName ||
      row.locationMaster?.name ||
      row.locationMaster?.location ||
      row.locationId ||
      "";
  
    const zone =
      row.zoneMaster?.zoneName ||
      row.zoneMaster?.name ||
      row.zoneMaster?.zone ||
      row.zoneId ||
      "";
  
    return {
      reelNo: row.jumboNumber,
      product: row.product,
      gsm: row.gsm,
      order: row.orderNumber,
      customer: row.consigneeName,
  
      sizeA: row.sizeA,
      sizeB: row.sizeB,
  
      orderType: row.orderType || "",
  
      weight: row.actWeight,
      outerDiameter: row.outerDia,
  
      location,
      zone,
      qcType,
    };
  };


  // Print selected child reel
const handlePrintChildSticker = (row) => {
  if (!row) {
    return;
  }

  setPrintJob({
    type: "reel",
    items: [row],
  });
};

// React-to-print configuration
const handlePrint = useReactToPrint({
  contentRef: printAreaRef,

  documentTitle: "Child Reel Sticker",

  pageStyle: `
    @page {
      size: 100mm 120mm;
      margin: 0;
    }

    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
    }

    .print-page {
      width: 100mm;
      height: 120mm;
      overflow: hidden;
      page-break-after: always;
      break-after: page;
    }

    .print-page:last-child {
      page-break-after: auto;
      break-after: auto;
    }
  `,

  onAfterPrint: () => {
    setPrintJob(null);
  },
});

// Print after sticker DOM renders
useEffect(() => {
  if (printJob) {
    handlePrint();
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [printJob]);

  // Check the Boolean response returned by Spring Boot.
  const isApiSuccess = (res) => {
    return (
      res === true ||
      res === "true" ||
      res?.data === true ||
      res?.success === true ||
      res?.status === "success"
    );
  };

  // Fetch child reels with Pack status (110) and Packed status (111).
  const fetchChildReels = async (search = "") => {
    try {
      setIsFetching(true);

    

      const res = await post("/jumbo/child-reels", {
        childStatusIdList: [110, 111],
       
      });

      const data = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
        ? res.data
        : [];

      setChildReels(data);
    } catch (error) {
      console.error("Failed to fetch finishing child reels", error);
      showAlert("Failed to load child reels.", "danger");
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchChildReels();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Search child reel / jumbo number / MA number.
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchChildReels(searchInput);
  };

  // Display child reel reference.
  const getChildReelNumber = (row) => {
    return (
      row.childRefNo ||
      row.jumboNumber ||
      `ID-${row.rollChildId}`
    );
  };

  // Get Pack/Packed status name.
  // Check the status ID first to avoid displaying stale joined data.
  const getPackStatusName = (row) => {
    if (Number(row.childStatusId) === PACK_STATUS_ID) {
      return "Pack";
    }

    if (Number(row.childStatusId) === PACKED_STATUS_ID) {
      return "Packed";
    }

    return row.statusMaster?.statusName || "Unknown";
  };

  // Check whether this row is currently packed.
  const isPacked = (row) => {
    return Number(row.childStatusId) === PACKED_STATUS_ID;
  };

  // Update Pack/Packed status.
  // 110 -> 111: Mark as Packed.
  // 111 -> 110: Revert to Pack.
  const handleUpdatePackStatus = async (row, targetStatusId) => {
    // Prevent multiple status updates at the same time.
    if (processingChildId !== null) {
      return;
    }

    const isMarkingPacked =
      Number(targetStatusId) === PACKED_STATUS_ID;

    const childReelNumber = getChildReelNumber(row);

    try {
      setProcessingChildId(row.rollChildId);

      const res = await post("/rollChildReel/update-pack-status", {
        rollChildId: row.rollChildId,
        childStatusId: targetStatusId,
      });

      if (!isApiSuccess(res)) {
        showToast(
          isMarkingPacked
            ? "Failed to mark child reel as Packed."
            : "Failed to revert child reel to Pack.",
          "danger"
        );
        return;
      }

      const updatedStatusName = isMarkingPacked
        ? "Packed"
        : "Pack";

      // Update the table only after successful API response.
      setChildReels((prev) =>
        prev.map((item) =>
          String(item.rollChildId) === String(row.rollChildId)
            ? {
                ...item,
                childStatusId: targetStatusId,
                statusMaster: {
                  ...(item.statusMaster || {}),
                  statusId: targetStatusId,
                  statusName: updatedStatusName,
                },
              }
            : item
        )
      );

      // Bottom-right success notification.
      showToast(
        isMarkingPacked
          ? `${childReelNumber} marked as Packed.`
          : `${childReelNumber} reverted to Pack.`,
        "success"
      );
    } catch (error) {
      console.error("Failed to update pack status", error);

      showToast(
        error?.message || "An error occurred while updating status.",
        "danger"
      );
    } finally {
      setProcessingChildId(null);
    }
  };

  // QC status styling.
  const getQcStatusStyle = (status) => {
    switch ((status || "").toLowerCase()) {
      case "prime":
        return {
          background: "#e6f4ea",
          color: "#1e7e34",
          border: "1px solid #b7e1c2",
        };

      case "ncp":
        return {
          background: "#fdecea",
          color: "#c0392b",
          border: "1px solid #f5c6cb",
        };

      case "hold":
        return {
          background: "#fff8e1",
          color: "#946200",
          border: "1px solid #ffe08a",
        };

      default:
        return {
          background: "#eef1f4",
          color: "#495057",
          border: "1px solid #dee2e6",
        };
    }
  };

  const columns = [
    {
      key: "childRefNo",
      label: "Child Reel No",
      render: (row) => (
        <span className={classes["ma-tag"]}>
          {getChildReelNumber(row)}
        </span>
      ),
    },
    /* {
      key: "manufacturingAdviceNo",
      label: "MA No",
      render: (row) => row.manufacturingAdviceNo || "-",
    },
    {
      key: "setNumber",
      label: "Set No",
      render: (row) => row.setNumber || "-",
    }, */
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
      key: "sizeA",
      label: "Size A",
      render: (row) =>
        row.sizeA !== null && row.sizeA !== undefined
          ? `${row.sizeA} mm`
          : "-",
    },
    {
      key: "sizeB",
      label: "Size B",
      render: (row) =>
        row.sizeB !== null && row.sizeB !== undefined
          ? `${row.sizeB} mm`
          : "-",
    },
    {
      key: "actWeight",
      label: "Act. Wgt",
      render: (row) =>
        row.actWeight !== null && row.actWeight !== undefined
          ? `${row.actWeight} MT`
          : "-",
    },
    {
      key: "orderNumber",
      label: "Order Number",
      render: (row) => row.orderNumber || "-",
    },

    // QC status.
    {
      key: "qcStatus",
      label: "QC Status",
      render: (row) => {
        const qcStatus = row.qcStatusMaster?.statusName || "N/A";
        const statusStyle = getQcStatusStyle(qcStatus);

        return (
          <span
            style={{
              display: "inline-block",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 600,
              whiteSpace: "nowrap",
              ...statusStyle,
            }}
          >
            {qcStatus}
          </span>
        );
      },
    },

    // Pack / Packed column.
    {
      key: "packStatus",
      label: "Pack",
      render: (row) => {
        const packed = isPacked(row);

        const processing =
          processingChildId !== null &&
          String(processingChildId) === String(row.rollChildId);

        const statusName = getPackStatusName(row);

        return (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              minWidth: "150px",
            }}
          >
            {!packed ? (
              // Pack -> Packed (110 -> 111)
              <button
                type="button"
                disabled={processingChildId !== null}
                onClick={() =>
                  handleUpdatePackStatus(row, PACKED_STATUS_ID)
                }
                title="Mark as Packed"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  padding: "6px 14px",
                  whiteSpace: "nowrap",
                  minWidth: "90px",
                  cursor:
                    processingChildId !== null
                      ? "not-allowed"
                      : "pointer",
                  background: "#fff8e1",
                  color: "#946200",
                  border: "1px solid #ffe08a",
                  borderRadius: "6px",
                  fontWeight: 600,
                  opacity:
                    processingChildId !== null ? 0.6 : 1,
                }}
              >
                <FaBoxOpen color="#946200" />

                <span>
                  {processing ? "Processing..." : statusName}
                </span>
              </button>
            ) : (
              <>
                {/* Packed status - Green color */}
                <button
                  type="button"
                  disabled
                  title="Already Packed"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    padding: "6px 14px",
                    whiteSpace: "nowrap",
                    minWidth: "90px",
                    cursor: "default",
                    background: "#e6f4ea",
                    color: "#1e7e34",
                    border: "1px solid #b7e1c2",
                    borderRadius: "6px",
                    fontWeight: 600,
                    opacity: 1,
                  }}
                >
                  <FaCheckCircle color="#275833" />
                  <span>Packed</span>
                </button>


                <button
  type="button"
  title="Print Child Reel Sticker"
  onClick={() => handlePrintChildSticker(row)}
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "34px",
    height: "34px",
    background: "#eff6ff",
    color: "#2563eb",
    border: "1px solid #bfdbfe",
    borderRadius: "6px",
    cursor: "pointer",
    flexShrink: 0,
  }}
>
  <FaPrint />
</button>

                {/* Revert Packed -> Pack (111 -> 110) */}
                <button
                  type="button"
                  disabled={processingChildId !== null}
                  onClick={() =>
                    handleUpdatePackStatus(row, PACK_STATUS_ID)
                  }
                  title="Revert to Pack"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "6px 10px",
                    cursor:
                      processingChildId !== null
                        ? "not-allowed"
                        : "pointer",
                    background: "#fff",
                    color: "#2563eb",
                    border: "1px solid #cbd5e1",
                    borderRadius: "6px",
                    opacity:
                      processingChildId !== null ? 0.6 : 1,
                  }}
                >
                  {processing ? (
                    <span>...</span>
                  ) : (
                    <FaUndo color="blue" />
                  )}
                </button>
              </>
            )}
          </div>
        );
      },
    },
  ];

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
            <h2>Reel Finishing</h2>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "8px",
            }}
          >
            <form
              onSubmit={handleSearchSubmit}
              className={classes["search-container-box"]}
            >
              <input
                type="text"
                placeholder="Search or Scan Child Reel..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className={classes["search-input-field"]}
              />

              <button
                type="submit"
                disabled={isFetching}
                className={classes["search-btn-trigger"]}
              >
                <FaSearch style={{ marginRight: "4px" }} />
                Search
              </button>
            </form>
          </div>
        </div>

        {/* SEARCH LOADING */}
        {isFetching && (
          <p
            style={{
              padding: "15px",
              color: "#2563eb",
              fontWeight: "bold",
            }}
          >
            Loading child reels...
          </p>
        )}

        {/* CHILD REEL TABLE */}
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
                rowClassName={(row) =>
                  isPacked(row) ? classes["packed-row"] : ""
                }
              />

              {childReels.length === 0 && (
                <p
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#64748b",
                  }}
                >
                  No child reels found.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM-RIGHT TOAST NOTIFICATION */}
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            background:
              toast.type === "success" ? "#1e7e34" : "#c0392b",
            color: "#fff",
            padding: "12px 18px",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "14px",
            fontWeight: 600,
            zIndex: 9999,
            maxWidth: "400px",
          }}
          role="status"
        >
          {toast.type === "success" ? (
            <FaCheckCircle />
          ) : (
            <FaExclamationCircle />
          )}

          {toast.message}
        </div>
      )}

      {/* HIDDEN DYNAMIC STICKER PRINT AREA */}
<div
  style={{
    position: "fixed",
    left: "-10000px",
    top: 0,
    width: "max-content",
  }}
>
  <div ref={printAreaRef}>
    {printJob?.type === "reel" &&
      printJob.items.map((row) => (
        <div
          className="print-page"
          key={`reel-${row.rollChildId}`}
        >
          <ReelSticker
            data={toReelStickerData(row)}
            logoSrc={LOGO_SRC}
          />
        </div>
      ))}
  </div>
</div>

    </div>
  );
};

export default ReelQc;
