import React from "react";

const loadMaDetailColumns = (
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

  return [
    {
      title: "Select",
      align: "center",
      headerRender: () => (
        <input
          type="checkbox"
          disabled={allMaData.length === 0}
          checked={isEditable && allSelected}
          ref={(input) => {
            if (input) input.indeterminate = isEditable && isIndeterminate;
          }}
          onChange={() => onSelectAllMAs && onSelectAllMAs()}
          style={{
            cursor: isEditable ? "pointer" : "not-allowed",
            opacity: isEditable ? 1 : 0.4,
            width: "16px",
            height: "16px",
          }}
        />
      ),
      render: (rowData) => {
        const isSelected = selectedMaList.some(
          (m) => m.manufacturingAdviceNo === rowData.manufacturingAdviceNo,
        );

        return (
          <input
            type="checkbox"
            checked={isEditable && isSelected}
            onChange={() => onToggleMa && onToggleMa(rowData)}
            style={{
              cursor: isEditable ? "pointer" : "not-allowed",
              opacity: isEditable ? 1 : 0.4,
              width: "16px",
              height: "16px",
            }}
          />
        );
      },
    },
    {
      title: "MA No",
      align: "left",
      render: (rowData) => <strong>{rowData.manufacturingAdviceNo}</strong>,
    },
    {
      title: "Plan Date",
      align: "left",
      render: (rowData) => <span>{rowData.productionDate || ""}</span>,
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
    {
      title: "CC Min Date",
      align: "left",
      render: (rowData) => <span>{rowData.ccMinDate || ""}</span>,
    },
    {
      title: "Customer",
      align: "left",
      render: (rowData) => {
        const list = rowData.consignees || [];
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
  ];
};

export default loadMaDetailColumns;
