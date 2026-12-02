export const OrderItemTable = (showFormHandler) => {
  return [
      {
        title: 'Product',
        align:'left',
        render: rowData => {
            return <span>{rowData?.itemCode}</span>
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
            return <span>{rowData?.slength}</span>
          },
      },
      {
        title: 'Size B',
        align:'right',
        render: rowData => {
            return <span>{rowData?.sbreath}</span>
          },
      },
      {
        title: 'Pck Type',
        align:'left',
        render: rowData => {
            return <span>{rowData?.color}</span>
          },
      },
      {
        title: 'Order Qty (MT)',
        align:'right',
        
        render: rowData => {
          return (
          
          <span style={{color:"blue",cursor:"pointer"}} onClick={showFormHandler(rowData,"Status")}>{(rowData?.qty)?.toFixed(2)}</span>
          )
        },
      },

      // {
      //   title: 'Dispatched Qty',
      //   align:'center',
      //   render: rowData => {
      //     return <span style={{color:"blue",cursor:"pointer"}} onClick={showFormHandler(rowData,"Status")}>
      //       {/* {rowData?.orderStatus?rowData?.orderStatus:"Planned"} */}Planned
      //       </span>
      //   },
      // }, 

      // {
      //   title: 'Status',
      //   align:'center',
      //   render: rowData => {
      //     return <span style={{color:"blue",cursor:"pointer"}} onClick={showFormHandler(rowData,"Status")}>
      //       {/* {rowData?.orderStatus?rowData?.orderStatus:"Planned"} */}Planned
      //       </span>
      //   },
      // },     
    ];
  };
  
  export default OrderItemTable;
  

// import React from 'react';
// import { format } from 'date-fns';

// const userType = localStorage.getItem("userType")
// export const OrderItemTable = (showFormHandler) => {
 
//   return [
   
//     // {
//     //   title: 'Customer Name',
//     //   align:'left',
      
//     //   render: rowData => {
//     //     return <span>{rowData.customerName}</span>;
//     //   },
//     // },
//    /* {
//       title: 'Item Code',
//       align:'left',
      
//       render: rowData => {
//         return <span
//         onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
//           color:"blue",cursor:"pointer" }}>{rowData.itemCode}</span>;
//       },
//     },*/
//     // ...(userType==("ClientUser" || "Internal")? []:[{
//     //   title: 'PO No',
//     //   align:'center',
      
//     //   render: rowData => {
//     //     return <span>{rowData?.poNo }</span>;
      
//     //   },
//     // },
//     // {
//     //   title: 'PO Date',
//     //   align:'left',
      
//     //   // render: rowData => {
//     //   //   const OrdDate = format(new Date(rowData?.orderMaster?.purchaseDate), 'dd-MM-yyyy');
//     //   // //   const expecDate = format(new Date(rowData?.ccDate), 'dd-MM-yyyy');
//     //   //   return (
         
//     //   //   <span>{OrdDate}
//     //   //    {/* <br/>
//     //   //   {expecDate} */}
//     //   //   </span>
//     //   //   )
//     //   // },
//     //   render: rowData => {
//     //       return <span>{rowData?.poDate}</span>
//     //     },
//     // },]),
//     // {
//     //   title: 'Order No',
//     //   align:'center',
      
//     //   render: rowData => {
//     //     return <span>{rowData.orderNumber }</span>;
      
//     //   },
//     // },
  
//       {
//         title: 'Product',
//         align:'left',
//         render: rowData => {
//             return <span>{rowData?.itemQuality}</span>
//           },
//       },
//       {
//         title: 'GSM',
//         align:'right',
//         render: rowData => {
//             return <span>{rowData?.gsm}</span>
//           },
//       },
//       {
//         title: 'Size A',
//         align:'right',
//         render: rowData => {
//             return <span>{rowData?.sizeA}</span>
//           },
//       },
//       {
//         title: 'Size B',
//         align:'right',
//         render: rowData => {
//             return <span>{rowData?.sizeB}</span>
//           },
//       },
//       {
//         title: 'Pck Type',
//         align:'left',
//         render: rowData => {
//             return <span>{rowData?.pckType}</span>
//           },
//       },
//       // {
//       //   title: (
//       //     <>
//       //       Product <br/> GSM/SZ A/SZ B
//       //     </>
//       //   ),
//       //   align:'center',
        
//       //   render: rowData => {
//       //     return (
          
//       //     <> <span
//       //   //   onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',color:"blue",cursor:"pointer" }}
//       //       >{rowData.productQuality}</span> <br />{rowData.gsm}/{rowData.sizeA}/{rowData.sizeB}</>
//       //     )
//       //   },
//       // },
   
     
     
//       {
//         title: 'Order Qty',
//         align:'right',
        
//         render: rowData => {
//           return (
          
//           <span>{rowData?.orderQty}</span>
//           )
//         },
//       },
//       // {
//       //   title: 'Production Qty',
//       //   align:'left',
        
//       //   render: rowData => {
//       //     return (
          
//       //     <span>{rowData?.rwQty}</span>
//       //     )
//       //   },
//       // },
//     //   {
//     //     title: 'M/C Qty',
//     //     align:'center',
        
//     //     render: rowData => {
//     //       return (
          
//     //       <span>{rowData.mfQty}</span>
//     //       )
//     //     },
//     //   },
//     //   {
//     //     title: 'Rew Qty',
//     //     align:'left',
        
//     //     render: rowData => {
//     //       return (
          
//     //       <span>{rowData.rwQty}</span>
//     //       )
//     //     },
//     //   },
//     //   {
//     //     title: 'Sh Qty',
//     //     align:'center',
        
//     //     render: rowData => {
//     //       return (
          
//     //       <span>{rowData.finlQty}</span>
//     //       )
//     //     },
//     //   },
//       // {
//       //   title: 'FG Qty',
//       //   align:'center',
//       //   render: rowData => {
//       //     return <span>{rowData?.stkQty}</span>
//       //   },
//       // },
//       // {
//       //   title: 'Dis Qty',
//       //   align:'right',
        
//       //   render: rowData => {
//       //   //   return (
//       //   //     <> {["0"].includes(`${rowData.disQty}`) ? <span>{rowData.disQty}</span> :<span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[0])}>{rowData.disQty}</span>}
//       //   //     </>)
//       //   return <span>{rowData?.disQty?rowData?.disQty:0}</span>
//       //   },
//       // },
//       {
//         title: 'Status',
//         align:'center',
//         render: rowData => {
//           return <span style={{color:"blue",cursor:"pointer"}} onClick={showFormHandler(rowData,"Status")}>{rowData?.status?rowData?.status:"New"}</span>
//         },
//       },
//     //   {
//     //     title: 'WIP Qty',
//     //     align:'center',
        
//     //     render: rowData => {
//     //       return (
          
//     //       <span>{rowData.wipQty}</span>
//     //       )
//     //     },
//     //   },      
//     ];
//   };
  
//   export default OrderItemTable;
  