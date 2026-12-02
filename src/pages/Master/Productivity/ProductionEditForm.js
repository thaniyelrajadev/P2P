import React from "react";
import { FaSpinner, FaTimesCircle } from "react-icons/fa";
import { FiPlus } from "react-icons/fi";
import classes from "./jumbo.module.css";

const DARK_BG = "#1b2534";
const DARK_BG_HOVER = "#26334a";
const DARK_BORDER = "#2f3c52";

const stripBatchLabel = (val) => String(val ?? "").replace(/^batch-/i, "");

const ProductionEditForm = ({
  drawerMode,
  registerProd,
  handleProdSubmit,
  errorsProd,
  selectedBatchNos,
  loading,
  onSubmitProduction,
  setIsPanelOpen,
  setIsBatchModalOpen,
  handleRemoveBatchBadge,
}) => {
  return (
    <form onSubmit={handleProdSubmit(onSubmitProduction)} className={classes["production-form"]}>
      <input type="hidden" {...registerProd("jumboId")} />
      <input type="hidden" {...registerProd("version")} />
      <input type="hidden" {...registerProd("rollNo")} />

      <div className={classes["form-grid"]}>
        <div className={classes["form-group"]}>
          <label>
            Production Date <span className={classes["required-star"]}>*</span>
          </label>
          <input
            type="date"
            {...registerProd("jumboDate", { required: "jumboDate is required" })}
          />
          {errorsProd.jumboDate && <span className={classes["error-text"]}>{errorsProd.jumboDate.message}</span>}
        </div>

        <div className={classes["form-group"]}>
          <label>
            Shift <span className={classes["required-star"]}>*</span>
          </label>
          <select {...registerProd("shift", { required: "Shift is required" })}>
            <option value="A">Shift A</option>
            <option value="B">Shift B</option>
            <option value="C">Shift C</option>
          </select>
        </div>

        {/* <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <label style={{ margin: 0 }}>
              LOT Numbers <span className={classes["required-star"]}>*</span>
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {selectedBatchNos.length > 0 && (
                <span
                  title={`${selectedBatchNos.length} batch(es) selected`}
                  style={{
                    minWidth: 20,
                    height: 20,
                    padding: "0 6px",
                    borderRadius: 10,
                    background: DARK_BG,
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {selectedBatchNos.length}
                </span>
              )}
              <button
                type="button"
                onClick={() => setIsBatchModalOpen(true)}
                title="Select Batches"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 6,
                  background: DARK_BG,
                  border: `1px solid ${DARK_BORDER}`,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = DARK_BG_HOVER)}
                onMouseLeave={(e) => (e.currentTarget.style.background = DARK_BG)}
              >
                <FiPlus />
              </button>
            </div>
          </div>

          {selectedBatchNos.length > 0 ? (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                maxHeight: 84,
                overflowY: "auto",
                padding: 6,
                marginTop: 8,
                border: "1px solid #d7dde5",
                borderRadius: 8,
              }}
            >
              {selectedBatchNos.map((batch) => (
                <span
                  key={batch}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 8px",
                    background: DARK_BG,
                    color: "#fff",
                    borderRadius: 5,
                    fontSize: 12,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  {stripBatchLabel(batch)}
                  <FaTimesCircle
                    style={{ cursor: "pointer", opacity: 0.8 }}
                    onClick={() => handleRemoveBatchBadge(batch)}
                  />
                </span>
              ))}
            </div>
          ) : (
            <div style={{ marginTop: 8, fontSize: 13, color: "#94a3b8" }}>
              No batches chosen
            </div>
          )}

          <input
            type="hidden"
            {...registerProd("batchNos", {
              validate: (val) => (val && val.length > 0) || "Please select at least one batch",
            })}
          />
          {errorsProd.batchNos && (
            <span className={classes["error-text"]}>{errorsProd.batchNos.message}</span>
          )}
        </div> */}

        <div className={classes["form-group"]}>
          <label>
            Start Date & Time <span className={classes["required-star"]}>*</span>
          </label>
          <input
            type="datetime-local"
            {...registerProd("startTime", { required: "Start Date/Time is required" })}
          />
          {errorsProd.startTime && (
            <span className={classes["error-text"]}>{errorsProd.startTime.message}</span>
          )}
        </div>

        <div className={classes["form-group"]}>
          <label>
            End Date & Time <span className={classes["required-star"]}>*</span>
          </label>
          <input
            type="datetime-local"
            {...registerProd("endTime", { required: "End Date/Time is required" })}
          />
          {errorsProd.endTime && (
            <span className={classes["error-text"]}>{errorsProd.endTime.message}</span>
          )}
        </div>

        <div className={classes["form-group"]}>
          <label>
            Deckle Width (cm) <span className={classes["required-star"]}>*</span>
          </label>
          <input
            type="number"
            step="0.01"
            placeholder="Deckle Width"
            {...registerProd("deckleWidth", { required: "Deckle Width is required" })}
          />
          {errorsProd.deckleWidth && (
            <span className={classes["error-text"]}>{errorsProd.deckleWidth.message}</span>
          )}
        </div>

        <div className={`${classes["form-group"]} ${classes["full-width"]}`}>
          <label>Remarks</label>
          <input type="text" placeholder="Enter remarks..." {...registerProd("remarks")} />
        </div>
      </div>

      <div className={classes["form-actions"]}>
        <button
          type="button"
          className={classes["btn-secondary"]}
          onClick={() => setIsPanelOpen(false)}
        >
          Cancel
        </button>
        <button type="submit" disabled={loading} className={classes["btn-save"]}>
          {loading ? <FaSpinner className="fa-spin" /> : null}
          {loading
            ? drawerMode === "edit"
              ? "Updating..."
              : "Creating..."
            : drawerMode === "edit"
            ? "Update Roll"
            : "Create Roll"}
        </button>
      </div>
    </form>
  );
};

export default ProductionEditForm;