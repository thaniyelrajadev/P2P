import React from "react";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import styles from "./ChildProductionAssigning.module.css";
import DataTable from "./DataTable";

const MAMixTable = ({
  rows,
  onEdit,
  onDelete,
  onCCDateChange
}) => {
  const columns = [
    {
      key: "maNo",
      label: "MA No",
      render: ([maNo]) => maNo,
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
      key: "sizeA",
      label: "Size A",
      render: ([, header]) => header?.sizeA || "-",
    },
    {
      key: "sizeB",
      label: "Size B",
      render: ([, header]) => header?.sizeB || "-",
    },
    {
      key: "deckleSize",
      label: "Deckle Combo",
      render: ([, header]) => header?.deckleSize || "-",
    },
    {
      key: "action",
      label: "Action",
      render: ([maNo]) => (
        <div style={{ display: "flex", gap: "4px" }}>
          <IconButton
            color="primary"
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(maNo);
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>

          <IconButton
            color="error"
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(maNo);
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.maTableWrapper}>
      <DataTable
        columns={columns}
        data={rows}
        rowKey={([maNo]) => maNo}
      />
    </div>
  );
};

export default MAMixTable;