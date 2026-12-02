
import React from "react";

const JumboQcDecisionFormModal = ({
  open = false,
  qcDecisionModal = {},
  onFieldChange,
  selectedDefectType = "",
  setSelectedDefectType,
  defectTypeOptions = [],
  defectOptionsLoading = false,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  const qc = {
    jumboId: "",
    statusName: "",
    remarks: "",
    avgGsm: "",
    avgCaliper: "",
    brightness: "",
    noOfHole: "",
    qcBulk: "",
    ...qcDecisionModal,
  };

  const labelStyle = {
    display: "block",
    marginBottom: "6px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#495057",
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #ced4da",
    borderRadius: "6px",
    padding: "8px 12px",
    fontSize: "13px",
    outline: "none",
    background: "#fff",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10000,
        padding: "15px",
      }}
    >
      <div
        style={{
          width: "660px",
          maxWidth: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#fff",
          borderRadius: "10px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #e9ecef",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: "17px", color: "#212529" }}>
              Update QC Status
            </h3>

            <div
              style={{
                marginTop: "5px",
                fontSize: "12px",
                color: "#868e96",
              }}
            >
              Jumbo ID: {qc.jumboId}
            </div>
          </div>

          <button type="button" onClick={onCancel}>
            Close
          </button>
        </div>

        {/* BODY */}
        <div style={{ padding: "20px" }}>
          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Selected QC Status</label>

            <span
              style={{
                display: "inline-block",
                padding: "7px 12px",
                borderRadius: "16px",
                background: "#e7f5ff",
                border: "1px solid #a5d8ff",
                color: "#1971c2",
                fontSize: "13px",
                fontWeight: 700,
              }}
            >
              {qc.statusName}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "14px 16px",
            }}
          >
            <div style={{ gridColumn: "span 2" }}>
              <label htmlFor="qcDefectType" style={labelStyle}>
                Defect Type
              </label>

              <select
                id="qcDefectType"
                value={selectedDefectType}
                onChange={(e) => setSelectedDefectType(e.target.value)}
                disabled={
                  defectOptionsLoading || defectTypeOptions.length === 0
                }
                style={inputStyle}
              >
                <option value="">
                  {defectOptionsLoading
                    ? "Loading defect types..."
                    : defectTypeOptions.length === 0
                    ? "No defect types available"
                    : "Select Defect Type"}
                </option>

                {defectTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label || option.statusName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qcAvgGsm" style={labelStyle}>
                Avg GSM
              </label>

              <input
                id="qcAvgGsm"
                type="number"
                step="0.01"
                value={qc.avgGsm}
                onChange={(e) => onFieldChange("avgGsm", e.target.value)}
                placeholder="Enter Avg GSM"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="qcAvgCaliper" style={labelStyle}>
                Avg Caliper
              </label>

              <input
                id="qcAvgCaliper"
                type="number"
                step="0.001"
                value={qc.avgCaliper}
                onChange={(e) => onFieldChange("avgCaliper", e.target.value)}
                placeholder="Enter Avg Caliper"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="qcBrightness" style={labelStyle}>
                Brightness
              </label>

              <input
                id="qcBrightness"
                type="text"
                maxLength={500}
                value={qc.brightness}
                onChange={(e) => onFieldChange("brightness", e.target.value)}
                placeholder="Enter Brightness"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="qcNoOfHole" style={labelStyle}>
                No. of Holes
              </label>

              <input
                id="qcNoOfHole"
                type="number"
                min="0"
                step="1"
                value={qc.noOfHole}
                onChange={(e) => onFieldChange("noOfHole", e.target.value)}
                placeholder="Enter No. of Holes"
                style={inputStyle}
              />
            </div>

            <div style={{ gridColumn: "span 2" }}>
              <label htmlFor="qcBulk" style={labelStyle}>
                QC Bulk
              </label>

              <input
                id="qcBulk"
                type="number"
                min="0"
                step="any"
                value={qc.qcBulk}
                onChange={(e) => onFieldChange("qcBulk", e.target.value)}
                placeholder="Enter QC Bulk"
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginTop: "16px" }}>
            <label htmlFor="qcRemarks" style={labelStyle}>
              QC Remarks
            </label>

            <textarea
              id="qcRemarks"
              rows={3}
              maxLength={500}
              value={qc.remarks}
              onChange={(e) => onFieldChange("remarks", e.target.value)}
              placeholder="Enter QC remarks..."
              style={{
                ...inputStyle,
                resize: "vertical",
              }}
            />

            <div
              style={{
                marginTop: "4px",
                textAlign: "right",
                fontSize: "11px",
                color: "#868e96",
              }}
            >
              {String(qc.remarks || "").length}/500
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div
          style={{
            padding: "14px 20px",
            borderTop: "1px solid #e9ecef",
            display: "flex",
            justifyContent: "flex-end",
            gap: "8px",
          }}
        >
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: "8px 16px",
              border: "1px solid #ced4da",
              borderRadius: "6px",
              background: "#fff",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            style={{
              padding: "8px 16px",
              border: "none",
              borderRadius: "6px",
              background: "#1971c2",
              color: "#fff",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Confirm & Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default JumboQcDecisionFormModal;
