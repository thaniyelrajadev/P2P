export const BatchApprovalTable = (onQtyChange) => {

    return [
  
      {
        title: "Batch No",
        render: row => <span>{row.batchNumber}</span>
      },
  
      {
        title: "Material",
        render: row => <span>{row.material}</span>
      },
  
      {
        title: "Request Qty",
        align: "right",
        render: row => <span>{row.reqQty}</span>
      },
  
      {
        title: "Approved Qty",
        align: "right",
        render: row => (
          <input
            type="number"
            value={row.approvedQty}
            style={{ width: "80px" }}
            onChange={(e) =>
              onQtyChange(row.id, e.target.value)
            }
          />
        )
      },
  
      {
        title: "Status",
        render: row => (
          <span
            style={{
              color: row.status === "PendingApproval" ? "orange" : "green",
              fontWeight: 600
            }}
          >
            {row.status}
          </span>
        )
      }
  
    ];
  };