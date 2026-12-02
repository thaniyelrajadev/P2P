import React from "react";
import classes from "./jumbo.module.css";

const RejectConfigurationForm = ({
  handleRejectSubmitForm,
  onSubmitReject,
  registerReject,
  errorsReject,
  setIsPanelOpen,
}) => {
  return (
    <form
      onSubmit={handleRejectSubmitForm(onSubmitReject)}
      className={classes["production-form"]}
    >
      <div className={classes["form-grid"]} style={{ gridTemplateColumns: "1fr" }}>
        <div className={classes["form-group"]}>
          <label style={{ color: "#e03131", fontWeight: "bold" }}>
            Reject Type Category <span className={classes["required-star"]}>*</span>
          </label>
          <select
            {...registerReject("rejectType", { required: "Category is required" })}
          >
            <option value="GSM Variation">GSM Variation</option>
            <option value="Wrinkles Defect">Wrinkles Defect</option>
            <option value="Joint Roll Issue">Joint Roll Issue</option>
            <option value="Tearing / Moisture Failure">Tearing / Moisture Failure</option>
            <option value="Other Reasons">Other Reasons</option>
          </select>
          {errorsReject.rejectType && (
            <span className={classes["error-text"]}>
              {errorsReject.rejectType.message}
            </span>
          )}
        </div>
        
        <div className={classes["form-group"]}>
          <label>
            Remarks / Notes <span className={classes["required-star"]}>*</span>
          </label>
          <input
            type="text"
            placeholder="Enter rejection root cause reasoning..."
            {...registerReject("rejectRemarks", { required: "Remarks are required" })}
          />
          {errorsReject.rejectRemarks && (
            <span className={classes["error-text"]}>
              {errorsReject.rejectRemarks.message}
            </span>
          )}
        </div>
      </div>

      <div
        className={classes["form-actions"]}
        style={{ justifyContent: "flex-end", marginTop: "auto" }}
      >
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            type="button"
            className={classes["btn-secondary"]}
            onClick={() => setIsPanelOpen(false)}
          >
            Cancel
          </button>
          <button
            type="submit"
            style={{
              backgroundColor: "#e03131",
              color: "white",
              border: "none",
              padding: "10px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Save Reject Info
          </button>
        </div>
      </div>
    </form>
  );
};

export default RejectConfigurationForm;