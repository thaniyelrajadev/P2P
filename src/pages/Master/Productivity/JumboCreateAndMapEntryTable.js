import React from "react";

// This is the table constant/settings which needed to render table elements

export const JumboCreateAndMapEntryTable = () => {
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
  ];
};

export default JumboCreateAndMapEntryTable;
