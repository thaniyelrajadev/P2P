
import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import useFetch from "use-http";
import {
  FaSearch,
  FaFilter,
  FaRegCommentDots,
  FaCommentDots,
  FaTimes,
} from "react-icons/fa";

import classes from "./BookChildReel.module.css";
import styles from "./ReelActivity.module.css";
import DataTable from "./DataTable";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";

const ACTIVITY_ID_REEL_QC = 273;
const ACTIVITY_ID_MANAGE_HOLD_REELS = 290;

const REMARKS_MAX_LENGTH = 250;

const getStatusClass = (status) => {
  const name = String(status || "").toLowerCase();

  if (name.includes("prime")) return styles.statusPrime;
  if (name.includes("ncp")) return styles.statusNcp;
  if (name.includes("hold")) return styles.statusHold;
  if (name.includes("grade")) return styles.statusGradeTransfer;
  if (name.includes("stock")) return styles.statusStockLot;

  return styles.statusDefault;
};

const getResponseList = (res) => {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.data)) return res.data;
  if (Array.isArray(res?.retValues)) return res.retValues;
  return [];
};

const getOptionValue = (option) =>
  option.value ?? option.statusId ?? option.id;

const getOptionLabel = (option) =>
  option.label ?? option.statusName ?? option.name ?? option;

