export const OrderItemTableForNewOrder = (showFormHandler) => {
  return [
      {
        title: 'Product',
        align:'left',
        render: rowData => {
            return <span>{rowData?.product?.quality}</span>
          },
      },
      {
        title: 'GSM',
        align:'right',
        render: rowData => {
            return <span>{rowData?.gsm}</span>
          },
      },
      {
        title: 'Size A',
        align:'right',
        render: rowData => {
            return <span>{rowData?.sizeA}</span>
          },
      },
      {
        title: 'Size B',
        align:'right',
        render: rowData => {
            return <span>{rowData?.sizeB}</span>
          },
      },
      {
        title: 'Pck Type',
        align:'left',
        render: rowData => {
            return <span>{rowData?.modeOfPacking}</span>
          },
      },
      {
        title: 'CC Date',
        align:'center',
        render: rowData => {
          return <span>
            {rowData?.ccDate ? new Date(rowData?.ccDate)?.toLocaleDateString("en-GB") : "N/A"}
            </span>
        },
      },
      {
        title: 'Order Qty (MT)',
        align:'right',
        render: rowData => {
          return (
          <span style={{color:"blue",cursor:"pointer"}} onClick={showFormHandler(rowData,"Status")}>{(rowData?.quantity)}</span>
          )
        },
      },     
    ];
  };
  
  export default OrderItemTableForNewOrder;
  
  