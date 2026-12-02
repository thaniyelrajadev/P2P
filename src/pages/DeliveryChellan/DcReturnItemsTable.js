export const DcReturnItemsTable = () => {
    return [
      {
        title: "Description",
        render: row => <span>{row.prodDesc}</span>
      },
     /*  {
        title: "Weight",
        align: "right",
        render: row => <span>{row.prodWeight}</span>
      }, */
      {
        title: "HSE/SAC",
        render: row => <span>{row.hseSacCode}</span>
      },
      {
        title: "Qty",
        align: "right",
        render: row => <span>{row.prodQty}</span>
      },
      /* {
        title: "Unit",
        render: row => <span>{row.prodUnit}</span>
      }, */
      {
        title: "Rate",
        align: "right",
        render: row => <span>{row.prodRate}</span>
      },
      {
        title: "Tax Value",
        align: "right",
        render: row => <span>{row.taxValue}</span>
      },
      {
        title: "Purpose",
        render: row => <span>{row.prodPurpose}</span>
      },
      {
        title: "Total Rec Qty",
        align: "right",
        render: row => <span>{row.returnDcReceivedQty}</span>
      },
      {
        title: "Ret. Qty",
        align: "right",
        render: row => <span>{row.totalReqQty}</span>
      }
    ];
  };