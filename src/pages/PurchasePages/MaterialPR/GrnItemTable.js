
import React from "react";

const GrnItemTable = (actions, showFormHandler) => {
  return [
    {
      title: "GRN Date",
      align: "center",
      render: (rowData) => (
        <span>{rowData?.grnDate || "-"}</span>
      ),
    },
    
    // {
    //   title: "Voucher Reference",
    //   align: "left",
    //   render: (rowData) => (
    //     <span>{rowData?.voucherRefNo || "-"}</span>
    //   ),
    // },
    // {
    //   title: "Voucher Type",
    //   align: "left",
    //   render: (rowData) => (
    //     <span>{rowData?.voucherType || "-"}</span>
    //   ),
    // },
    {
      title: "PO Number",
      align: "center",
      render: (rowData) => (
        <span>{rowData?.poNumber || "-"}</span>
      ),
    },
    {
      title: "Voucher Number",
      align: "center",
      render: (rowData) => (
        <span>{rowData?.voucherNo || "-"}</span>
      ),
    },
    {
      title: "Item Name",
      align: "left",
      render: (rowData) => (
        <span>{rowData?.itemName || "-"}</span>
      ),
    },
    {
      title: "UOM",
      align: "center",
      render: (rowData) => (
        <span>{rowData?.uom || "-"}</span>
      ),
    },
    {
      title: "Received QTY",
      align: "right",
      render: (rowData) => (
        <span>{rowData?.quantity ?? 0}</span>
      ),
    },
  ];
};

export default GrnItemTable;
