import React from "react";
import { IconButton, TextField } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import styles from "./ChildProductionAssigning.module.css";
import { getMAStatus, getSetNumbers } from "./helpers";
import DataTable from "./DataTable";

const statusClass = (status) => {
  if (status === "Scheduled") return styles.statusScheduled;
  if (status === "Partially Scheduled") return styles.statusPartial;
  return styles.statusUnplanned;
};

const MAProductionTable = ({
  rows,
  selectedMAs,
  setStatus,
  groupedMA,
  onRowClick,
  onView,
  onCCDateChange
}) => {
  const columns = [
    {
      key: "moNo",
      label: "MA No",
      render: ([moNo]) => moNo,
    },
    {
      key: "ccDate",
      label: "Plan Date",
      render: ([moNo, header]) => (
        <div
          onClick={(e) => e.stopPropagation()}
          className={styles.ccDateCell}
        >
          <TextField
            type="date"
            size="small"
            value={header?.oldestCCDate || ""}
            onChange={(e) =>
              onCCDateChange(
                moNo,
                e.target.value
              )
            }
            onClick={(e) =>
              e.stopPropagation()
            }
            sx={{
              width: "145px",

              "& .MuiInputBase-input": {
                padding: "7px 10px",
                fontSize: "13px",
                cursor: "pointer"
              },

              "& .MuiOutlinedInput-root": {
                backgroundColor: "#fff"
              }
            }
            }
          />
        </div>
      ),
    },
    {
      key: "productGroup",
      label: "Product Group",
      render: ([, header]) => header?.productGroup || "-",
    },
    {
      key: "product",
      label: "Product",
      render: ([, header]) => header?.product || "-",
    },
    {
      key: "gsm",
      label: "GSM",
      render: ([, header]) => header?.gsm || "-",
    },
    {
      key: "sets",
      label: "Sets",
      render: ([, header]) => header?.totalSets ?? 0,
    },
    {
      key: "deckleSize",
      label: "Deckle Size",
      render: ([, header]) => header?.deckleSize || "-",
    },
    {
      key: "reelLength",
      label: "Total Length (m)",
      render: ([, header]) => header?.reelLength ?? "-",
    },
    {
      key: "totalWeight",
      label: "Total Weight (kg)",
      render: ([, header]) => header?.totalWeight ?? "-",
    },
    {
      key: "status",
      label: "Status",
      render: ([moNo]) => {
        const setNumbers = getSetNumbers(
          groupedMA[moNo] || []
        );

        const status = getMAStatus(
          moNo,
          setNumbers,
          setStatus
        );

        return (
          <span
            className={`${styles.statusBadge} ${statusClass(
              status
            )}`}
          >
            {status}
          </span>
        );
      },
    },
    // {
    //   key: "view",
    //   label: "View",
    //   render: ([moNo]) => (
    //     <IconButton
    //       color="primary"
    //       onClick={(e) => {
    //         e.stopPropagation();
    //         onView(moNo);
    //       }}
    //     >
    //       <VisibilityIcon />
    //     </IconButton>
    //   ),
    // },
  ];

  return (
    <div className={styles.maTableWrapper}>
      <DataTable
        columns={columns}
        data={rows}
        rowKey={([moNo]) => moNo}
        onRowClick={([moNo]) => onRowClick(moNo)}
        rowClassName={([moNo]) =>
          selectedMAs.includes(moNo) ? styles.selectedRow : ""
        }
      />
    </div>
  );
};

export default MAProductionTable;