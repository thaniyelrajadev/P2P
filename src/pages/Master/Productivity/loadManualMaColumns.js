import React from "react";

const loadManualMaColumns = (
  selectedMaList = [],
  onToggleMa,
  onSelectAllMAs,
  allMaData = [],
  isEditable = false,
  onWeightChange,
) => {
  const allSelected =
    allMaData.length > 0 && selectedMaList.length === allMaData.length;
  const isIndeterminate =
    selectedMaList.length > 0 && selectedMaList.length < allMaData.length;

  return [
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
      render: (rowData) => <span>{rowData.productionDate || ""}</span>,
    },
    {
      title: "CC Min Date",
      align: "left",
      render: (rowData) => <span>{rowData.ccMinDate || ""}</span>,
    },
    {
      title: "Product",
      align: "left",
      render: (rowData) => <span>{rowData.product || ""}</span>,
    },
    {
      title: "GSM",
      align: "center",
      render: (rowData) => <span>{rowData.gsm || ""}</span>,
    },
    {
      title: "Weight",
      align: "center",
      render: (rowData) => (
        <span>{Number(rowData.weightMt || 0).toFixed(2)}</span>
      ),
    },
    {
      title: "Total Sets",
      align: "center",
      render: (rowData) => {
        const sets = Number(rowData.totalSets || rowData.noOfSets || 0);
        return <strong style={{ color: "#15803d" }}>{sets}</strong>;
      },
    },
    {
      title: "Status",
      align: "center",
      render: (rowData) => {
        const statusId = Number(rowData.statusId || rowData.maStatusId);
        const isScheduled = statusId === 52;
        return (
          <span
            style={{
              padding: "4px 8px",
              borderRadius: "4px",
              fontWeight: 600,
              fontSize: "12px",
              backgroundColor: isScheduled ? "#dbeafe" : "#f3f4f6",
              color: isScheduled ? "#1e40af" : "#374151",
            }}
          >
            {isScheduled ? "Scheduled" : "Planned"}
          </span>
        );
      },
    },
  ];
};

export default loadManualMaColumns;
