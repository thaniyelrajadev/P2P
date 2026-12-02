import React from "react";
import { Checkbox } from "@mui/material";

const loadMapReportTable = (
  selectedRows,
  onToggleSelect,
  onRowClick,
  selectedGroupKey,
) => {
  const getRowKey = (row) =>
    JSON.stringify([
      row.plantId,
      row.productionDate,
      row.product,
      row.gsm,
      row.maStatusId,
    ]);

  return [
    {
      title: "Select",
      align: "center",
      render: (rowData) => {
        const isPlanned = String(rowData.maStatusId) === "51";
        return (
          <div onClick={(e) => e.stopPropagation()}>
            <Checkbox
              checked={selectedRows.some(
                (row) => getRowKey(row) === getRowKey(rowData),
              )}
              onChange={() => onToggleSelect(rowData)}
              size="small"
              style={{
                opacity: isPlanned ? 1 : 0.45,
                cursor: isPlanned ? "pointer" : "not-allowed",
              }}
              title={
                isPlanned
                  ? "Select to update plan"
                  : "Scheduled (52) is read-only"
              }
            />
          </div>
        );
      },
    },
    {
      title: "Plan Date",
      align: "left",
      render: (rowData) => {
        const isCurrent = getRowKey(rowData) === selectedGroupKey;
        return (
          <span
            style={{
              fontWeight: isCurrent ? 700 : 400,
              color: isCurrent ? "#1976d2" : "inherit",
            }}
          >
            {rowData.productionDate}
          </span>
        );
      },
    },
    {
      title: "Product",
      align: "left",
      render: (rowData) => <span>{rowData.product}</span>,
    },
    {
      title: "GSM",
      align: "center",
      render: (rowData) => <span>{rowData.gsm}</span>,
    },
    {
      title: "Tot. Sets",
      align: "center",
      render: (rowData) => (
        <span
          onClick={(e) => {
            e.stopPropagation();
            if (onRowClick) onRowClick(rowData);
          }}
          style={{
            cursor: "pointer",
            color: "#0284c7",
            fontWeight: 700,
            textDecoration: "none",
            textUnderlineOffset: "3px",
            display: "inline-block",
            padding: "2px 4px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#0369a1";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "#0284c7";
          }}
          title="Click to view MA breakdown"
        >
          {rowData.noOfSets ?? 0}
        </span>
      ),
    },
    {
      title: "Total Wt. (MT)",
      align: "center",
      render: (rowData) => (
        <span style={{ fontWeight: 600 }}>
          {Number(rowData.weightMt || 0).toFixed(2)}
        </span>
      ),
    },
    // {
    //   title: "Status",
    //   align: "center",
    //   render: (rowData) => {
    //     const isPlanned = String(rowData.maStatusId) === "51";
    //     return (
    //       <span
    //         style={{
    //           padding: "3px 8px",
    //           borderRadius: "4px",
    //           fontSize: "12px",
    //           fontWeight: 600,
    //           backgroundColor: isPlanned ? "#e0f2fe" : "#f1f5f9",
    //           color: isPlanned ? "#0369a1" : "#475569",
    //         }}
    //       >
    //         {isPlanned ? "Planned" : "Scheduled"}
    //       </span>
    //     );
    //   },
    // },
    {
      title: "Customer",
      align: "left",
      render: (rowData) => {
        const list = rowData.consignees || [];
        if (list.length === 0) return <span>-</span>;

        return (
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {list.map((c, i) => (
              <span key={i} style={{ fontSize: "12px" }}>
                {c.name} - {Number(c.weightMt || 0).toFixed(2)}
              </span>
            ))}
          </div>
        );
      },
    },
  ];
};

export default loadMapReportTable;
