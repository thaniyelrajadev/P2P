import React from "react";
import { Button } from "../../../Components/CommonImports/CommonImports";

export const JumboCreateAndMapViewTable = (props = {}) => {
  return [
    {
      title: "MA Number",
      align: "center",
      val: "maNumber",
      render: (rowData) => (
        <span>{rowData?.maNumber || "-"}</span>
      ),
    },
    {
      title: "Balance Sets",
      align: "center",
      val: "balanceSets",
      render: (rowData) => (
        <span>{rowData?.balanceSets || "-"}</span>
      ),
    },
    {
      title: "GSM",
      align: "center",
      val: "gsm",
      render: (rowData) => (
        <span>{rowData?.gsm || "-"}</span>
      ),
    },
    {
      title: "Current Set",
      align: "center",
      val: "currentSet",
      render: (rowData) => (
        <span>{rowData?.currentSet || "-"}</span>
      ),
    },
    {
      title: "Speed",
      align: "center",
      val: "speed",
      render: (rowData) => (
        <span>{rowData?.speed || "-"}</span>
      ),
    },
    {
      title: "Theoretical Draw",
      align: "center",
      val: "theoreticalDraw",
      render: (rowData) => (
        <span>{rowData?.theoreticalDraw || "-"}</span>
      ),
    },
    {
      title: "Shift",
      align: "center",
      val: "shift",
      render: (rowData) => (
        <span>{rowData?.shift || "-"}</span>
      ),
    },
    {
      title: "Status",
      align: "center",
      val: "status",
      render: (rowData) => (
        <span
          style={{
            color: rowData.status === "Rejected" ? "red" : "green",
            fontWeight: "bold",
          }}
        >
          {rowData.status}
        </span>
      ),
    },
    {
      title: "Action",
      align: "center",
      render: (rowData) =>
        rowData.status === "Active" ? (
          <Button
            variant="danger"
            size="sm"
            onClick={() => props.rejectRow(rowData.id)}
          >
            Reject
          </Button>
        ) : (
          <span
            style={{
              color: "#dc3545",
              fontWeight: "bold",
            }}
          >
            Rejected
          </span>
        ),
    },
  ];
};

export default JumboCreateAndMapViewTable;