import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import useFetch from "use-http";
import { FaEdit, FaTrash, FaTimes, FaPlus, FaSpinner } from "react-icons/fa";
import api from "../../../Api";

const DARK_BG = "#1b2534";

const DefectLengthsModal = ({
  isOpen,
  onClose,
  jumboId,
  rollNo,
  activityId,
}) => {
  const hideAddSection = [296, 229].includes(Number(activityId));
  const { get, post, put, del, loading } = useFetch(api);

  const [defects, setDefects] = useState([]);
  const [startLength, setStartLength] = useState("");
  const [endLength, setEndLength] = useState("");
  const [remarks, setRemarks] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");
  const [defectLoading, setDefectLoading] = useState(false);

  useEffect(() => {
    if (isOpen && jumboId) {
      fetchDefectsForJumbo(jumboId);
    }
  
    if (!isOpen) {
      resetForm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, jumboId]);

  const fetchDefectsForJumbo = async (jumboId) => {
    setDefectLoading(true);
    try {
      const res = await get(`/rolldefects/by-jumbo/${jumboId}?_t=${new Date().getTime()}`);
      if (Array.isArray(res)) setDefects([...res]);
      else setDefects([]);
    } catch (err) {
      console.error("Failed to load defects:", err);
      setDefects([]);
    } finally {
      // setDefectLoading(false);
      console.log("test")
    }
  };


  const resetForm = () => {
    setStartLength("");
    setEndLength("");
    setRemarks("");
    setEditingId(null);
    setFormError("");
  };

  const fetchDefects = async () => {
    try {
      const res = await get(`/jumbo/${jumboId}/defects`);
      let list = [];
      if (Array.isArray(res)) list = res;
      else if (res && Array.isArray(res.data)) list = res.data;
      else if (res && Array.isArray(res.result)) list = res.result;
      setDefects(list);
    } catch (err) {
      console.error("Failed to load defect lengths:", err);
      setDefects([]);
    }
  };

  const handleAddOrUpdate = async () => {
    setFormError("");

    if (startLength === "" || endLength === "") {
      setFormError("Start Length and End Length are required");
      return;
    }

    const start = Number(startLength);
    const end = Number(endLength);

    if (Number.isNaN(start) || Number.isNaN(end)) {
      setFormError("Please enter valid numbers");
      return;
    }
    if (end <= start) {
      setFormError("End Length must be greater than Start Length");
      return;
    }

    const length = Number((end - start).toFixed(2));
    const payload = {
      jumboId,
      startLength: start,
      endLength: end,
      length,
      remarks: remarks?.trim() || "",
    };

    try {
      if (editingId) {
        await put(`/jumbo/defects/${editingId}`, payload);
        setDefects((prev) =>
          prev.map((d) => (d.id === editingId ? { ...d, ...payload, id: editingId } : d))
        );
      } else {
        const res = await post(`/jumbo/${jumboId}/defects`, payload);
        const newId = res?.id ?? res?.defectId ?? Date.now();
        setDefects((prev) => [...prev, { ...payload, id: newId }]);
      }
      resetForm();
    } catch (err) {
      console.error("Failed to save defect length:", err);
      setFormError("Failed to save. Please try again.");
    }
  };

  const handleEdit = (row) => {
    setEditingId(row.id);
    setStartLength(row.startLength);
    setEndLength(row.endLength);
    setRemarks(row.remarks || "");
    setFormError("");
  };

  const handleDelete = async (row) => {
    try {
      await del(`/jumbo/defects/${row.id}`);
    } catch (err) {
      console.error("Failed to delete defect length:", err);
    } finally {
      setDefects((prev) => prev.filter((d) => d.id !== row.id));
      if (editingId === row.id) resetForm();
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10000,
      }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        style={{
          width: "min(760px, 92vw)",
          maxHeight: "85vh",
          background: "#fff",
          borderRadius: 10,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: DARK_BG,
            color: "#fff",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, display: "flex", gap: 8 }}>
            <span>Defect Lengths</span>
            {rollNo ? <span style={{ fontWeight: 700 }}>{rollNo}</span> : null}
          </h3>
          <button
            type="button"
            onClick={handleClose}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              padding: 4,
            }}
            title="Close"
          >
            <FaTimes size={16} />
          </button>
        </div>

        <div style={{ padding: 20, overflowY: "auto" }}>
  {!hideAddSection && (
    <>
      {/* Input row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1.4fr auto",
          gap: 12,
          alignItems: "end",
          marginBottom: 8,
        }}
      >
        <div>
          <label style={labelStyle}>
            Mix Start Length <span style={{ color: "#e11d48" }}>*</span>
          </label>
          <input
            type="number"
            step="0.01"
            placeholder="Start Length"
            value={startLength}
            onChange={(e) => setStartLength(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>
            Mix End Length <span style={{ color: "#e11d48" }}>*</span>
          </label>
          <input
            type="number"
            step="0.01"
            placeholder="End Length"
            value={endLength}
            onChange={(e) => setEndLength(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Remarks</label>
          <input
            type="text"
            placeholder="Enter Remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            style={inputStyle}
          />
        </div>

        <button
          type="button"
          onClick={handleAddOrUpdate}
          disabled={loading}
          style={{
            height: 38,
            padding: "0 16px",
            background: DARK_BG,
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontWeight: 600,
            fontSize: 13,
            cursor: loading ? "default" : "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            whiteSpace: "nowrap",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? <FaSpinner className="fa-spin" /> : <FaPlus size={12} />}
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* Form error */}
      {formError && (
        <div
          style={{
            color: "#dc2626",
            fontSize: 12.5,
            marginBottom: 12,
          }}
        >
          {formError}
        </div>
      )}

      {/* Cancel edit */}
      {editingId && (
        <div style={{ marginBottom: 12 }}>
          <button
            type="button"
            onClick={resetForm}
            style={{
              fontSize: 12,
              color: "#475569",
              background: "none",
              border: "none",
              textDecoration: "underline",
              cursor: "pointer",
              padding: 0,
            }}
          >
            Cancel edit
          </button>
        </div>
      )}
    </>
  )}
          <div style={{ marginTop: 12, overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #e2e8f0" }}>
                  <th style={thStyle}>Start Length</th>
                  <th style={thStyle}>End Length</th>
                  <th style={thStyle}>Length</th>
                  <th style={thStyle}>Remarks</th>
                  {/* <th style={{ ...thStyle, textAlign: "center" }}>Action</th> */}
                </tr>
              </thead>
              <tbody>
                {defects.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ padding: "20px 8px", textAlign: "center", color: "#94a3b8" }}>
                      No defect lengths added yet.
                    </td>
                  </tr>
                ) : (
                  defects.map((row) => (
                    <tr key={row.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={tdStyle}>{row.startLength}</td>
                      <td style={tdStyle}>{row.endLength}</td>
                      <td style={tdStyle}>{Number(row.endLength)-Number(row.startLength) || 0}</td>
                      <td style={tdStyle}>{row.remarks || "-"}</td>
                      {/* <td style={{ ...tdStyle, textAlign: "center" }}>
                        <div style={{ display: "inline-flex", gap: 8 }}>
                          <button type="button" onClick={() => handleEdit(row)} style={iconBtnStyle} title="Edit">
                            <FaEdit color="#2563eb" size={13} />
                          </button>
                          <button type="button" onClick={() => handleDelete(row)} style={iconBtnStyle} title="Delete">
                            <FaTrash color="#dc2626" size={13} />
                          </button>
                        </div>
                      </td> */}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

const labelStyle = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  marginBottom: 6,
  color: "#1e293b",
};

const inputStyle = {
  width: "100%",
  height: 38,
  padding: "0 10px",
  border: "1px solid #cbd5e1",
  borderRadius: 6,
  fontSize: 13,
  boxSizing: "border-box",
};

const thStyle = {
  textAlign: "left",
  padding: "8px",
  fontSize: 13,
  fontWeight: 700,
  color: "#334155",
};

const tdStyle = {
  padding: "10px 8px",
  fontSize: 13,
  color: "#1e293b",
};

const iconBtnStyle = {
  width: 28,
  height: 28,
  border: "1px solid #e2e8f0",
  borderRadius: 6,
  background: "#f8fafc",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
};

export default DefectLengthsModal;
