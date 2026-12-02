import React from "react";

export const GateEntryTable = (showFormHandler, actions, activityId) => {
  return [
    {
  title: "Po Date",
  align: "center",
  render: (rowData) => {
    const date = rowData.poMaster?.poDate;

    if (!date) return <span>-</span>;

    const formattedDate = date.split("-").reverse().join("-");

    return <span>{formattedDate}</span>;
  },
},

    {
  title: "Po No",
  align: "left",
  val: "poMaster.poNo",
  render: (rowData) => {
    return <span>{rowData.poMaster?.poNo || "-"}</span>;
  },
},

    {
  title: "Supplier Name",
  align: "left",
  val: "poMaster.supplier.supplierName",
  render: (rowData) => {
    return <span>{rowData.poMaster?.supplier?.supplierName || "-"}</span>;
  },
},

    {
      title: "Material Name",
      align: "left",
      val: "itemName",
      render: (rowData) => {
        return <span>{rowData.itemName || "-"}</span>;
      },
    },

    {
  title: "Uom",
  align: "center",
  render: (rowData) => {
    return <span>{rowData.uomDetails?.uomName || "-"}</span>;
  },
},

    {
      title: "Unit Price",
      align: "right",
      render: (rowData) => {
        return <span>{rowData.unitPrice ?? 0}</span>;
      },
    },

    {
      title: "Total",
      align: "right",
      render: (rowData) => {
        return <span>{rowData.amount ?? 0}</span>;
      },
    },

    {
      title: "Po Quantity",
      align: "right",
      render: (rowData) => {
        return <span>{rowData.poQty ?? 0}</span>;
      },
    },

    {
      title: "GRN Received Qty",
      align: "right",
      render: (rowData) => {
        if (activityId === 265) {
          return (
            <span
              style={{
                cursor: "pointer",
                color: "blue",
              }}
              onClick={showFormHandler(rowData, "viewGrn")}
            >
              {rowData.receivedQty ?? 0}
            </span>
          );
        }

        return <span>{rowData.receivedQty ?? 0}</span>;
      },
    },
    {
      title: "Pending Qty",
      align: "right",
      render: (rowData) => {
        return <span>{rowData.grnPendingQty ?? 0}</span>;
      },
    },

    ...(activityId === 176
  ? [
      {
        title: "Accepted Qty",
        align: "right",
        render: (rowData) => {
          return <span>{rowData.acceptedQty ?? 0}</span>;
        },
      },
    ]
  : []),

    {
      title: "Status",
      align: "right",
      render: (rowData) => {
        return <span>{rowData.poStatus ?? rowData.status ?? "-"}</span>;
      },
    },
  ];
};

export default GateEntryTable;