const ReelQc = () => {
  const dispatch = useDispatch();

  const { post } = useFetch(api, {
    cachePolicy: "no-cache",
  });

  const activityId = Number(
    useSelector((state) => state.sideBar?.activityId)
  );

  const isReelQc = activityId === ACTIVITY_ID_REEL_QC;
  const isManageHoldReels =
    activityId === ACTIVITY_ID_MANAGE_HOLD_REELS;

  const childStatusId = isReelQc ? 106 : 106;
  const qcStatusId = isReelQc ? 105 : 109;

  const [childReels, setChildReels] = useState([]);
  const [qcStatusOptions, setQcStatusOptions] = useState([]);

  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [statusDrafts, setStatusDrafts] = useState({});
  const [remarksDrafts, setRemarksDrafts] = useState({});

  

  // Remarks modal
  const [remarksModalRow, setRemarksModalRow] = useState(null);
  const [remarksDraft, setRemarksDraft] = useState("");

  // Filter popup
  const [showFilterPopup, setShowFilterPopup] = useState(false);
  const [filterRollNo, setFilterRollNo] = useState("");
  const [filterReelNo, setFilterReelNo] = useState("");
  const [filterProduct, setFilterProduct] = useState("");
  const [filterGsm, setFilterGsm] = useState("");

  
  const [qcStatusDraft, setQcStatusDraft] = useState("");

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  // ---------------------------------------
  // LOAD QC STATUS OPTIONS
  // ---------------------------------------
  const fetchQcStatusOptions = async () => {
    try {
      const res = await post("/statusMaster/loadOptionsActive", {
        statusType: "RollChildReel",
        statusSubTypeList: ["qcOpt"],
      });

      setQcStatusOptions(getResponseList(res));
    } catch (error) {
      console.error("Failed to load QC status options", error);
      showAlert("Failed to load QC status options.", "danger");
    }
  };

  // ---------------------------------------
  // LOAD CHILD REELS
  // Activity 273 -> status 106
  // Activity 290 -> status 109
  // ---------------------------------------
  const fetchQcChildReels = async (search = "") => {
    try {
      const res = await post("/jumbo/child-reels", {
        childStatusIdList: [childStatusId],
        qcStatusIdList: [qcStatusId],
      });

      const data = getResponseList(res);

      setChildReels(data);

      const statusValues = {};
      const remarksValues = {};

      data.forEach((item) => {
        statusValues[item.rollChildId] = item.qcStatusId ?? "";

        // Activity 273: editable QC remarks
        // Activity 290: show existing QC remarks as read-only
        remarksValues[item.rollChildId] = isReelQc
          ? item.qcRemarks ?? ""
          : item.qcRemarks ?? "";
      });

      setStatusDrafts(statusValues);
      setRemarksDrafts(remarksValues);
    } catch (error) {
      console.error("Failed to load child reels", error);
      showAlert("Failed to load child reels.", "danger");
    }
  };

  useEffect(() => {
    if (!isReelQc && !isManageHoldReels) return;

    fetchQcChildReels("");
    fetchQcStatusOptions();
  }, [activityId]);

  // ---------------------------------------
  // STATUS HANDLERS
  // ---------------------------------------
 
  const handleStatusCellClick = (row) => {
    handleOpenRemarksModal(row);
  };


  // ---------------------------------------
  // REMARKS HANDLERS
  const handleOpenRemarksModal = (row) => {
  setRemarksModalRow(row);

  if (isReelQc) {
    // Load existing status and QC remarks
    setQcStatusDraft(
      row.qcStatusId != null ? String(row.qcStatusId) : ""
    );

    setRemarksDraft(row.qcRemarks || "");
  } else {
    // Activity 290: new hold remarks
    setQcStatusDraft("");
    setRemarksDraft("");
  }
};

const handleCloseRemarksModal = () => {
  setRemarksModalRow(null);
  setRemarksDraft("");
  setQcStatusDraft("");
};
const handleSaveRemarks = async () => {
  if (!remarksModalRow) return;

  const trimmed = remarksDraft.trim();

  const rowId = remarksModalRow.rollChildId;

  try {
    let res;

    if (isReelQc) {
      if (!qcStatusDraft) {
        showAlert("Please select QC status.", "danger");
        return;
      }

      const request = {
        rollChildId: rowId,
        qcStatusId: Number(qcStatusDraft),
        qcRemarks: trimmed,
      };

      // Single API for QC status + QC remarks
      res = await post(
        "/rollChildReel/save-qc-details",
        request
      );
    } else {
      // Activity 290 - Existing hold remarks API
      if (!trimmed) {
        showAlert("Please enter hold remarks.", "danger");
        return;
      }

      res = await post(
        "/rollChildReel/save-qc-remarks",
        {
          rollChildId: rowId,
          activityId: activityId,
          holdQcRemarks: trimmed,
        }
      );
    }

    if (
      res === true ||
      res === "true" ||
      res?.status === "success"
    ) {
      showAlert(
        isReelQc
          ? "QC status and remarks saved successfully."
          : "Hold remarks saved successfully."
      );

      handleCloseRemarksModal();

      await fetchQcChildReels(appliedSearch);
    } else {
      showAlert(
        isReelQc
          ? "Failed to save QC details."
          : "Failed to save hold remarks.",
        "danger"
      );
    }
  } catch (error) {
    console.error("Failed to save QC details", error);

    showAlert(
      isReelQc
        ? "Failed to save QC details."
        : "Failed to save hold remarks.",
      "danger"
    );
  }
}; 

  const handleRemarksKeyDown = (e) => {
    if (e.key === "Escape") {
      handleCloseRemarksModal();
    } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();

      if (isReelQc || remarksDraft.trim()) {
        handleSaveRemarks();
      }
    }
  };

  // ---------------------------------------
  // SEARCH
  // ---------------------------------------
  const handleSearchSubmit = async (e) => {
    e.preventDefault();

    const search = searchInput.trim();

    setAppliedSearch(search);
    await fetchQcChildReels(search);
  };

  // ---------------------------------------
  // FILTERS
  // ---------------------------------------
  const handleApplyFilters = (e) => {
    e.preventDefault();
    setShowFilterPopup(false);
  };

  const handleClearFilters = () => {
    setFilterRollNo("");
    setFilterReelNo("");
    setFilterProduct("");
    setFilterGsm("");
    setShowFilterPopup(false);
  };

  const scopedRows = useMemo(() => {
    let rows = childReels;

    if (filterRollNo.trim()) {
      const term = filterRollNo.trim().toUpperCase();

      rows = rows.filter((row) =>
        String(row.jumboNumber || row.jumboId || "")
          .toUpperCase()
          .includes(term)
      );
    }

    if (filterReelNo.trim()) {
      const term = filterReelNo.trim().toUpperCase();

      rows = rows.filter((row) =>
        String(row.childRefNo || row.childReel || "")
          .toUpperCase()
          .includes(term)
      );
    }

    if (filterProduct.trim()) {
      const term = filterProduct.trim().toUpperCase();

      rows = rows.filter((row) =>
        String(row.product || "").toUpperCase().includes(term)
      );
    }

    if (filterGsm.trim()) {
      const term = filterGsm.trim();

      rows = rows.filter((row) =>
        String(row.gsm || "").includes(term)
      );
    }

    return rows;
  }, [
    childReels,
    filterRollNo,
    filterReelNo,
    filterProduct,
    filterGsm,
  ]);

  // ---------------------------------------
  // TABLE COLUMNS
  // ---------------------------------------
  const childReelColumns = [
    {
      key: "childReel",
      label: "Child Reel Ref",
      render: (row) => (
        <span className={classes["ma-tag"]}>
          {row.childRefNo || row.childReel}
        </span>
      ),
    },
    {
      key: "product",
      label: "Product",
    },
    {
      key: "gsm",
      label: "GSM",
      render: (row) => row.gsm ?? "-",
    },
    {
      key: "size",
      label: "Size A×B",
      render: (row) =>
        `${row.sizeA ?? 0} × ${row.sizeB ?? 0} mm`,
    },
    {
      key: "customer",
      label: "Customer",
      render: (row) => row.consigneeName || "-",
    },
    {
      key: "reelWeight",
      label: "Cal Wgt",
      render: (row) => (
        <strong>
          {row.reelWeight ?? row.calWeightMt ?? 0} MT
        </strong>
      ),
    },
    {
      key: "orderNumber",
      label: "Order No",
    },
    {
      key: "status",
      label: "Status",
      render: (row) => {
        const currentStatusId = row.qcStatusId;
    
        const matchedOption = qcStatusOptions.find(
          (opt) =>
            String(getOptionValue(opt)) ===
            String(currentStatusId)
        );
    
        const currentStatusName = matchedOption
          ? getOptionLabel(matchedOption)
          : row.qcStatusMaster?.statusName || "";
    
        if (!currentStatusName) {
          return (
            <span
              onClick={() => handleStatusCellClick(row)}
              className={styles.statusAdd}
              title="Click to update QC status and remarks"
            >
              + Add
            </span>
          );
        }
    
        return (
          <span
            onClick={() => handleStatusCellClick(row)}
            title="Click to update QC status and remarks"
            className={`${styles.statusBadge} ${getStatusClass(
              currentStatusName
            )}`}
          >
            {currentStatusName}
          </span>
        );
      },
    },
    {
      key: "qcRemarks",
      label: isManageHoldReels ? "Hold Remarks" : "QC Remarks",
      render: (row) => {
        const qcRemarks = row.qcRemarks || "";
        const holdRemarks = row.holdQcRemarks || "";

        // Activity 273: editable QC remarks
        // Activity 290: QC remarks are read-only; new hold remarks are separate
        const hasRemarks = isReelQc
          ? Boolean(qcRemarks.trim())
          : Boolean(
              qcRemarks.trim() || holdRemarks.trim()
            );

        const title = isReelQc
          ? qcRemarks || "Click to add QC remarks"
          : [
              qcRemarks && `Previous QC: ${qcRemarks}`,
              holdRemarks && `Previous Hold: ${holdRemarks}`,
            ]
              .filter(Boolean)
              .join("\n") || "Click to add hold remarks";

        return (
          <button
            type="button"
            onClick={() => handleOpenRemarksModal(row)}
            title={title}
            aria-label={
              isReelQc
                ? "View or edit QC remarks"
                : "View QC remarks and add hold remarks"
            }
            className={
              isReelQc
                ? `${styles.qcRemarksBtn} ${
                    hasRemarks ? styles.qcRemarksBtnActive : ""
                  }`
                : `${classes["remarks-icon-btn"]} ${
                    hasRemarks ? classes["has-remarks"] : ""
                  }`
            }
          >
            {hasRemarks ? (
              <FaCommentDots size={15} color="blue" />
            ) : (
              <FaRegCommentDots size={15} color="blue" />
            )}
          </button>
        );
      },
    },
  ];

  // ---------------------------------------
  // VALIDATE ACTIVITY
  // ---------------------------------------
  if (!isReelQc && !isManageHoldReels) {
    return (
      <div className={styles.unsupportedBox}>
        Unsupported activity ID: <strong>{String(activityId)}</strong>.
        Expected 273 (Reel QC) or 290 (Manage Hold Reels).
      </div>
    );
  }

  return (
    <div
      className={`${classes["jumbo-dashboard"]} ${styles.dashboardColumn}`}
    >
      {/* HEADER AND SEARCH */}
      <div
        className={`${classes["master-panel"]} ${styles.masterPanelFull}`}
      >
        <div className={classes["panel-header"]}>
          <div>
            <h2>
              {isReelQc ? "Reel QC" : "Manage Hold Reels"}
            </h2>
          </div>

          <div className={styles.headerActions}>
            <div className={styles.searchRow}>
              <form
                onSubmit={handleSearchSubmit}
                className={classes["search-container-box"]}
              >
                <input
                  type="text"
                  placeholder="Search Jumbo Roll No. or Scan Child Reel..."
                  value={searchInput}
                  onChange={(e) =>
                    setSearchInput(e.target.value)
                  }
                  className={classes["search-input-field"]}
                />

                <button
                  type="submit"
                  className={classes["search-btn-trigger"]}
                >
                  <FaSearch className={styles.searchIcon} />
                  Search
                </button>
              </form>

              <button
                type="button"
                onClick={() =>
                  setShowFilterPopup((prev) => !prev)
                }
                title="Filter"
                className={`${styles.filterToggleBtn} ${
                  showFilterPopup
                    ? styles.filterToggleBtnActive
                    : ""
                }`}
              >
                <FaFilter color="blue" />
              </button>

              {showFilterPopup && (
                <div className={styles.filterPopup}>
                  <form
                    onSubmit={handleApplyFilters}
                    className={styles.filterForm}
                  >
                    <div>
                      <label className={styles.filterLabel}>
                        Roll No
                      </label>
                      <input
                        type="text"
                        value={filterRollNo}
                        onChange={(e) =>
                          setFilterRollNo(e.target.value)
                        }
                        className={styles.filterInput}
                      />
                    </div>

                    <div>
                      <label className={styles.filterLabel}>
                        Reel No
                      </label>
                      <input
                        type="text"
                        value={filterReelNo}
                        onChange={(e) =>
                          setFilterReelNo(e.target.value)
                        }
                        className={styles.filterInput}
                      />
                    </div>

                    <div>
                      <label className={styles.filterLabel}>
                        Product
                      </label>
                      <input
                        type="text"
                        value={filterProduct}
                        onChange={(e) =>
                          setFilterProduct(e.target.value)
                        }
                        className={styles.filterInput}
                      />
                    </div>

                    <div>
                      <label className={styles.filterLabel}>
                        GSM
                      </label>
                      <input
                        type="text"
                        value={filterGsm}
                        onChange={(e) =>
                          setFilterGsm(e.target.value)
                        }
                        className={styles.filterInput}
                      />
                    </div>

                    <div className={styles.filterActions}>
                      <button
                        type="button"
                        onClick={handleClearFilters}
                        className={styles.filterBtnClear}
                      >
                        Clear
                      </button>

                      <button
                        type="submit"
                        className={styles.filterBtnApply}
                      >
                        Apply
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CHILD REEL TABLE */}
      {scopedRows.length > 0 && (
        <div className={classes.previewContainer}>
          <div
            className={`${classes.tableCard} ${styles.tableCardFull}`}
          >
            <DataTable
              columns={childReelColumns}
              data={scopedRows}
              rowKey={(row) => row.rollChildId}
            />
          </div>
        </div>
      )}

      {/* ACTIVITY 273 - EDITABLE QC REMARKS */}
      {isReelQc && remarksModalRow && (
        <div
          className={styles.qcOverlay}
          onClick={handleCloseRemarksModal}
        >
          <div
            className={styles.qcModal}
            role="dialog"
            aria-modal="true"
            aria-label="QC Remarks"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.qcHeader}>
              <div className={styles.qcHeaderTitleWrap}>
                <span className={styles.qcHeaderIcon}>
                  <FaCommentDots size={16} />
                </span>

                <div>
                  <h3 className={styles.qcTitle}>
                  QC Status & Remarks
                  </h3>
                  <p className={styles.qcSubtitle}>
                    {remarksModalRow.product} &middot;{" "}
                    {remarksModalRow.gsm} GSM
                  </p>
                </div>
              </div>

              <button
                type="button"
                className={styles.qcClose}
                onClick={handleCloseRemarksModal}
                aria-label="Close"
              >
                <FaTimes size={14} />
              </button>
            </div>

            <div className={styles.qcBody}>

              {/* QC Status Dropdown */}
<div className={styles.qcFieldRow}>
  <label className={styles.qcFieldLabel}>
    QC Status
  </label>

  <select
    className={styles.statusSelect}
    value={qcStatusDraft}
    onChange={(e) => setQcStatusDraft(e.target.value)}
  >
    <option value="" disabled>
      Select QC status
    </option>

    {qcStatusOptions.map((opt, idx) => (
      <option
        key={idx}
        value={getOptionValue(opt)}
      >
        {getOptionLabel(opt)}
      </option>
    ))}
  </select>
</div>

              <div className={styles.qcFieldRow}>
                <span className={styles.qcFieldLabel}>
                  Child Reel
                </span>

                <span className={styles.qcReelPill}>
                  {remarksModalRow.childRefNo ||
                    remarksModalRow.childReel}
                </span>
              </div>

              <textarea
                autoFocus
                className={styles.qcTextarea}
                value={remarksDraft}
                onChange={(e) =>
                  setRemarksDraft(
                    e.target.value.slice(
                      0,
                      REMARKS_MAX_LENGTH
                    )
                  )
                }
                onKeyDown={handleRemarksKeyDown}
                placeholder="Enter QC remarks"
                rows={5}
              />

              <div className={styles.qcTextareaMeta}>
                <span>Ctrl + Enter to save</span>
                <span>
                  {remarksDraft.length}/{REMARKS_MAX_LENGTH}
                </span>
              </div>
            </div>

            <div className={styles.qcFooter}>
              <div>
                {remarksDrafts[
                  remarksModalRow.rollChildId
                ] && (
                  <button
                    type="button"
                    className={styles.qcBtnClear}
                    onClick={() => setRemarksDraft("")}
                  >
                    Clear remarks
                  </button>
                )}
              </div>

              <div className={styles.qcFooterActions}>
                <button
                  type="button"
                  className={styles.qcBtnCancel}
                  onClick={handleCloseRemarksModal}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className={styles.qcBtnSave}
                  onClick={handleSaveRemarks}
                >
                  Save QC
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVITY 290 - READ-ONLY QC REMARKS + NEW HOLD REMARKS */}
      {isManageHoldReels && remarksModalRow && (
        <div
          className={classes["remarks-modal-overlay"]}
          onClick={handleCloseRemarksModal}
        >
          <div
            className={classes["remarks-modal"]}
            role="dialog"
            aria-modal="true"
            aria-label="Hold Remarks"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={classes["remarks-modal-header"]}>
              <div className={classes["remarks-modal-title-wrap"]}>
                <span className={classes["remarks-modal-icon"]}>
                  <FaCommentDots size={16} />
                </span>

                <div>
                  <h3 className={classes["remarks-modal-title"]}>
                    Manage Hold Remarks
                  </h3>

                  <p
                    className={classes["remarks-modal-subtitle"]}
                  >
                    {remarksModalRow.product} &middot;{" "}
                    {remarksModalRow.gsm} GSM
                  </p>
                </div>
              </div>

              <button
                type="button"
                className={classes["remarks-modal-close"]}
                onClick={handleCloseRemarksModal}
                aria-label="Close"
              >
                <FaTimes size={14} />
              </button>
            </div>

            <div className={classes["remarks-modal-body"]}>
              <div className={classes["remarks-field-row"]}>
                <span className={classes["remarks-field-label"]}>
                  Child Reel
                </span>

                <span className={classes["remarks-reel-pill"]}>
                  {remarksModalRow.childRefNo ||
                    remarksModalRow.childReel}
                </span>
              </div>

              {/* Existing QC remarks - READ ONLY */}
              <div>
                <span className={classes["remarks-field-label"]}>
                  Previous QC Remarks
                </span>

                <div className={classes["remarks-previous-box"]}>
                  {remarksModalRow.qcRemarks?.trim() ? (
                    <div className={classes["remarks-previous-item"]}>
                      {remarksModalRow.qcRemarks}
                    </div>
                  ) : (
                    <span
                      className={classes["remarks-previous-empty"]}
                    >
                      No previous QC remarks
                    </span>
                  )}
                </div>
              </div>

              {/* Previously saved hold remarks - READ ONLY */}
              <div>
                <span className={classes["remarks-field-label"]}>
                  Previous Hold Remarks
                </span>

                <div className={classes["remarks-previous-box"]}>
                  {remarksModalRow.holdQcRemarks?.trim() ? (
                    <div className={classes["remarks-previous-item"]}>
                      {remarksModalRow.holdQcRemarks}
                    </div>
                  ) : (
                    <span
                      className={classes["remarks-previous-empty"]}
                    >
                      No previous hold remarks
                    </span>
                  )}
                </div>
              </div>

              {/* New hold remarks - EDITABLE */}
              <div>
                <span className={classes["remarks-field-label"]}>
                  New Hold Remarks
                </span>

                <textarea
                  autoFocus
                  className={classes["remarks-textarea"]}
                  value={remarksDraft}
                  onChange={(e) =>
                    setRemarksDraft(
                      e.target.value.slice(
                        0,
                        REMARKS_MAX_LENGTH
                      )
                    )
                  }
                  onKeyDown={handleRemarksKeyDown}
                  placeholder="Enter new hold remarks"
                  rows={4}
                />

                <div
                  className={classes["remarks-textarea-meta"]}
                >
                  <span>Ctrl + Enter to save</span>
                  <span>
                    {remarksDraft.length}/{REMARKS_MAX_LENGTH}
                  </span>
                </div>
              </div>
            </div>

            <div className={classes["remarks-modal-footer"]}>
              <button
                type="button"
                className={classes["remarks-btn-cancel"]}
                onClick={handleCloseRemarksModal}
              >
                Cancel
              </button>

              <button
                type="button"
                className={classes["remarks-btn-save"]}
                onClick={handleSaveRemarks}
                disabled={!remarksDraft.trim()}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReelQc;
