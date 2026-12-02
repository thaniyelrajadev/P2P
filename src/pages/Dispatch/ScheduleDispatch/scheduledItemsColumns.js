// scheduledItemsColumns.js  replace file

import React from "react";
import classes from "./NTable.module.css";
/**
 * Column set for the read-only Scheduled Items view.
 * Same header set as the invoice table up through "FG Stock Qty" -
 * no Approve / Schedule columns, since this table has no actions.
 */
export const scheduledItemsColumns = [
  {
    title: "PO Number",
    align: "left",
    val: "poNumber",
    width: "110px",
    render: (rowData) => <span className={classes.cellStrong}>{rowData.poNumber}</span>,
  },
  {
    title: "CC Date",
    align: "center",
    val: "orderDate",
    width: "90px",
    render: (rowData) => (
      <span>
        {rowData?.orderDate ? new Date(rowData.orderDate).toLocaleDateString("en-GB") : ""}
      </span>
    ),
  },
  {
    title: "Order Id",
    align: "center",
    val: "orderId",
    width: "110px",
    render: (rowData) => <span>{rowData.orderId}</span>,
  },
  {
    title: "Product",
    align: "left",
    val: "product",
    width: "170px",
    render: (rowData) => (
      <span className={rowData?.isSaved ? classes.cellSaved : classes.cellStrong}>
        {rowData?.product}
      </span>
    ),
  },
  {
    title: "Customer",
    align: "left",
    val: "customer",
    width: "120px",
    render: (rowData) => <span>{rowData.customer}</span>,
  },
  {
    title: "GSM",
    align: "right",
    val: "gsm",
    width: "60px",
    render: (rowData) => <span>{rowData.gsm}</span>,
  },
  {
    title: "MOP",
    align: "left",
    val: "modeOfPacking",
    width: "70px",
    render: (rowData) => <span>{rowData.modeOfPacking}</span>,
  },
  // {
  //   title: "UOM",
  //   align: "left",
  //   val: "uom",
  //   width: "60px",
  //   render: (rowData) => <span>{rowData.uom}</span>,
  // },
  {
    title: "Size A",
    align: "right",
    val: "sizeA1",
    width: "70px",
    render: (rowData) => <span>{rowData.sizeA1}</span>,
  },
  {
    title: "Size B",
    align: "right",
    val: "sizeB1",
    width: "70px",
    render: (rowData) => <span>{rowData.sizeB1}</span>,
  },
  {
    title: "FG Stock Qty (Kg)",
    align: "right",
    val: "fgStockQty",
    width: "110px",
    render: (rowData) => (
      <span
        className={
          rowData.fgStockQty <= rowData.fgStockReorderLevel ? classes.stockLow : classes.stockOk
        }
      >
        {rowData.fgStockQty?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
      </span>
    ),
    renderTotal: (data) => {
      const grandTotal = data.reduce((total, item) => total + (item?.fgStockQty || 0), 0);
      return (
        <span className={classes.totalCell}>
          {grandTotal.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
        </span>
      );
    },
  },
  {
    title: "Dispatch Date",
    align: "center",
    val: "dispatchDate",
    width: "100px",
    render: (rowData) => (
      <span className={classes.cellStrong}>
        {rowData?.dispatchDate
          ? new Date(rowData.dispatchDate).toLocaleDateString("en-GB")
          : "-"}
      </span>
    ),
  },
];
export default scheduledItemsColumns;