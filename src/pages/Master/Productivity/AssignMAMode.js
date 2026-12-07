import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FaSpinner, FaPlus, FaEllipsisV } from "react-icons/fa";
import {
  FiEye,
  FiRotateCcw,
  FiSliders,
  FiInfo,
  FiFilePlus,
} from "react-icons/fi";
import DataTable from "./DataTable";
import classes from "./jumbo.module.css";

const labelStyle = {
  display: "block",
  minHeight: "auto",
  marginBottom: "4px",
  lineHeight: "17px",
};

const capsuleStyle = {
  display: "inline-block",
  padding: "6px 14px",
  borderRadius: "999px",
  background: "#eff6ff",
  color: "#1d4ed8",
  border: "1px solid #bfdbfe",
  fontSize: "13px",
  fontWeight: 600,
};

const AssignMAMode = ({
  showMaForm,
  loading,
  selectedMaId,
  setSelectedMaId,
  maType,
  setMaType,

  // Computed & State Props
  totalAssignedLength,
  bookedLength,
  lengthPercentage,
  isOverAssigned,
  lengthBarColor,
  rollDefects,
  targetLength,
  bookedWeight,
  targetWeight,
  totalAssignedCalWeight,
  isWeightTargetReached,
  assignedWeightPercentage,
  currentRollMaRecords,
  selectedChildReelMa,

  rollItemWeights = [],
  weightLoading = false,
  gsmOptions = [],
  fetchGsmByType,
  maNumberOptions,
  maFormData,
  setMaFormData,
  setMaNumberOptions,
  initialMaForm,

  // MA option handlers
  fetchMixMaOptions,
  fetchMaNumbersByProduct,

  // Weight row action handlers
  onAddWeightRow,
  selectedRollWghtId,
  onCarryForwardWeightRow,
  onAdjustOverAllocationWeightRow,
  hideWeightActions = false,
  // onCreateAndAssignMix,
  onStartMixCreate,
  onViewMaDetails,
  // Other handlers
  handleMaSubmit,
  setIsDefectPopupOpen,
  getChildReels,

  // Table Props
  maColumns,
  childReelColumns,
  maRowClassName,
}) => {
  // =====================================================
  // WEIGHT ACTION MENU STATES
  // =====================================================

  const [openWeightActionId, setOpenWeightActionId] = useState(null);

  const [weightActionMenuPos, setWeightActionMenuPos] = useState({
    top: 0,
    left: 0,
  });

  const weightActionMenuRef = useRef(null);

  // const [mixCreate, setMixCreate] = useState(null);
  // const [mixSaving, setMixSaving] = useState(false);

  // const mixGsmChoices = gsmOptions;
  // const STD_LENGTH = 2800;

  // useEffect(() => {
  //   setMixCreate(null);
  // }, [selectedMaId, maType]);

  // const submitMixCreate = async () => {
  //   // const sets = Number(mixCreate.totalSets);
  //   // const assigned = Number(mixCreate.assignedSet);
  //   const rowLen =
  //     Number(mixCreate.row.lengthTo) - Number(mixCreate.row.lengthFrom);
  //   const sets = rowLen > 0 ? Math.ceil(rowLen / STD_LENGTH) : 0;
  //   const assigned = Number(mixCreate.assignedSet);
  //   if (!mixCreate.gsm) {
  //     window.alert("Please select GSM.");
  //     return;
  //   }
  //   if (!Number.isInteger(sets) || sets < 1) {
  //     window.alert("No. of Sets must be a whole number, 1 or more.");
  //     return;
  //   }
  //   const rowItemLen =
  //     Number(mixCreate.row.lengthTo) - Number(mixCreate.row.lengthFrom);
  //   const calcTotal =
  //     rowItemLen > 0 && Number(mixCreate.gsm) > 0
  //       ? (rowItemLen *
  //           Number(mixCreate.row.deckleWidth) *
  //           Number(mixCreate.gsm)) /
  //         100000000
  //       : 0;
  //   const maxWeight = Number(mixCreate.row.calWeight);
  //   if (
  //     Number.isFinite(maxWeight) &&
  //     maxWeight > 0 &&
  //     calcTotal > maxWeight + 0.0005
  //   ) {
  //     window.alert(
  //       `Calculated weight (${calcTotal.toFixed(3)} MT) exceeds the Weight Details limit (${maxWeight.toFixed(3)} MT). Please select a lower GSM.`,
  //     );
  //     return;
  //   }
  //   if (!(assigned > 0)) {
  //     window.alert("Assigned Set must be greater than 0.");
  //     return;
  //   }
  //   if (assigned > sets) {
  //     window.alert("Assigned Set cannot exceed No. of Sets.");
  //     return;
  //   }
  //   setMixSaving(true);
  //   const ok = await onCreateAndAssignMix({
  //     weightRow: mixCreate.row,
  //     gsm: mixCreate.gsm,
  //     totalSets: sets,
  //     assignedSet: assigned,
  //     shift: mixCreate.shift,
  //   });
  //   setMixSaving(false);
  //   if (ok) setMixCreate(null);
  // };

  // Get a consistent key for each weight row.
  const getWeightActionKey = (entry) =>
    String(entry?.rollWghtId ?? entry?.id ?? "");

  // =====================================================
  // WEIGHT ROW PROGRESS CALCULATION
  // =====================================================

  const getWeightRowProgress = (entry) => {
    const fromLength = parseFloat(entry.lengthFrom);
    const toLength = parseFloat(entry.lengthTo);

    const availableLength =
      Number.isFinite(fromLength) &&
      Number.isFinite(toLength) &&
      toLength > fromLength
        ? toLength - fromLength
        : parseFloat(entry.itemLenght);

    const assignedLength = parseFloat(entry.totalAssignedLength || 0);

    if (
      !Number.isFinite(availableLength) ||
      availableLength <= 0 ||
      !Number.isFinite(assignedLength)
    ) {
      return null;
    }

    const percentage = (assignedLength / availableLength) * 100;

    const overAllocated = assignedLength > availableLength + 0.001;

    return {
      percent: percentage,
      overAllocated,
    };
  };

  // =====================================================
  // TOGGLE WEIGHT ACTION MENU
  // Uses viewport positioning like the first table.
  // =====================================================

  const handleToggleWeightActionMenu = (e, entry) => {
    e.stopPropagation();

    const actionKey = getWeightActionKey(entry);

    if (!actionKey) return;

    const rect = e.currentTarget.getBoundingClientRect();

    const menuWidth = 230;
    const menuHeight = 150;
    const gap = 6;
    const padding = 8;

    // Horizontal positioning
    let left = rect.right - menuWidth;

    if (left < padding) {
      left = rect.left;
    }

    left = Math.max(
      padding,
      Math.min(left, window.innerWidth - menuWidth - padding),
    );

    // Vertical positioning
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    let top;

    if (spaceBelow >= menuHeight + gap) {
      // Open below the button
      top = rect.bottom + gap;
    } else if (spaceAbove >= menuHeight + gap) {
      // Open above the button
      top = rect.top - menuHeight - gap;
    } else {
      // Use the available viewport space
      top = Math.max(
        padding,
        Math.min(rect.bottom + gap, window.innerHeight - menuHeight - padding),
      );
    }

    setWeightActionMenuPos({
      top,
      left,
    });

    setOpenWeightActionId((prev) => (prev === actionKey ? null : actionKey));
  };

  // =====================================================
  // CLOSE WEIGHT ACTION MENU
  // Outside click / scroll / resize
  // =====================================================

  useEffect(() => {
    if (openWeightActionId === null) return;

    const handleOutsideClick = (e) => {
      // Ignore clicks on another weight action trigger.
      if (
        e.target instanceof Element &&
        e.target.closest('[data-weight-action-trigger="true"]')
      ) {
        return;
      }

      if (
        weightActionMenuRef.current &&
        !weightActionMenuRef.current.contains(e.target)
      ) {
        setOpenWeightActionId(null);
      }
    };

    const handleScrollOrResize = () => {
      setOpenWeightActionId(null);
    };

    document.addEventListener("click", handleOutsideClick, true);

    window.addEventListener("scroll", handleScrollOrResize, true);

    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("click", handleOutsideClick, true);

      window.removeEventListener("scroll", handleScrollOrResize, true);

      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [openWeightActionId]);

  // =====================================================
  // WEIGHT DETAILS TABLE COLUMNS
  // =====================================================

  const weightColumns = [
    {
      key: "itemType",
      label: "Type",
      render: (entry) => entry.itemType || "-",
    },
    {
      key: "product",
      label: "Product",
      render: (entry) => entry.product || "-",
    },
    {
      key: "gsm",
      label: "GSM",
      render: (entry) => entry.gsm || "-",
    },
    {
      key: "lengthFrom",
      label: "Length From",
      render: (entry) => (entry.lengthFrom != null ? entry.lengthFrom : "-"),
    },
    {
      key: "lengthTo",
      label: "Length To",
      render: (entry) => (entry.lengthTo != null ? entry.lengthTo : "-"),
    },
    {
      key: "itemLenght",
      label: "Item Length",
      render: (entry) =>
        entry.itemLenght != null ? Number(entry.itemLenght).toFixed(2) : "-",
    },
    {
      key: "deckleWidth",
      label: "Width (CM)",
      render: (entry) =>
        entry.deckleWidth != null ? Number(entry.deckleWidth).toFixed(2) : "-",
    },
    {
      key: "calWeight",
      label: "Cal. Weight (MT)",
      render: (entry) =>
        entry.calWeight != null ? Number(entry.calWeight).toFixed(3) : "-",
    },
    {
      key: "totalAssignedLength",
      label: "Ass. Length",
      render: (entry) =>
        entry.totalAssignedLength != null
          ? Number(entry.totalAssignedLength).toFixed(3)
          : "-",
    },
    {
      key: "progress",
      label: "Progress %",
      align: "center",
      render: (entry) => {
        const progress = getWeightRowProgress(entry);

        if (!progress) return "-";

        return (
          <span
            style={{
              display: "inline-block",
              padding: "4px 9px",
              borderRadius: "12px",
              fontSize: "12px",
              fontWeight: 700,
              whiteSpace: "nowrap",
              color: progress.overAllocated ? "#dc2626" : "#047857",
              backgroundColor: progress.overAllocated ? "#fee2e2" : "#d1fae5",
            }}
          >
            {progress.percent.toFixed(2)}%
          </span>
        );
      },
    },

    // Action column
    {
      key: "action",
      label: "Actions",
      align: "center",
      render: (entry) => (
        <button
          type="button"
          className={classes["dot-menu-btn"]}
          data-weight-action-trigger="true"
          onClick={(e) => handleToggleWeightActionMenu(e, entry)}
          title="Actions"
        >
          <FaEllipsisV color="blue" />
        </button>
      ),
    },
  ];

  // =====================================================
  // PORTAL DROPDOWN
  // Rendered directly inside document.body.
  // This prevents DataTable overflow clipping.
  // =====================================================

  const renderWeightActionMenu = () => {
    if (openWeightActionId === null) return null;

    const activeWeightActionRow = rollItemWeights.find(
      (row) => getWeightActionKey(row) === openWeightActionId,
    );

    if (!activeWeightActionRow) return null;

    // Calculate selected weight row progress
    const activeWeightProgress = getWeightRowProgress(activeWeightActionRow);

    // Enable actions based on percentage
    const canFitToLength =
      !!activeWeightProgress && activeWeightProgress.percent < 100;

    const canAdjustOverAllocation =
      !!activeWeightProgress && activeWeightProgress.percent > 100;

    const canAssign =
      !activeWeightProgress || activeWeightProgress.percent < 100 - 0.001;
    const assignDisabledTitle = "Progress is 100%. Assign is not allowed";

    const menuItemStyle = {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      width: "100%",
      padding: "8px 12px",
      background: "none",
      border: "none",
      textAlign: "left",
      fontSize: "13px",
      fontWeight: 600,
      borderRadius: "4px",
    };

    const closeMenu = () => {
      setOpenWeightActionId(null);
    };

    return createPortal(
      <div
        ref={weightActionMenuRef}
        className={classes["action-popup"]}
        style={{
          position: "fixed",
          top: weightActionMenuPos.top,
          left: weightActionMenuPos.left,
          zIndex: 99999,
          background: "#ffffff",
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
          minWidth: "230px",
          maxHeight: "calc(100vh - 16px)",
          overflowY: "auto",
          overflowX: "hidden",
          padding: "4px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. ASSIGN MA */}
        <button
          type="button"
          disabled={!canAssign}
          title={canAssign ? "Assign MA" : assignDisabledTitle}
          style={{
            ...menuItemStyle,
            color: canAssign ? "#2563eb" : "#9ca3af",
            cursor: canAssign ? "pointer" : "not-allowed",
            opacity: canAssign ? 1 : 0.45,
          }}
          onClick={() => {
            if (!canAssign) return;
            closeMenu();

            if (onAddWeightRow) {
              // setMixCreate(null);
              onAddWeightRow(activeWeightActionRow);
            }
          }}
        >
          <FaPlus size={13} color={canAssign ? "#2563eb" : "#9ca3af"} />
          <span>Assign MA</span>
        </button>

        {String(activeWeightActionRow.itemType || "").toLowerCase() ===
          "mix" && (
          <button
            type="button"
            disabled={!canAssign}
            title={canAssign ? "Create & Assign MA" : assignDisabledTitle}
            style={{
              ...menuItemStyle,
              color: canAssign ? "#7c3aed" : "#9ca3af",
              cursor: canAssign ? "pointer" : "not-allowed",
              opacity: canAssign ? 1 : 0.45,
            }}
            onClick={() => {
              if (!canAssign) return;
              closeMenu();
              onStartMixCreate?.(activeWeightActionRow);
            }}
            // onClick={() => {
            //   closeMenu();
            //   fetchGsmByType?.("Mix");
            //   setMixCreate({
            //     row: activeWeightActionRow,
            //     gsm: "",
            //     totalSets: "",
            //     assignedSet: "",
            //     shift: "A",
            //   });
            //   if (onStartMixCreate) onStartMixCreate(activeWeightActionRow);
            // }}
          >
            <FiFilePlus size={13} color={canAssign ? "#7c3aed" : "#9ca3af"} />
            <span>Create & Assign MA</span>
          </button>
        )}

        {/* 2. Extend to Fit - ENABLE ONLY BELOW 100% */}
        <button
          type="button"
          disabled={!canFitToLength}
          style={{
            ...menuItemStyle,
            color: canFitToLength ? "#059669" : "#9ca3af",
            cursor: canFitToLength ? "pointer" : "not-allowed",
            opacity: canFitToLength ? 1 : 0.45,
          }}
          onClick={() => {
            if (!canFitToLength) return;

            closeMenu();

            if (onCarryForwardWeightRow) {
              onCarryForwardWeightRow(activeWeightActionRow);
            }
          }}
          title={
            canFitToLength
              ? "Extend to Fit"
              : "Available only when progress is below 100%"
          }
        >
          <FiRotateCcw
            size={15}
            color={canFitToLength ? "#059669" : "#9ca3af"}
            stroke={canFitToLength ? "#059669" : "#9ca3af"}
          />
          <span>Extend to Fit</span>
        </button>

        {/* 3. Cut Shot to Fit - ENABLE ONLY ABOVE 100% */}
        <button
          type="button"
          disabled={!canAdjustOverAllocation}
          style={{
            ...menuItemStyle,
            color: canAdjustOverAllocation ? "#d97706" : "#9ca3af",
            cursor: canAdjustOverAllocation ? "pointer" : "not-allowed",
            opacity: canAdjustOverAllocation ? 1 : 0.45,
          }}
          onClick={() => {
            if (!canAdjustOverAllocation) return;

            closeMenu();

            if (onAdjustOverAllocationWeightRow) {
              onAdjustOverAllocationWeightRow(activeWeightActionRow);
            }
          }}
          title={
            canAdjustOverAllocation
              ? "Cut Shot to Fit"
              : "Available only when progress is above 100%"
          }
        >
          <FiSliders
            size={15}
            color={canAdjustOverAllocation ? "#d97706" : "#9ca3af"}
            stroke={canAdjustOverAllocation ? "#d97706" : "#9ca3af"}
          />
          <span>Cut Shot to Fit</span>
        </button>
      </div>,
      document.body,
    );
  };

  // =====================================================
  // MAIN COMPONENT
  // =====================================================

  return (
    <div
      className={classes["ma-container"]}
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "32px",
        width: "100%",
        alignItems: "flex-start",
        flexWrap: "wrap",
        padding: "20px 4px",
      }}
    >
      {/* ================= LEFT SIDE ================= */}

      <div
        className={`${classes["ma-table-col"]} ${
          !showMaForm ? classes["expanded"] : ""
        }`}
        style={{
          flex: showMaForm ? "1 1 58%" : "1 1 100%",
          minWidth: "340px",
        }}
      >
        {/* ===== LENGTH CAPACITY PROGRESS BAR ===== */}

        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            padding: "10px 14px",
            marginBottom: "16px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "6px",
              fontSize: "12px",
              fontWeight: 600,
            }}
          >
            <span style={{ color: "#334155" }}>
              Assigned Length Progress:{" "}
              <strong style={{ color: lengthBarColor }}>
                {totalAssignedLength.toFixed(2)} m / {bookedLength.toFixed(2)} m
              </strong>
            </span>

            <span
              style={{
                color: lengthBarColor,
                fontWeight: 700,
                fontSize: "13px",
              }}
            >
              {lengthPercentage.toFixed(2)}%{" "}
              {isOverAssigned ? "(Overbooked)" : ""}
            </span>
          </div>

          <div
            style={{
              height: "12px",
              width: "100%",
              backgroundColor: "#e2e8f0",
              borderRadius: "999px",
              position: "relative",
              overflow: "visible",
              margin: "8px 0 4px 0",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${Math.min(lengthPercentage, 100)}%`,
                backgroundColor: lengthBarColor,
                borderRadius: "999px",
                transition: "width 0.4s ease, background-color 0.3s ease",
              }}
            />

            {bookedLength > 0 &&
              rollDefects.map((defect, index) => {
                const sLen = Number(defect.startLength || 0);
                const eLen = Number(defect.endLength || sLen);

                const leftPercent = Math.min(
                  Math.max((sLen / bookedLength) * 100, 0),
                  100,
                );

                return (
                  <div
                    key={defect.defectLengthId || index}
                    className={classes["defect-pin-wrapper"]}
                    style={{
                      left: `${leftPercent}%`,
                      position: "absolute",
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                      zIndex: 15,
                      cursor: "pointer",
                    }}
                  >
                    <span
                      className={classes["defect-pin-dot"]}
                      style={{
                        display: "block",
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        backgroundColor: "#ef4444",
                        border: "2px solid #ffffff",
                        boxShadow: "0 0 0 2px rgba(239, 68, 68, 0.45)",
                      }}
                    />

                    <div className={classes["defect-pin-tooltip"]}>
                      <div className={classes["defect-pin-title"]}>
                        Defect: {sLen}m - {eLen}m
                      </div>

                      <div className={classes["defect-pin-remarks"]}>
                        {defect.remarks && defect.remarks.trim()
                          ? defect.remarks
                          : "No remarks available"}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "10.5px",
              color: "#94a3b8",
              marginTop: "6px",
            }}
          >
            <span>0 m</span>
            <span>Target 80%: {targetLength.toFixed(2)} m</span>
            <span>100%: {bookedLength.toFixed(2)} m</span>
          </div>
        </div>

        {/* ===== METRIC CARDS ===== */}

        {/* <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          

          <div
            style={{
              padding: "14px 16px",
              borderRadius: "10px",
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: "#1d4ed8",
                fontWeight: 600,
              }}
            >
              Booked Target
            </div>

            <div
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#1e3a8a",
                marginTop: "4px",
              }}
            >
              {bookedWeight.toFixed(3)}{" "}
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                MT
              </span>
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "#3b82f6",
                marginTop: "4px",
              }}
            >
              {bookedLength.toFixed(2)}{" "}
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 400,
                }}
              >
                Mtrs
              </span>
            </div>
          </div>

          

          <div
            style={{
              padding: "14px 16px",
              borderRadius: "10px",
              background: "#f5f3ff",
              border: "1px solid #ddd6fe",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: "#6d28d9",
                fontWeight: 600,
              }}
            >
              80% Minimum Target
            </div>

            <div
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#5b21b6",
                marginTop: "4px",
              }}
            >
              {targetWeight.toFixed(3)}{" "}
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                MT
              </span>
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "#8b5cf6",
                marginTop: "4px",
              }}
            >
              {targetLength.toFixed(2)}{" "}
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 400,
                }}
              >
                Mtrs
              </span>
            </div>
          </div>

          

          <div
            style={{
              padding: "14px 16px",
              borderRadius: "10px",
              background: isWeightTargetReached
                ? "#ecfdf5"
                : "#fff7ed",
              border: `1px solid ${isWeightTargetReached
                  ? "#a7f3d0"
                  : "#fed7aa"
                }`,
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: isWeightTargetReached
                  ? "#047857"
                  : "#c2410c",
                fontWeight: 600,
              }}
            >
              Total Assigned
            </div>

            <div
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: isWeightTargetReached
                  ? "#065f46"
                  : "#9a3412",
                marginTop: "4px",
              }}
            >
              {totalAssignedCalWeight.toFixed(3)}{" "}
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                MT
              </span>
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: isWeightTargetReached
                  ? "#10b981"
                  : "#f97316",
                marginTop: "4px",
              }}
            >
              {totalAssignedLength.toFixed(2)}{" "}
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 400,
                }}
              >
                Mtrs
              </span>
            </div>
          </div>

          

          <div
            style={{
              padding: "14px 16px",
              borderRadius: "10px",
              background: "#f8fafc",
              border: "1px solid #cbd5e1",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: "#475569",
                fontWeight: 600,
              }}
            >
              Booked Capacity Used
            </div>

            <div
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#0f172a",
                marginTop: "4px",
              }}
            >
              {assignedWeightPercentage.toFixed(2)}%
            </div>

            <div
              style={{
                marginTop: "8px",
                height: "6px",
                background: "#e2e8f0",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${Math.min(
                    assignedWeightPercentage,
                    100
                  )}%`,
                  background: isWeightTargetReached
                    ? "#059669"
                    : "#f59e0b",
                  borderRadius: "10px",
                  transition: "width 0.3s ease",
                }}
              />
            </div>

            <div
              style={{
                fontSize: "11px",
                marginTop: "5px",
                color: "#64748b",
              }}
            >
              {isWeightTargetReached
                ? "80% target reached"
                : `${(
                  80 - assignedWeightPercentage
                ).toFixed(2)}% remaining`}
            </div>
          </div>
        </div> */}

        {/* ===== ASSIGNED MA SUMMARY ===== */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <h4 className={classes["ma-col-heading"]} style={{ margin: 0 }}>
            Assigned MA Summary
          </h4>

          <button
            type="button"
            onClick={() => setIsDefectPopupOpen(true)}
            style={{
              padding: "6px 12px",
              background: "#eef2ff",
              color: "#2563eb",
              border: "1px solid #dbe4ff",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <FiEye color="#2563eb" /> View Defect
          </button>
        </div>

        <DataTable
          columns={maColumns}
          data={currentRollMaRecords}
          rowKey={(rec) => rec.id}
          rowClassName={maRowClassName}
          emptyMessage="No MA numbers assigned yet."
          compact
        />

        {/* ===== WEIGHT DETAILS ===== */}

        <div
          style={{
            marginTop: "24px",
            width: "100%",
          }}
        >
          <h4
            className={classes["ma-col-heading"]}
            style={{ marginBottom: "12px" }}
          >
            Weight Details
          </h4>

          {weightLoading ? (
            <div
              style={{
                padding: "20px",
                textAlign: "center",
                color: "#64748b",
              }}
            >
              <FaSpinner className="fa-spin" />
              <span style={{ marginLeft: "8px" }}>
                Loading weight details...
              </span>
            </div>
          ) : (
            <DataTable
              // columns={weightColumns}
              columns={
                hideWeightActions
                  ? weightColumns.filter((c) => c.key !== "action")
                  : weightColumns
              }
              data={rollItemWeights}
              rowKey={(row, index) => row.rollWghtId || row.id || index}
              rowProgress={getWeightRowProgress}
              emptyMessage="No weight records available for this Jumbo."
              compact
            />
          )}
        </div>
      </div>

      {/* ================= RIGHT SIDE FORM ================= */}

      {showMaForm && (
        <div
          className={classes["ma-form-col"]}
          style={{
            flex: "1 1 380px",
            maxWidth: "460px",
            minWidth: "320px",
            borderLeft: "1px solid #e9ecef",
            paddingLeft: "32px",
          }}
        >
          {/* {mixCreate &&
            (() => {
              const row = mixCreate.row;
              const itemLen = Number(row.lengthTo) - Number(row.lengthFrom);
              const gsmNum = Number(mixCreate.gsm);
              const total =
                itemLen > 0 && gsmNum > 0 && Number(row.deckleWidth) > 0
                  ? (itemLen * Number(row.deckleWidth) * gsmNum) / 100000000
                  : 0;
              const sets = itemLen > 0 ? Math.ceil(itemLen / STD_LENGTH) : 0;
              const perSet = total > 0 && sets >= 1 ? total / sets : 0;
              // const sets = Number(mixCreate.totalSets);
              // const perSet = total > 0 && sets >= 1 ? total / sets : 0;

              return (
                <div className={classes["ma-inline-form"]}>
                  <h5
                    className={classes["form-status-indicator"]}
                    style={{ marginBottom: "16px", letterSpacing: "0.5px" }}
                  >
                    MODE: CREATE & ASSIGN MIX MA
                  </h5>

                  <div
                    className={classes["form-grid"]}
                    style={{
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: "16px",
                      marginBottom: "16px",
                      alignItems: "end",
                    }}
                  >
                    <div
                      className={classes["form-group"]}
                      style={{ gridColumn: "span 3" }}
                    >
                      <label style={labelStyle}>Product</label>
                      <input type="text" value="Mix Product" disabled />
                    </div>

                    <div
                      className={classes["form-group"]}
                      style={{ gridColumn: "span 3" }}
                    >
                      <label style={labelStyle}>GSM</label>
                      <select
                        value={mixCreate.gsm}
                        onChange={(e) =>
                          setMixCreate({ ...mixCreate, gsm: e.target.value })
                        }
                      >
                        <option value="">Select GSM</option>
                        {mixGsmChoices.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Length From</label>
                      <input
                        type="text"
                        value={row.lengthFrom ?? ""}
                        disabled
                      />
                    </div>
                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Length To</label>
                      <input type="text" value={row.lengthTo ?? ""} disabled />
                    </div>
                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Item Length</label>
                      <input
                        type="text"
                        value={itemLen > 0 ? itemLen.toFixed(2) : ""}
                        disabled
                      />
                    </div>

                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Total Weight (MT)</label>
                      <input
                        type="text"
                        value={total ? total.toFixed(3) : ""}
                        disabled
                      />
                    </div>
                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>No. of Sets</label>
                      <input type="number" value={sets || ""} disabled />
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={mixCreate.totalSets}
                        onChange={(e) =>
                          setMixCreate({
                            ...mixCreate,
                            totalSets: e.target.value,
                          })
                        }
                      />
                    </div>
                    {Number(row.calWeight) > 0 &&
                      total > Number(row.calWeight) + 0.0005 && (
                        <div
                          style={{
                            gridColumn: "span 3",
                            color: "#dc2626",
                            fontSize: "12px",
                            fontWeight: 600,
                          }}
                        >
                          Total weight exceeds the limit (
                          {Number(row.calWeight).toFixed(3)} MT). Select a lower
                          GSM.
                        </div>
                      )}
                    <div className={classes["form-group"]}>
                      <label style={labelStyle}>Weight / Set (MT)</label>
                      <input
                        type="text"
                        value={perSet ? perSet.toFixed(3) : ""}
                        disabled
                      />
                    </div>

                    <div
                      className={classes["form-group"]}
                      style={{ gridColumn: "span 3" }}
                    >
                      <label style={labelStyle}>Assigned Set</label>
                      <input
                        type="number"
                        min="0.01"
                        step="any"
                        value={mixCreate.assignedSet}
                        onChange={(e) =>
                          setMixCreate({
                            ...mixCreate,
                            assignedSet: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div
                      className={classes["form-group"]}
                      style={{ gridColumn: "span 2" }}
                    >
                      <label style={labelStyle}>Shift</label>
                      <select
                        value={mixCreate.shift}
                        onChange={(e) =>
                          setMixCreate({ ...mixCreate, shift: e.target.value })
                        }
                      >
                        <option value="A">Shift A</option>
                        <option value="B">Shift B</option>
                        <option value="C">Shift C</option>
                      </select>
                    </div>
                  </div>

                  <div
                    style={{ display: "flex", gap: "8px", marginTop: "20px" }}
                  >
                    <button
                      type="button"
                      disabled={mixSaving}
                      className={classes["btn-add-ma"]}
                      style={{ flex: 1, padding: "14px" }}
                      onClick={submitMixCreate}
                    >
                      {mixSaving ? <FaSpinner className="fa-spin" /> : null}{" "}
                      Create & Assign MA
                    </button>
                    <button
                      type="button"
                      disabled={mixSaving}
                      className={classes["btn-cancel-mini"]}
                      onClick={() => setMixCreate(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              );
            })()} */}

          <form
            onSubmit={handleMaSubmit}
            className={classes["ma-inline-form"]}
            // style={{ display: mixCreate ? "none" : undefined }}
          >
            <h5
              className={classes["form-status-indicator"]}
              style={{
                marginBottom: "16px",
                letterSpacing: "0.5px",
              }}
            >
              {selectedMaId ? "MODE: EDITING ENTRY" : "MODE: ADDING NEW ENTRY"}
            </h5>

            {/* PRIME / MIX TABS */}

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              <button
                type="button"
                className={classes["btn-add-ma"]}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: maType === "Prime" ? "#198754" : "#6c757d",
                }}
                onClick={async () => {
                  setMaType("Prime");
                  setMaNumberOptions([]);

                  setMaFormData((prev) => ({
                    ...prev,
                    maType: "Prime",
                    maNumber: "",
                    gsm: "",
                    balanceSets: "",
                    currentSet: "",
                  }));

                  if (maFormData.product) {
                    await fetchMaNumbersByProduct(
                      maFormData.product,
                      maFormData.rowGsm,
                    );
                  }
                }}
              >
                Prime
              </button>

              <button
                type="button"
                className={classes["btn-add-ma"]}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: maType === "Mix" ? "#3f709bff" : "#6c757d",
                }}
                onClick={async () => {
                  setMaType("Mix");
                  setMaNumberOptions([]);

                  setMaFormData((prev) => ({
                    ...prev,
                    maType: "Mix",
                    batchNo: "",
                    product: "",
                    maNumber: "",
                    gsm: "",
                    balanceSets: "",
                    currentSet: "",
                  }));

                  await fetchMixMaOptions();
                }}
              >
                Mix
              </button>
            </div>

            {/* SELECTED PRODUCT + GSM */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
                marginBottom: "12px",
              }}
            >
              <span style={capsuleStyle}>
                {maFormData.rowProduct || maFormData.product || "Product"}
              </span>
              <span style={capsuleStyle}>
                {maFormData.rowGsm || maFormData.gsm || "GSM"}
              </span>
            </div>

            {/* FORM FIELDS */}

            <div
              className={classes["form-grid"]}
              style={{
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "10px",
                marginBottom: "10px",
                alignItems: "end",
              }}
            >
              {/* PRIME PRODUCT */}

              {/* {maType === "Prime" && (
                <div
                  className={classes["form-group"]}
                  style={{
                    gridColumn: "span 3",
                  }}
                >
                  <label style={labelStyle}>Selected Product</label>

                  <span style={capsuleStyle}>{maFormData.product || "-"}</span>

                  <input
                    type="text"
                    value={maFormData.product || ""}
                    disabled
                    placeholder="Select a Prime weight row"
                  />
                </div>
              )} */}

              {/* MA NUMBER */}

              <div
                className={classes["form-group"]}
                style={{ gridColumn: "span 2", position: "relative" }}
              >
                <label style={labelStyle}>
                  {maType === "Prime" ? "MA Prime Number" : "MA Mix Number"}
                </label>

                {(() => {
                  const hasOptions =
                    (selectedRollWghtId != null || !!selectedMaId) &&
                    Array.isArray(maNumberOptions) &&
                    maNumberOptions.length > 0;

                  return (
                    <button
                      type="button"
                      disabled={!hasOptions}
                      title={
                        hasOptions
                          ? "Select MA Number"
                          : "Select a weight row (Assign MA) first"
                      }
                      onClick={() => onViewMaDetails && onViewMaDetails()}
                      style={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 10px",
                        background: hasOptions ? "#fff" : "#f1f5f9",
                        border: "1px solid #cbd5e1",
                        borderRadius: "6px",
                        cursor: hasOptions ? "pointer" : "not-allowed",
                        fontSize: "13px",
                        textAlign: "left",
                        opacity: hasOptions ? 1 : 0.7,
                      }}
                    >
                      <span>{maFormData.maNumber || "Select MA Number"}</span>
                      <FaEllipsisV
                        color={hasOptions ? "blue" : "#999"}
                        size={12}
                      />
                    </button>
                  );
                })()}

                {/* Keeps the "required" validation of the old dropdown */}
                <input
                  tabIndex={-1}
                  required
                  value={maFormData.maNumber || ""}
                  onChange={() => {}}
                  style={{
                    position: "absolute",
                    opacity: 0,
                    height: 0,
                    width: 0,
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* <div
                className={classes["form-group"]}
                style={{
                  gridColumn: "span 3",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <label style={labelStyle}>
                    {maType === "Prime" ? "MA Prime Number" : "MA Mix Number"}
                  </label>

                  <button
                    type="button"
                    className={classes["dot-menu-btn"]}
                    title="View MA Details"
                    disabled={!maNumberOptions || maNumberOptions.length === 0}
                    onClick={() => onViewMaDetails && onViewMaDetails()}
                    style={{
                      cursor:
                        maNumberOptions && maNumberOptions.length > 0
                          ? "pointer"
                          : "not-allowed",
                    }}
                  >
                    <FiInfo
                      color={
                        maNumberOptions && maNumberOptions.length > 0
                          ? "blue"
                          : "#999"
                      }
                    />
                  </button>
                </div>
                <label style={labelStyle}>
                  {maType === "Prime" ? "MA Prime Number" : "MA Mix Number"}
                </label>

                <select
                  name="maNumber"
                  value={maFormData.maNumber || ""}
                  onChange={(e) =>
                    setMaFormData((prev) => ({
                      ...prev,
                      maNumber: e.target.value,
                    }))
                  }
                  required
                >
                  <option value="">Select MA Number</option>

                  {maNumberOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div> */}

              {/* BALANCE SETS */}

              <div className={classes["form-group"]}>
                <label style={labelStyle}>Balance Sets</label>

                <input
                  type="text"
                  name="balanceSets"
                  value={maFormData.balanceSets}
                  disabled
                />
              </div>

              {/* GSM */}

              {/* <div className={classes["form-group"]}>
                <label style={labelStyle}>GSM</label>

                <input type="text" name="gsm" value={maFormData.gsm} disabled />
                <span style={capsuleStyle}>
                  {maFormData.rowGsm || maFormData.gsm || "-"}
                </span>
              </div> */}

              {/* ASSIGNED SET */}

              <div className={classes["form-group"]}>
                <label style={labelStyle}>Assigned Set</label>

                <input
                  type="number"
                  name="currentSet"
                  min="0.01"
                  step="any"
                  value={maFormData.currentSet}
                  onChange={(e) =>
                    setMaFormData((prev) => ({
                      ...prev,
                      currentSet: e.target.value,
                    }))
                  }
                  required
                  onInvalid={(e) =>
                    e.target.setCustomValidity(
                      "Assigned Set must be greater than 0.",
                    )
                  }
                  onInput={(e) => e.target.setCustomValidity("")}
                />
              </div>

              {/* SPEED */}

              {/* <div className={classes["form-group"]}>
                <label style={labelStyle}>Speed</label>

                <input
                  type="text"
                  name="speed"
                  value={maFormData.speed}
                  onChange={(e) =>
                    setMaFormData((prev) => ({
                      ...prev,
                      speed: e.target.value,
                    }))
                  }
                  placeholder="Enter speed"
                />
              </div>

              

              <div className={classes["form-group"]}>
                <label style={labelStyle}>
                  Theoretical Draw
                </label>

                <input
                  type="text"
                  name="theoreticalDraw"
                  value={maFormData.theoreticalDraw}
                  onChange={(e) =>
                    setMaFormData((prev) => ({
                      ...prev,
                      theoreticalDraw: e.target.value,
                    }))
                  }
                  placeholder="Enter draw"
                />
              </div> */}

              {/* SHIFT */}

              <div
                className={classes["form-group"]}
                style={{
                  gridColumn: "span 2",
                }}
              >
                <label style={labelStyle}>Shift</label>

                <select
                  name="shift"
                  value={maFormData.shift}
                  onChange={(e) =>
                    setMaFormData((prev) => ({
                      ...prev,
                      shift: e.target.value,
                    }))
                  }
                >
                  <option value="A">Shift A</option>
                  <option value="B">Shift B</option>
                  <option value="C">Shift C</option>
                </select>
              </div>
            </div>

            {/* ACTION BUTTONS */}

            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "12px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="submit"
                disabled={loading}
                className={classes["btn-add-ma"]}
                style={{
                  flex: 1,
                  padding: "14px",
                }}
              >
                {loading ? <FaSpinner className="fa-spin" /> : null}{" "}
                {selectedMaId ? "Save MA Updates" : "Add MA Entry"}
              </button>

              {selectedMaId && (
                <button
                  type="button"
                  className={classes["btn-cancel-mini"]}
                  onClick={() => {
                    setSelectedMaId(null);
                    setMaType("Prime");
                    setMaFormData(initialMaForm);
                    setMaNumberOptions([]);
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* =====================================================
          WEIGHT DETAILS ACTION MENU PORTAL
          Outside the DataTable DOM hierarchy.
      ===================================================== */}

      {renderWeightActionMenu()}

      {/* {mixModal &&
        (() => {
          const row = mixModal.row;
          const itemLen = Number(row.lengthTo) - Number(row.lengthFrom);
          const gsmNum = Number(mixModal.gsm);
          const total =
            itemLen > 0 && gsmNum > 0 && Number(row.deckleWidth) > 0
              ? (itemLen * Number(row.deckleWidth) * gsmNum) / 100000000
              : 0;
          const sets = Number(mixModal.totalSets);
          const perSet = total > 0 && sets >= 1 ? total / sets : 0;
          const field = { width: "100%", padding: 8, boxSizing: "border-box" };
          const lbl = {
            fontSize: 12,
            fontWeight: 600,
            margin: "10px 0 4px",
            display: "block",
          };

          return createPortal(
            <div
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 100000,
              }}
            >
              <div
                style={{
                  background: "#fff",
                  borderRadius: 8,
                  padding: 20,
                  width: 380,
                }}
              >
                <h4 style={{ margin: "0 0 8px" }}>Create & Assign Mix MA</h4>

                <label style={lbl}>Product</label>
                <input style={field} value="Mix Product" disabled />

                <label style={lbl}>GSM *</label>
                <select
                  style={field}
                  value={mixModal.gsm}
                  onChange={(e) =>
                    setMixModal({ ...mixModal, gsm: e.target.value })
                  }
                >
                  <option value="">Select GSM</option>
                  {mixGsmChoices.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>

                <label style={lbl}>Length (From - To)</label>
                <input
                  style={field}
                  disabled
                  value={`${row.lengthFrom} - ${row.lengthTo}  (${itemLen.toFixed(2)})`}
                />

                <label style={lbl}>Total Weight (MT)</label>
                <input
                  style={field}
                  disabled
                  value={total ? total.toFixed(3) : "-"}
                />

                <label style={lbl}>No. of Sets *</label>
                <input
                  style={field}
                  type="number"
                  min="1"
                  step="1"
                  value={mixModal.totalSets}
                  onChange={(e) =>
                    setMixModal({ ...mixModal, totalSets: e.target.value })
                  }
                />

                <label style={lbl}>Weight per Set (MT)</label>
                <input
                  style={field}
                  disabled
                  value={perSet ? perSet.toFixed(3) : "-"}
                />

                <label style={lbl}>Shift</label>
                <select
                  style={field}
                  value={mixModal.shift}
                  onChange={(e) =>
                    setMixModal({ ...mixModal, shift: e.target.value })
                  }
                >
                  <option value="A">Shift A</option>
                  <option value="B">Shift B</option>
                  <option value="C">Shift C</option>
                </select>

                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    marginTop: 16,
                    justifyContent: "flex-end",
                  }}
                >
                  <button
                    type="button"
                    disabled={mixSaving}
                    onClick={() => setMixModal(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={mixSaving}
                    onClick={submitMixModal}
                  >
                    {mixSaving ? "Saving..." : "Create & Assign"}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          );
        })()} */}
    </div>
  );
};

export default AssignMAMode;
