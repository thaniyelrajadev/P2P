
export const OrderTable = (showFormHandler, actions, userType) => {
  return [
    // {
    //   title: 'Unit',
    //   align: 'left',
    //   render: rowData => {
    //     return <span>{rowData?.unit}</span>;
    //   }
    // },
    {
      title: 'PO Date',
      align: 'left',
      render: rowData => {
        return (
          <span>
            {rowData?.poDate && new Date(rowData.poDate).toLocaleDateString('en-GB')}
          </span>
        );
      },
    },
    {
      title: 'PO No.',
      align: 'left',
      val: "poNo",
      render: rowData => {
        return <span style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler(rowData, "items")}>{rowData.poNo}</span>;
      },
    },
    ...(userType !== "ClientUser" ? [{
      title: 'Customer Code',
      align: 'left',
      render: (rowData) => {
        // return <span >{rowData?.customers ? rowData?.customers?.customerName : ""}</span>;
        return <span >{rowData?.customerCode}</span>;
      },
    }]:[]),
    {
      title: 'Indent No',
      align: 'center',
      val: "indentNo",
      render: (rowData) => {
        return <span >{rowData?.indentNo}</span>;
      },
    },
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return (
          <>
            <span>Open</span>
            {/* {["Closed"].includes(`${rowData?.orderStatus}`) ? <span>{rowData?.orderStatus ? rowData.orderStatus.statusName : "Closed"}</span> : <span style={{ color: "blue" }} >{rowData?.orderStatus ? rowData.orderStatus.statusName : "Created"}</span>} */}
          </>)

      },
    },
  ];
};

export default OrderTable;


// import React from 'react';
// import * as BsIcons from 'react-icons/bs'
// import * as FaIcons from 'react-icons/fa'
// import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
// import {FaDailymotion} from 'react-icons/fa'
// import { useHistory } from 'react-router-dom/cjs/react-router-dom';
// // This is the table constant/settings which needed to render table elements

// export const OrderTable = (showFormHandler,actions,userType) => {
//   const history = useHistory()
//   return [
//     // ...(userType === "Internal"
//     //   ? [{
//     //   title: 'Customer Name / Consignee',
//     //   align:'left',
//     //   //val:"productQuantity",
//     //   render: rowData => {
//     //     return <span>{rowData.customers ? rowData.customers.customerName : ''} <br/>{rowData.dealers ? rowData.dealers.customerName : ''}</span>;
//     //   },
//     // },
//     // {
//     //   title: 'Unit Name',
//     //   align:'center',
//     //   //val:"productQuantity",
//     //   render: rowData => {
//     //     return <span>{rowData.unit}</span>;
//     //   },
//     // },]:[]),
//     // {
//     //   title: 'Order Type',
//     //   align:'left',
//     //   //val:"productQuantity",
//     //   render: rowData => {
//     //     return <span>{rowData?.orderType?rowData?.orderType:""}</span>;
//     //   },
//     // },
//     {
//             title: 'Unit',
//             align: 'left',
//             render: rowData => {
//                 return <span>{rowData?.unit}</span>;
//             }
//         },
//     {
//       title: 'PO Date',
//       align:'left',
//       //val:"productQuantity",
//       render: rowData => {
//         return <span>{rowData?.poDate?.split("-")[2]+"-"+rowData?.poDate?.split("-")[1]+"-"+rowData?.poDate?.split("-")[0]}</span>;
//       },
//     },
//     // ...(userType=="ClientUser"?[
//       {
//         title: 'PO No.',
//         align:'left',
//         val:"poNo",
//         render: rowData => {
//           return <span style={{color:"blue",cursor:"pointer"}} onClick={showFormHandler(rowData,"items")}>{rowData.poNo}</span>;
//         },
//       },
//     // ]:[{
//     //   title: 'PO No.',
//     //   align:'left',
//     //   //val:"productQuantity",
//     //   render: rowData => {
//     //     return <span>{rowData.poNumber}</span>;
//     //   },
//     // },]),
//     {
//       title: 'Customer Name',
//       align: 'left',
//       //val:"paymentTerms",
//       render: (rowData) => {
//         return <span >{rowData?.customers?rowData?.customers?.customerName:""}</span>;
//       },
//     },
//       // {
//       //   title: 'Payment Terms',
//       //   align: 'center',
//       //   //val:"paymentTerms",
//       //   render: (rowData) => {
//       //     return <span >{rowData?.paymentTerms?rowData?.paymentTerms:""}</span>;
//       //   },
//       // },
//        {
//         title: 'Indent No',
//         align: 'center',
//         //val:"paymentTerms",
//         render: (rowData) => {
//           return <span >{rowData?.indentNo}</span>;
//         },
//       },
//       // ...(userType === "Internal"
//       // ? [
//         {
//           title: 'Status',
//           align:'center',
//           render: rowData => {
//             return (
//               <> {["Closed"].includes(`${rowData?.orderStatus}`) ? <span>{rowData?.orderStatus ? rowData.orderStatus.statusName : "Closed"}</span> :<span style={{color:"blue"}} >{rowData?.orderStatus ? rowData.orderStatus.statusName : "Created"}</span>}
//                </>)
            
//           },
//         },
//       /*
//         {
//           title: 'CC Date',
//           align:'center',
//           render: rowData => {
//             return <FaIcons.FaCalendar style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"CcDate")}></FaIcons.FaCalendar>
//           },
//         }, */
//         // {
//         //   title: 'Edit',
//         //   align:'center',
//         //   render: rowData => {
//         //     return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
//         //   },
//         // }
//         // ]
//       // : [
//       //   {
//       //     title: 'Status',
//       //     align:'center',
//       //     render: rowData => {
//       //       return (
//       //         <> {["Closed"].includes(`${rowData.orderStatus}`) ? <span>{rowData.orderStatus ? rowData.orderStatus.statusName : ""}</span> :<span >{rowData.orderStatus ? rowData.orderStatus.statusName : ""}</span>}
//       //          </>)
            
//       //     },
//       //   },
//       // ]),
     
//     ];
//   };
  
//   export default OrderTable;
  