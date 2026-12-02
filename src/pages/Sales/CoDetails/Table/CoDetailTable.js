import React from 'react';
import { format } from 'date-fns';
import * as FaIcons from "react-icons/fa"

const role = localStorage.getItem("roleId")
export const CoDetailTable = (showFormHandler) => {

  return [

    // ...(userType==("ClientUser" || "Internal")? []:[
    {
      title: 'Unit',
      align: 'center',
      val: "unit",
      render: rowData => {
        return <span style={{ textWrap: "nowrap" }}>{rowData?.unit}</span>;
      }
    },
    {
      title: 'SO No',
      align: 'center',
      val: "soHdr.soNo",
      render: rowData => {
        return <span>{rowData?.soHdr?.soNo}</span>;
      }
    },
    {
      title: 'PO No',
      align: 'left',
      val: "soHdr.poNumber",
      render: rowData => {
        return <span>{rowData?.soHdr?.poNumber}</span>;

      },
    },
    {
      title: 'PO Date',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.soHdr?.purchaseDate ? new Date(rowData?.soHdr?.purchaseDate)?.toLocaleDateString("en-GB") : ""}</span>;

      },
    },
    // {
    //   title: 'PO Date',
    //   align:'left',

    //   // render: rowData => {
    //   //   const OrdDate = format(new Date(rowData?.orderMaster?.purchaseDate), 'dd-MM-yyyy');
    //   // //   const expecDate = format(new Date(rowData?.ccDate), 'dd-MM-yyyy');
    //   //   return (

    //   //   <span>{OrdDate}
    //   //    {/* <br/>
    //   //   {expecDate} */}
    //   //   </span>
    //   //   )
    //   // },
    //   render: rowData => {
    //       return <span>{rowData?.poDate}</span>
    //     },
    // },]),
    // {
    //   title: 'Order No',
    //   align:'center',

    //   render: rowData => {
    //     return <span>{rowData.orderNumber }</span>;

    //   },
    // },
    {
      title: 'Dealer Name',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.soHdr?.dealers?.customerName}</span>;
      },
    },
    {
      title: 'Customer Name',
      align: 'left',

      render: rowData => {
        return <span>{rowData?.soHdr?.customers?.customerName}</span>;
      },
    },
    {
      title: 'Order Id',
      align: 'center',
      val: "soHdr.orderId",
      render: rowData => {
        return <span>{rowData?.soHdr?.orderId}</span>;

      },
    },
    {
      title: 'Item Code',
      align: 'center',
      val: "itemCode",
      render: rowData => {
        return <span>{rowData.itemCode}</span>;
      },
    },
    {
      title: 'Product',
      align: 'left',
      val: "productQuality",
      render: rowData => {
        return <span>{rowData?.productQuality}</span>
      },
    },
    {
      title: 'GSM',
      align: 'right',
      render: rowData => {
        return <span>{rowData?.gsm}</span>
      },
    },
    {
      title: 'UOM',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.product?.uom}</span>;

      },
    },
    {
      title: 'Size A',
      align: 'right',
      render: rowData => {
        return <span>{rowData?.sizeA}</span>
      },
    },
    {
      title: 'Size B',
      align: 'right',
      render: rowData => {
        return <span>{rowData?.sizeB}</span>
      },
    },
    {
      title: 'Pck Type',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.modeOfPacking}</span>
      },
    },
    // {
    //   title: (
    //     <>
    //       Product <br/> GSM/SZ A/SZ B
    //     </>
    //   ),
    //   align:'center',

    //   render: rowData => {
    //     return (

    //     <> <span
    //   //   onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',color:"blue",cursor:"pointer" }}
    //       >{rowData.productQuality}</span> <br />{rowData.gsm}/{rowData.sizeA}/{rowData.sizeB}</>
    //     )
    //   },
    // },



    {
      title: 'Qty',
      align: 'right',
      render: rowData => {
        return (
          <span
          // style={{ color: "green", cursor: "pointer" }} onClick={showFormHandler(rowData, "qty")}
          >{rowData?.quantity}</span>
        )
      },
    },
    // {
    //   title: 'Production Qty',
    //   align:'left',

    //   render: rowData => {
    //     return (

    //     <span>{rowData?.rwQty}</span>
    //     )
    //   },
    // },
    //   {
    //     title: 'M/C Qty',
    //     align:'center',

    //     render: rowData => {
    //       return (

    //       <span>{rowData.mfQty}</span>
    //       )
    //     },
    //   },
    //   {
    //     title: 'Rew Qty',
    //     align:'left',

    //     render: rowData => {
    //       return (

    //       <span>{rowData.rwQty}</span>
    //       )
    //     },
    //   },
    //   {
    //     title: 'Sh Qty',
    //     align:'center',

    //     render: rowData => {
    //       return (

    //       <span>{rowData.finlQty}</span>
    //       )
    //     },
    //   },
    // {
    //   title: 'FG Qty',
    //   align:'center',
    //   render: rowData => {
    //     return <span>{rowData?.stkQty}</span>
    //   },
    // },
    // {
    //   title: 'Dis Qty',
    //   align:'right',

    //   render: rowData => {
    //   //   return (
    //   //     <> {["0"].includes(`${rowData.disQty}`) ? <span>{rowData.disQty}</span> :<span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[0])}>{rowData.disQty}</span>}
    //   //     </>)
    //   return <span>{rowData?.disQty?rowData?.disQty:0}</span>
    //   },
    // },
    {
      title: 'Sales Person',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.soHdr?.dealers?.user?.personName}</span>
      },
    },
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return <span style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler(rowData, "Status")}>{rowData?.status ? rowData?.status : "Booked"}</span>
      },
    },
    ...(role == 1 ? [{
      title: 'Swap Size',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaExchangeAlt style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "swap")} />
      },
    }] : []),
    //   {
    //     title: 'WIP Qty',
    //     align:'center',

    //     render: rowData => {
    //       return (

    //       <span>{rowData.wipQty}</span>
    //       )
    //     },
    //   },      
  ];
};

export default CoDetailTable;
