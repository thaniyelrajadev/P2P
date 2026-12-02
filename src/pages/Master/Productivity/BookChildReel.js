
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import useFetch from "use-http";
import { FaEye, FaArrowLeft, FaSave, FaPaperPlane } from "react-icons/fa";
import classes from "./BookChildReel.module.css";

import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import { generateToken } from "../../../Components/GenerateToken";

const BookChildReel = () => {
  const dispatch = useDispatch();
  const { get, post, loading } = useFetch(api, {
    cachePolicy: "no-cache",
  });

  const [maList, setMaList] = useState([]);
  const [selectedMap, setSelectedMap] = useState(null);
  const [childReels, setChildReels] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [processingChildId, setProcessingChildId] = useState(null);
  const [savedChildIds, setSavedChildIds] = useState({});

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  useEffect(() => {
    fetchMaList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch MA list
  const fetchMaList = async () => {
    try {
      const res = await post("/jumbo/map-items", {
        mapStatusId: 101,
      });

      let list = [];

      if (Array.isArray(res)) list = res;
      else if (res && Array.isArray(res.data)) list = res.data;

      setMaList(list);
    } catch (error) {
      console.error("Failed to fetch MA list", error);
      showAlert("Failed to load records.", "danger");
    }
  };

  const handleViewChildReels = async (item) => {
    setSelectedMap(item);
    setChildReels([]);
    setDrafts({});
    setSavedChildIds({});
  
    try {
      const res = await post("/jumbo/child-reels", {jumboItemId: item.jumboItemId, itemMapId: item?.itemMapId, "random" : generateToken()});
  console.log("result ===>", res)
      const data = Array.isArray(res) ? res : res?.data || [];
  
      setChildReels(data);
  
      const initialDrafts = {};
  
      data.forEach((cr) => {
        initialDrafts[cr.rollChildId] = {
          actWeight: cr.actWeight ?? "",
          outerDia: cr.outerDia ?? "",
        };
      });
  
      setDrafts(initialDrafts);
  
    } catch (error) {
      console.error("Failed to fetch child reels", error);
      showAlert("Failed to load child reels.", "danger");
    }
  };

  // Refresh child reels after saving or sending to QC
  const refreshChildReels = async () => {
    if (!selectedMap) return;

    const res = await get(
      `/jumbo/child-reels/${selectedMap.jumboItemId}`
    );

    const data = Array.isArray(res) ? res : res?.data || [];

    setChildReels(data);

    const updatedDrafts = {};

    data.forEach((cr) => {
      updatedDrafts[cr.rollChildId] = {
        actWeight: cr.actWeight ?? "",
        outerDia: cr.outerDia ?? "",
      };
    });

    setDrafts(updatedDrafts);
  };

  const handleDraftChange = (id, field, value) => {
    setDrafts((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value,
      },
    }));
  
    // Any input modification requires saving again
    setSavedChildIds((prev) => ({
      ...prev,
      [id]: false,
    }));
  };

  const handleSaveCard = async (childReel) => {
    const draft = drafts[childReel.rollChildId];
    if (!draft.actWeight) {
      showAlert("Please enter Actual Weight before saving.", "danger");
      return;
    }

    try {
      const payload = {
        rollChildId: childReel.rollChildId,
        actWeight: draft.actWeight,
        outerDia: draft.outerDia
      };

      const res = await post("/jumbo/update-child-reel", payload);

      if (res === true || res === "true" || (res && res.status === "success") || typeof res === "string") {
        setSavedChildIds((prev) => ({
          ...prev,
          [childReel.rollChildId]: true,
        }));
        showAlert(`Child Reel saved successfully!`, "success");
      } else {
        showAlert("Failed to save data.", "danger");
      }
    } catch (error) {
      console.error("Error saving child reel", error);
      showAlert("An error occurred while saving.", "danger");
    }
  };

  // Check whether child reel is eligible to send to QC
  const canSendToQC = (childReel) => {
    const draft = drafts[childReel.rollChildId] || {};

    const weight = draft.actWeight;
    const outerDia = draft.outerDia;

    return (
      savedChildIds[childReel.rollChildId] === true &&
      childReel.childStatusId === 104 &&
      weight !== null &&
      weight !== undefined &&
      String(weight).trim() !== "" &&
      Number(weight) > 0 &&
      outerDia !== null &&
      outerDia !== undefined &&
      String(outerDia).trim() !== "" &&
      Number(outerDia) > 0
    );
  };
// Send child reel to QC
const handleSendToQC = async (childReel) => {
  if (!canSendToQC(childReel)) {
    showAlert(
      "Please enter Actual Weight and Outer Dia before sending to QC.",
      "danger"
    );
    return;
  }

  const confirmed = window.confirm(
    `Do you want to send Child Reel ${
      childReel.jumboNumber
        ? `${childReel.jumboNumber}C${String(
            childReel.rollChildId
          ).padStart(2, "0")}`
        : childReel.rollChildId
    } to QC?`
  );

  if (!confirmed) return;

  try {
    setProcessingChildId(childReel.rollChildId);

    const payload = {
      rollChildId: childReel.rollChildId,
    };

    const res = await post("/rollChildReel/senttoqc", payload);

    if (
      res === true ||
      res === "true" ||
      res?.status === "success"
    ) {
      showAlert("Child Reel successfully sent to QC!", "success");

      // Reload updated child status from backend
      await refreshChildReels();
    } else {
      showAlert("Failed to send Child Reel to QC.", "danger");
    }
  } catch (error) {
    console.error("Error sending child reel to QC", error);
    showAlert("An error occurred while sending to QC.", "danger");
  } finally {
    setProcessingChildId(null);
  }
};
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
            <h2>
              {selectedMap
                ? `MA NO - ${selectedMap.manufacturingAdviceNo}`
                : "Book Child Reel-Capture Weight"}
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "8px",
            }}
          >
            {selectedMap && (
              <button
                onClick={() => {
                  setSelectedMap(null);
                  setChildReels([]);
                  setDrafts({});
                }}
                className={classes["download-btn-secondary"]}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                }}
              >
                <FaArrowLeft style={{ color: "blue" }} />
                Back to List
              </button>
            )}
          </div>
        </div>

        {loading && (
          <p
            style={{
              padding: "15px",
              color: "#2563eb",
              fontWeight: "bold",
            }}
          >
            Loading data...
          </p>
        )}

        {/* MA LIST */}
        {!selectedMap && !loading && (
          <div
            className={classes.previewContainer}
            style={{ marginTop: "10px" }}
          >
            <div className={classes["table-responsive"]}>
              <table className={classes["ma-details-table"]}>
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>MA No</th>
                    <th>Set No</th>
                    <th>Product</th>
                    <th>GSM</th>
                    <th>Deckle Size</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {maList.map((item) => (
                    <tr key={item.itemMapId}>
                      <td>
                        <span className={classes["roll-badge"]}>
                          {item?.jumboNumber}
                        </span>
                      </td>

                      <td>
                        <span className={classes["ma-tag"]}>
                          {item.manufacturingAdviceNo}
                        </span>
                      </td>

                      <td>{item.setNumber}</td>
                      <td>{item.product}</td>
                      <td>{item.gsm}</td>
                      <td>{item.deckle}</td>

                      <td>
                        <button
                          className={classes["icon-btn-view"]}
                          onClick={() => handleViewChildReels(item)}
                          title="View Child Reels"
                        >
                          <FaEye />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {maList.length === 0 && (
                    <tr>
                      <td
                        colSpan="7"
                        style={{
                          textAlign: "center",
                          padding: "20px",
                          color: "#64748b",
                        }}
                      >
                        No scheduled items found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CHILD REEL CARDS */}
        {selectedMap && !loading && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(360px, 1fr))",
              gap: "24px",
              padding: "15px 0",
            }}
          >
            {childReels.map((cr) => {
              const isEditable = cr.childStatusId === 104;
              const isEligibleForQC = canSendToQC(cr);
              const isProcessing =
                processingChildId === cr.rollChildId;

              return (
                <div
                  key={cr.rollChildId}
                  style={{
                    background: "#fff",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                    borderLeft: "4px solid #2563eb",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Background */}
                  <div
                    style={{
                      position: "absolute",
                      top: "-20px",
                      right: "-20px",
                      width: "160px",
                      height: "160px",
                      background: "#f0f5ff",
                      borderRadius: "50%",
                      zIndex: 0,
                    }}
                  />

                  {/* Header: Child Reel ID and Status */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      zIndex: 1,
                      marginBottom: "20px",
                    }}
                  >
                    <strong
                      style={{
                        color: "#1e293b",
                        fontSize: "1.15rem",
                        fontWeight: "800",
                      }}
                    >
                      {cr.jumboNumber
                        ? `${cr.jumboNumber}C${String(
                            cr.rollChildId
                          ).padStart(2, "0")}`
                        : `ID: ${cr.rollChildId}`}
                    </strong>

                    {/* Clickable status only when eligible */}
                    {isEligibleForQC ? (
                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={() => handleSendToQC(cr)}
                        title="Click to send to QC"
                        style={{
                          background: "#2563eb",
                          color: "#fff",
                          padding: "7px 16px",
                          borderRadius: "20px",
                          fontSize: "0.85rem",
                          fontWeight: "600",
                          border: "none",
                          cursor: isProcessing
                            ? "not-allowed"
                            : "pointer",
                          opacity: isProcessing ? 0.6 : 1,
                        }}
                      >
                        {isProcessing
                          ? "Processing..."
                          : cr.statusMaster?.statusName || "Pending"}
                        {!isProcessing && (
                          <FaPaperPlane
                            style={{ marginLeft: "7px" }}
                          />
                        )}
                      </button>
                    ) : (
                      <span
                        style={{
                          background: "#64748b",
                          color: "#fff",
                          padding: "5px 16px",
                          borderRadius: "20px",
                          fontSize: "0.85rem",
                          fontWeight: "600",
                          cursor: "not-allowed",
                        }}
                      >
                        {cr.statusMaster?.statusName || "Pending"}
                      </span>
                    )}
                  </div>

                  {/* Product and GSM */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      zIndex: 1,
                      marginBottom: "15px",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          color: "#94a3b8",
                          display: "block",
                          fontSize: "0.85rem",
                          marginBottom: "4px",
                        }}
                      >
                        Product
                      </span>

                      <strong
                        style={{
                          color: "#1e293b",
                          fontSize: "1.4rem",
                          display: "block",
                          fontWeight: "800",
                        }}
                      >
                        {cr.product || "N/A"}
                      </strong>

                      <span
                        style={{
                          color: "#64748b",
                          fontSize: "0.85rem",
                          textTransform: "uppercase",
                        }}
                      >
                        DUPLEX BOARD
                      </span>
                    </div>

                    <div
                      style={{
                        textAlign: "right",
                        display: "flex",
                        alignItems: "baseline",
                        gap: "6px",
                      }}
                    >
                      <strong
                        style={{
                          color: "#3b82f6",
                          fontSize: "2.2rem",
                          fontWeight: "800",
                          lineHeight: "1",
                        }}
                      >
                        {cr.gsm || "0"}
                      </strong>

                      <span
                        style={{
                          color: "#64748b",
                          fontSize: "0.9rem",
                          fontWeight: "700",
                        }}
                      >
                        GSM
                      </span>
                    </div>
                  </div>

                  {/* Specifications */}
                  <div
                    style={{
                      display: "flex",
                      background: "#f8fafc",
                      borderRadius: "8px",
                      padding: "14px 0",
                      zIndex: 1,
                    }}
                  >
                    {[
                      { label: "Size A", value: cr.sizeA },
                      { label: "Size B", value: cr.sizeB },
                      { label: "Net Wgt", value: cr.calWeightMt },
                    ].map((item, index) => (
                      <div
                        key={item.label}
                        style={{
                          flex: 1,
                          textAlign: "center",
                          borderRight:
                            index !== 2
                              ? "1px solid #e2e8f0"
                              : "none",
                        }}
                      >
                        <span
                          style={{
                            color: "#94a3b8",
                            fontSize: "0.85rem",
                            display: "block",
                            marginBottom: "6px",
                          }}
                        >
                          {item.label}
                        </span>

                        <strong
                          style={{
                            color: "#1e293b",
                            fontSize: "1.05rem",
                            fontWeight: "700",
                          }}
                        >
                          {item.value ?? "0"}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      borderTop: "1px dashed #cbd5e1",
                      margin: "20px 0",
                      zIndex: 1,
                    }}
                  />

                  {/* Input Fields */}
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      zIndex: 1,
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <label
                        style={{
                          display: "inline-block",
                          fontSize: "0.85rem",
                          color: "#475569",
                          marginBottom: "8px",
                          background: "#e2e8f0",
                          padding: "2px 6px",
                          borderRadius: "4px",
                        }}
                      >
                        Actual Wgt (MT)
                      </label>

                      <input
                        type="number"
                        step="0.1"
                        disabled={!isEditable || isProcessing}
                        value={
                          drafts[cr.rollChildId]?.actWeight ?? ""
                        }
                        onChange={(e) =>
                          handleDraftChange(
                            cr.rollChildId,
                            "actWeight",
                            e.target.value
                          )
                        }
                        onKeyDown={(e) =>
                          e.key === "Enter" &&
                          isEditable &&
                          handleSaveCard(cr)
                        }
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid #cbd5e1",
                          boxSizing: "border-box",
                          fontSize: "1.05rem",
                          outlineColor: "#2563eb",
                          color: "#0f172a",
                          fontWeight: "500",
                          background: isEditable
                            ? "#fff"
                            : "#f1f5f9",
                          cursor: isEditable
                            ? "text"
                            : "not-allowed",
                        }}
                      />
                    </div>

                    <div style={{ flex: 1 }}>
                      <label
                        style={{
                          display: "inline-block",
                          fontSize: "0.85rem",
                          color: "#475569",
                          marginBottom: "8px",
                          background: "#e2e8f0",
                          padding: "2px 6px",
                          borderRadius: "4px",
                        }}
                      >
                        Outer Dia (mm)
                      </label>

                      <input
                        type="number"
                        step="0.1"
                        disabled={!isEditable || isProcessing}
                        value={
                          drafts[cr.rollChildId]?.outerDia ?? ""
                        }
                        onChange={(e) =>
                          handleDraftChange(
                            cr.rollChildId,
                            "outerDia",
                            e.target.value
                          )
                        }
                        onKeyDown={(e) =>
                          e.key === "Enter" &&
                          isEditable &&
                          handleSaveCard(cr)
                        }
                        style={{
                          width: "100%",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid #cbd5e1",
                          boxSizing: "border-box",
                          fontSize: "1.05rem",
                          outlineColor: "#2563eb",
                          color: "#0f172a",
                          fontWeight: "500",
                          background: isEditable
                            ? "#fff"
                            : "#f1f5f9",
                          cursor: isEditable
                            ? "text"
                            : "not-allowed",
                        }}
                      />
                    </div>
                  </div>

                  {/* Save Button - Only for childStatusId 104 */}
                  {isEditable && (
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => handleSaveCard(cr)}
                      style={{
                        width: "100%",
                        padding: "12px",
                        background: isProcessing
                          ? "#94a3b8"
                          : "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "1rem",
                        fontWeight: "600",
                        cursor: isProcessing
                          ? "not-allowed"
                          : "pointer",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "8px",
                        zIndex: 1,
                      }}
                    >
                      <FaSave />
                      {isProcessing ? "Processing..." : "Save Data"}
                    </button>
                  )}
                </div>
              );
            })}

            {childReels.length === 0 && (
              <p style={{ color: "#64748b" }}>
                No child reels found for this MA.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookChildReel;
