import React from "react";

const loadBacklogTable = () => [
  { title: "Product", align: "left", render: (r) => <span>{r.product}</span> },
  { title: "GSM", align: "center", render: (r) => <span>{r.gsm}</span> },
  {
    title: "Prod Date",
    align: "left",
    render: (r) => <span>{r.prodDate}</span>,
  },
  {
    title: "Total Sets",
    align: "center",
    render: (r) => <span style={{ fontWeight: 600 }}>{r.totalSets}</span>,
  },
  {
    title: "Assigned Sets",
    align: "center",
    render: (r) => <span>{r.assignedSets}</span>,
  },
  {
    title: "Bal Sets",
    align: "center",
    render: (r) => (
      <span
        style={{
          fontWeight: 700,
          color: r.balSets > 0 ? "#b91c1c" : "inherit",
        }}
      >
        {r.balSets}
      </span>
    ),
  },
  {
    title: "Backlog Wt. (MT)",
    align: "center",
    render: (r) => (
      <span style={{ fontWeight: 600 }}>
        {Number(r.backlogWeight || 0).toFixed(2)}
      </span>
    ),
  },
  {
    title: "Customer",
    align: "left",
    render: (r) => (
      <span style={{ fontSize: "12px" }}>{r.consigneeName || "-"}</span>
    ),
  },
  {
    title: "CC Min Date",
    align: "center",
    render: (r) => <span>{r.ccMinDate || "-"}</span>,
  },
  {
    title: "CC Max Date",
    align: "center",
    render: (r) => <span>{r.ccMaxDate || "-"}</span>,
  },
  {
    title: "CC Avg Date",
    align: "center",
    render: (r) => <span>{r.ccAvgDate || "-"}</span>,
  },
];

export default loadBacklogTable;
