import React from "react";

const LoadManageMaColumns = (
  //   selected = [],
  //   onToggle,
  onCancel,
  onRevoke,
  //   onSelectAll,
  //   allRows = [],
) => {
  //   const selectable = allRows.filter((r) => Number(r.maStatusId) === 52);
  //   const allSelected =
  //     selectable.length > 0 && selected.length === selectable.length;

  return [
    // {
    //   title: "Select",
    //   align: "center",
    //   render: (r) => (
    //     <input
    //       type="checkbox"
    //       checked={selected.some(
    //         (m) => m.manufacturingAdviceNo === r.manufacturingAdviceNo,
    //       )}
    //       onChange={() => onToggle && onToggle(r)}
    //       style={{ width: 16, height: 16, cursor: "pointer" }}
    //     />
    //   ),
    // },

    {
      title: "MA No",
      align: "left",
      render: (r) => <strong>{r.manufacturingAdviceNo}</strong>,
    },
    {
      title: "Plan Date",
      align: "left",
      render: (r) => <span>{r.productionDate || ""}</span>,
    },
    {
      title: "Product",
      align: "left",
      render: (r) => <span>{r.product}</span>,
    },
    { title: "GSM", align: "center", render: (r) => <span>{r.gsm}</span> },
    {
      title: "Sets",
      align: "center",
      render: (r) => <span>{Number(r.noOfSets || 0)}</span>,
    },
    {
      title: "Asgd Sets",
      align: "center",
      render: (r) => (
        <span style={{ color: "#2e7d32", fontWeight: 700 }}>
          {r.assignedSets ?? 0}
        </span>
      ),
    },
    {
      title: "Bal Sets",
      align: "center",
      render: (r) => {
        const bal = r.balanceSets ?? 0;
        return (
          <span
            style={{ color: bal > 0 ? "#d32f2f" : "#555", fontWeight: 700 }}
          >
            {bal}
          </span>
        );
      },
    },
    {
      title: "Weight (MT)",
      align: "center",
      render: (r) => <span>{Number(r.weightMt || 0).toFixed(2)}</span>,
    },
    {
      title: "CC Min Date",
      align: "left",
      render: (r) => <span>{r.ccMinDate || ""}</span>,
    },
    {
      title: "Status",
      align: "center",
      render: (r) =>
        Number(r.maStatusId) === 117 ? (
          <div style={{ lineHeight: 1.2 }}>
            <span style={{ color: "#d32f2f", fontWeight: 700 }}>Closed</span>
            {r.closeRemark && (
              <div
                title={r.closeRemark}
                style={{
                  maxWidth: 160,
                  margin: "2px auto 0",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  fontSize: "11px",
                  color: "#64748b",
                }}
              >
                ({r.closeRemark})
              </div>
            )}
          </div>
        ) : (
          <span>Planned</span>
        ),
    },
    {
      title: "Customer",
      align: "left",
      render: (r) => {
        const list = r.consignees || [];
        if (list.length === 0) return <span>-</span>;
        return (
          <span style={{ fontSize: "12px" }}>
            {list
              .map((c) => `${c.name} - ${Number(c.weightMt || 0).toFixed(2)}`)
              .join(", ")}
          </span>
        );
      },
    },
    {
      title: "Action",
      align: "center",
      render: (r) =>
        Number(r.maStatusId) === 117 ? (
          <button
            type="button"
            title="Revoke MA"
            onClick={() => onRevoke && onRevoke(r)}
            style={{
              width: 20,
              height: 20,
              padding: 0,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#2e7d32",
              border: "none",
              borderRadius: "50%",
              cursor: "pointer",
              boxShadow: "0 2px 4px rgba(0,0,0,.3)",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M3 5 H7.5 A2.5 2.5 0 0 1 7.5 10 H4"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 2.5 L2.5 5 L5 7.5"
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            title="Cancel MA"
            onClick={() => onCancel && onCancel(r)}
            style={{
              width: 20,
              height: 20,
              padding: 0,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#d32f2f",
              border: "none",
              borderRadius: "50%",
              cursor: "pointer",
              boxShadow: "0 2px 4px rgba(0,0,0,.3)",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12">
              <path
                d="M2 2 L10 10 M10 2 L2 10"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ),
    },
  ];
};

export default LoadManageMaColumns;
