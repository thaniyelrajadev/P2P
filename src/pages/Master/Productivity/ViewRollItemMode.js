import React from "react";
import { FiEye } from "react-icons/fi";
import DataTable from "./DataTable";
import classes from "./jumbo.module.css";

const ViewRollItemMode = ({
  activityId,
  currentRollMaRecords,
  selectedChildReelMa,
  getChildReels,
  maColumns,
  childReelColumns,
  maRowClassName,
  setIsDefectPopupOpen,
}) => {
  const showRollItemTable = [229, 296].includes(Number(activityId));

  const sortedRollItemRecords = [...(currentRollMaRecords || [])].sort(
    (a, b) => {
      const orderA =
        a.cuttingOrder != null && a.cuttingOrder !== ""
          ? Number(a.cuttingOrder)
          : Infinity;

      const orderB =
        b.cuttingOrder != null && b.cuttingOrder !== ""
          ? Number(b.cuttingOrder)
          : Infinity;

      return orderA - orderB;
    }
  );

  return (
    <div
      className={classes["ma-container"]}
      style={{ padding: "20px 4px", width: "100%" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <h4 className={classes["ma-col-heading"]} style={{ margin: 0 }}>
          Roll Item Details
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
          <FiEye /> View Defect
        </button>
      </div>

      {showRollItemTable && (
        <DataTable
          columns={maColumns}
          data={sortedRollItemRecords}
          rowKey={(rec) => rec.id}
          rowClassName={maRowClassName}
          emptyMessage="No roll items available."
          compact
        />
      )}
    </div>
  );
};

export default ViewRollItemMode;