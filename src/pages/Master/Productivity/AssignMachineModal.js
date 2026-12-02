import React from "react";
import { FaSpinner } from "react-icons/fa";
import { FiRotateCcw } from "react-icons/fi";

const AssignMachineModal = ({
  isOpen,
  onClose,
  roll,
  machineOptions = [],
  selectedMachineId,
  setSelectedMachineId,
  machineSubmitting,
  onSave,
  classes,
}) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "10px",
          padding: "24px",
          width: "420px",
          maxWidth: "calc(100vw - 30px)",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.2)",
        }}
      >
        <h3 style={{ margin: "0 0 8px", fontSize: "18px", color: "#1f2937" }}>
          <FiRotateCcw style={{ marginRight: 8, color: "#2563eb" }} />
          Send Roll to Rewind
        </h3>

        <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "20px" }}>
          Roll Number: <strong style={{ color: "#111827" }}>
            {roll?.jumboNumber || roll?.rollNo || "-"}
          </strong>
        </p>

        <div style={{ marginBottom: "22px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "14px",
              fontWeight: 600,
              color: "#374151",
            }}
          >
            Select Rewind Machine
          </label>

          <select
            value={selectedMachineId || ""}
            disabled={machineSubmitting}
            onChange={(e) => setSelectedMachineId(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "5px",
              border: "1px solid #d1d5db",
              outline: "none",
              fontSize: "14px",
            }}
          >
            <option value="">-- Select Machine --</option>
            {machineOptions.map((opt, idx) => {
              const value = opt.value ?? opt.statusId;
              const label = opt.label ?? opt.statusName;
              return (
                <option key={value ?? idx} value={value ?? ""}>
                  {label ?? value}
                </option>
              );
            })}
          </select>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button
            type="button"
            className={classes?.["btn-secondary"]}
            disabled={machineSubmitting}
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className={classes?.["btn-primary"]}
            disabled={machineSubmitting || !selectedMachineId}
            onClick={onSave}
            style={{ backgroundColor: "#2563eb", borderColor: "#2563eb" }}
          >
            {machineSubmitting ? <FaSpinner className="fa-spin" /> : null}
            {machineSubmitting ? " Sending..." : "Save & Send to Rewind"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignMachineModal;
