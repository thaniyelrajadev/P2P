import { format } from "date-fns";

const GatePassApproveTable = () => {
  return [
    {
      title: "Action",
      align: "center",
      render: (rowData) => {
        return <span>{rowData?.authoriy?.approvalName || "-"}</span>;
      },
    },

    {
      title: "Action Performed On",
      align: "center",
      render: (rowData) => {
        const formattedDate = rowData?.updatedOn
          ? format(new Date(rowData.updatedOn), "dd/MM/yyyy, h:mm a")
          : "N/A";

        return rowData?.isApproved === 1 || rowData?.isCancelled === 1 ? (
          <span>{formattedDate}</span>
        ) : (
          <>Yet To Perform Action</>
        );
      },
    },

    {
      title: "Action By",
      align: "center",
      render: (rowData) => {
        return rowData?.isApproved === 1 || rowData?.isCancelled === 1 ? (
          <span>{rowData?.approvalPerson?.personName || "-"}</span>
        ) : (
          <>Yet To Perform Action</>
        );
      },
    },

    {
      title: "Status",
      align: "center",
      render: (rowData) => {
        if (rowData?.isApproved === 1 && rowData?.isCancelled === 0) {
          return <span>{rowData?.authoriy?.approvalStatusName}</span>;
        }

        if (rowData?.isCancelled === 1) {
          return <>Cancelled</>;
        }

        if (rowData?.showApproval === 1) {
          return <>Pending Approval</>;
        }

        return <>Yet To Take Action</>;
      },
    },

    {
      title: "Remarks",
      align: "center",
      render: (rowData) => {
        return <span>{rowData?.approverRemarks || "-"}</span>;
      },
    },
  ];
};

export default GatePassApproveTable;