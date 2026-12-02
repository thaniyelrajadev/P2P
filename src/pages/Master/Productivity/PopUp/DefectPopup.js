import React, { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import useFetch from "use-http";
import DataTable from "../DataTable";
import classes from "../ReassignRejectedJumbo.module.css";
import api from "../../../../Api";

// SVG Icons
const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const FiLoader = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={classes["spin-icon"]}>
    <line x1="12" y1="2" x2="12" y2="6"></line>
    <line x1="12" y1="18" x2="12" y2="22"></line>
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
    <line x1="2" y1="12" x2="6" y2="12"></line>
    <line x1="18" y1="12" x2="22" y2="12"></line>
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
  </svg>
);

const FiEdit = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"></path>
  </svg>
);

const FiTrash = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const FiPlus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const DefectPopup = ({ isOpen, onClose, currentJumbo, readOnly = false }) => {
  const { get, post, response } = useFetch(api, { cachePolicy: "no-cache" });

  const [defectLoading, setDefectLoading] = useState(false);
  const [defectList, setDefectList] = useState([]);

  const {
    register: registerDefect,
    handleSubmit: handleSubmitDefect,
    reset: resetDefectForm,
    setValue: setDefectValue,
    watch: watchDefect,
    formState: { errors: defectErrors, isSubmitting: isDefectSubmitting },
  } = useForm({
    defaultValues: {
      defectLengthId: null,
      jumboId: null,
      startLength: "",
      endLength: "",
     remarks: "",
    },
  });

  const editingDefectId = watchDefect("defectLengthId");

  const fetchDefectsForJumbo = useCallback(async (jumboId) => {
    if (!jumboId) return;
    setDefectLoading(true);
    try {
      const res = await get(`/rolldefects/by-jumbo/${jumboId}?_t=${new Date().getTime()}`);
      if (Array.isArray(res)) setDefectList([...res]);
      else setDefectList([]);
    } catch (err) {
      console.error("Failed to load defects:", err);
      setDefectList([]);
    } finally {
      setDefectLoading(false);
    }
  }, [get]);

  useEffect(() => {
    if (isOpen && currentJumbo?.jumboId) {
      if (!readOnly) {
        resetDefectForm({
          defectLengthId: null,
          jumboId: currentJumbo.jumboId,
          startLength: "",
          endLength: "",
          remarks: "",
        });
      }
      fetchDefectsForJumbo(currentJumbo.jumboId);
    }
  }, [isOpen, currentJumbo, readOnly, resetDefectForm, fetchDefectsForJumbo]);

  const onSaveDefect = async (formData) => {
    if (readOnly) return;
    try {
      const payload = {
        defectLengthId: formData.defectLengthId || null,
        jumboId: currentJumbo.jumboId,
        startLength: Number(formData.startLength),
        endLength: Number(formData.endLength),
        remarks: formData.remarks || "",
      };
      const res = await post("/rolldefects/save", payload);
      if (response.ok || res !== undefined) {
        resetDefectForm({
          defectLengthId: null,
          jumboId: currentJumbo.jumboId,
          startLength: "",
          endLength: "",
          remarks: "",
        });
        await fetchDefectsForJumbo(currentJumbo.jumboId);
      }
    } catch (err) {
      console.error("Failed to save defect length:", err);
    }
  };

  const handleEditDefect = (entry) => {
    if (readOnly) return;
    setDefectValue("defectLengthId", entry.defectLengthId);
    setDefectValue("jumboId", entry.jumboId);
    setDefectValue("startLength", entry.startLength ?? "");
    setDefectValue("endLength", entry.endLength ?? "");
    setDefectValue("remarks", entry.remarks || "");
  };

  const handleDeleteDefect = async (defectLengthId) => {
    if (readOnly) return;
    try {
      const res = await post(`/rolldefects/delete/${defectLengthId}`, {});
      if (response.ok || res !== undefined) {
        if (editingDefectId === defectLengthId) {
          resetDefectForm({
            defectLengthId: null,
            jumboId: currentJumbo.jumboId,
            startLength: "",
            endLength: "",
            remarks: "",
          });
        }
        await fetchDefectsForJumbo(currentJumbo.jumboId);
      }
    } catch (err) {
      console.error("Failed to delete defect length:", err);
    }
  };

  let defectColumns = [
    { key: "startLength", label: "Start Length", render: (entry) => entry.startLength ?? "-" },
    { key: "endLength", label: "End Length", render: (entry) => entry.endLength ?? "-" },
    { key: "remarks", label: "Remarks", render: (entry) => entry.remarks || "-" },
  ];

  if (!readOnly) {
    defectColumns.push({
      key: "action",
      label: "Action",
      align: "center",
      render: (entry) => (
        <div style={{ display: "inline-flex", gap: "6px" }}>
          <button type="button" className={classes["icon-btn"]} title="Edit" onClick={() => handleEditDefect(entry)}>
            <FiEdit />
          </button>
          <button type="button" className={`${classes["icon-btn"]} ${classes["danger"]}`} title="Delete" onClick={() => handleDeleteDefect(entry.defectLengthId)}>
            <FiTrash />
          </button>
        </div>
      ),
    });
  }

  if (!isOpen) return null;

  return (
    <div className={classes["popup-overlay"]} onClick={onClose}>
      <div
        className={classes["popup-box"]}
        style={{ width: "96%", maxWidth: "1250px", minWidth: "0" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={classes["popup-header"]}>
          <strong>Defect Lengths  {currentJumbo?.jumboNumber || currentJumbo?.rollNo}</strong>
          <button type="button" onClick={onClose} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", display: "flex" }}>
            <FiX />
          </button>
        </div>
        <div className={classes["popup-body"]}>
          {defectLoading ? (
            <div className={classes["popup-loading"]}>
              <FiLoader /> Fetching defect details...
            </div>
          ) : (
            <>
              {!readOnly && (
                <form
                  onSubmit={handleSubmitDefect(onSaveDefect)}
                  className={classes["mix-add-form"]}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: "14px",
                    alignItems: "end",
                    paddingBottom: "18px",
                    marginBottom: "16px",
                  }}
                >
                  <input type="hidden" {...registerDefect("defectLengthId")} />
                  <input type="hidden" {...registerDefect("jumboId")} />
                  <div className={classes["mix-field"]}>
                    <label>Mix Start Length *</label>
                    <input type="number" step="0.01" placeholder="Start Length" {...registerDefect("startLength", { required: "Required" })} />
                    {defectErrors.startLength && <span style={{ color: "red", fontSize: "11px" }}>{defectErrors.startLength.message}</span>}
                  </div>
                  <div className={classes["mix-field"]}>
                    <label>Mix End Length *</label>
                    <input type="number" step="0.01" placeholder="End Length" {...registerDefect("endLength", { required: "Required" })} />
                    {defectErrors.endLength && <span style={{ color: "red", fontSize: "11px" }}>{defectErrors.endLength.message}</span>}
                  </div>
                  <div className={classes["mix-field"]}>
                    <label>Remarks</label>
                    <input type="text" placeholder="Enter Remarks" {...registerDefect("remarks")} />
                  </div>
                  <button type="submit" disabled={isDefectSubmitting} className={classes["btn-mix-add"]}>
                    <FiPlus /> {editingDefectId ? "Update" : "Add"}
                  </button>
                </form>
              )}
              <DataTable
                columns={defectColumns}
                data={defectList}
                rowKey={(entry) => entry.defectLengthId}
                emptyMessage="No defect lengths logged yet."
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DefectPopup;