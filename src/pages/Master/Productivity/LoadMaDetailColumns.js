import React from "react";

const fmtDate = (v) => {
  if (!v) return null;
  const p = String(v).slice(0, 10).split("-");
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : v;
};
const LoadMaDetailColumns = (
  selectedMaList = [],
  onToggleMa,
  onSelectAllMAs,
  allMaData = [],
  isEditable = false,
) => {
  const allSelected =
    allMaData.length > 0 && selectedMaList.length === allMaData.length;
  const isIndeterminate =
    selectedMaList.length > 0 && selectedMaList.length < allMaData.length;

  const setsColumnTitle = "Pland. Sets";
  const showAsgdAndBalSets = true;
  const isBacklog = allMaData.some((r) => Number(r.maStatusId) === 60);

  const baseCols = [
    // {
    //   title: "Select",
    //   align: "center",
    //   headerRender: () => (
    //     <input
    //       type="checkbox"
    //       disabled={allMaData.length === 0}
    //       checked={isEditable && allSelected}
    //       ref={(input) => {
    //         if (input) input.indeterminate = isEditable && isIndeterminate;
    //       }}
    //       onChange={() => onSelectAllMAs && onSelectAllMAs()}
    //       style={{
    //         cursor: isEditable ? "pointer" : "not-allowed",
    //         opacity: isEditable ? 1 : 0.4,
    //         width: "16px",
    //         height: "16px",
    //       }}
    //     />
    //   ),
    //   render: (rowData) => {
    //     const isSelected = selectedMaList.some(
    //       (m) => m.manufacturingAdviceNo === rowData.manufacturingAdviceNo,
    //     );

    //     return (
    //       <input
    //         type="checkbox"
    //         checked={isEditable && isSelected}
    //         onChange={() => onToggleMa && onToggleMa(rowData)}
    //         style={{
    //           cursor: isEditable ? "pointer" : "not-allowed",
    //           opacity: isEditable ? 1 : 0.4,
    //           width: "16px",
    //           height: "16px",
    //         }}
    //       />
    //     );
    //   },
    // },
    {
      title: "MA No",
      align: "left",
      render: (rowData) => <strong>{rowData.manufacturingAdviceNo}</strong>,
    },
    {
      title: "Plan Date",
      align: "left",
      render: (rowData) => (
        <span>{fmtDate(rowData.productionDate) || "-"}</span>
      ),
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
      title: setsColumnTitle,
      align: "center",
      render: (rowData) => {
        const sets = Number(rowData.noOfSets || 0);
        return <span>{sets}</span>;
      },
    },
    ...(showAsgdAndBalSets
      ? [
          {
            title: "Asgd Sets",
            align: "center",
            render: (rowData) => (
              <span style={{ color: "#2e7d32", fontWeight: 700 }}>
                {rowData.assignedSets ?? 0}
              </span>
            ),
          },
          {
            title: "Bal Sets",
            align: "center",
            render: (rowData) => {
              const bal = rowData.balanceSets ?? 0;
              return (
                <span
                  style={{
                    color: bal > 0 ? "#d32f2f" : "#555",
                    fontWeight: 700,
                  }}
                >
                  {bal}
                </span>
              );
            },
          },
        ]
      : []),
    {
      title: "Weight (MT)",
      align: "center",
      render: (rowData) => (
        <span>{Number(rowData.weightMt || 0).toFixed(2)}</span>
      ),
    },
    ...(isBacklog
      ? [
          {
            title: "Backlog Wt (MT)",
            align: "center",
            render: (rowData) => (
              <span style={{ color: "#d32f2f", fontWeight: 700 }}>
                {Number(rowData.backlogWeight || 0).toFixed(2)}
              </span>
            ),
          },
        ]
      : []),
    {
      title: "CC Min Date",
      align: "left",
      render: (rowData) => <span>{fmtDate(rowData.ccMinDate) || ""}</span>,
    },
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
  return baseCols.map((c) => ({
    ...c,
    cellStyle:
      c.title === "Customer"
        ? { padding: "4px 20px", whiteSpace: "nowrap", width: "1%" }
        : { padding: "4px 8px", whiteSpace: "nowrap", width: "1%" },
    headerStyle: {
      whiteSpace: "normal",
      padding: "6px 8px",
      lineHeight: 1.2,
      fontSize: "13px",
    },
  }));
};

export default LoadMaDetailColumns;
