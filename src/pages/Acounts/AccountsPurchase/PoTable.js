import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const OrderTable = (showFormHandler,actions) => {
  return [
    {
      title: 'PO Date',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.poDate}</span></>
        )
      },
    },
    {
      title: 'PO Number',
      align:'center',
      render: rowData => {
        return (
          <>
        <>{rowData.isAmendment==="Yes" ? 
        <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"amendmentsView")  }>{rowData.poNo}</span> :
        <span style={{color:"black"}} >{rowData.poNo}</span>
        }</>
        </>
         )}
  },{
    title: 'Pr Number',
    align:'center',
    render: rowData => {
      return (
        <>
      <>{rowData.requestNo !== "" && rowData.requestNo !== null && rowData.requestNo !== undefined ?
      <span style={{color:"green"}}><br />{`${rowData.requestNo}`}</span> : "NA"}</>
      </>
       )}
},{
      title: 'Company Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.company.companyName}</span>;
      },
    },
    {
      title: 'Supplier Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.supplier.supplierName}</span>;
      },
    },{
      title: 'Gross Amt',
      align:'left',
      render: rowData => {
        return <span>{rowData.grossAmt}</span>;
      },
    },
    {
      title: 'Net Amt',
      align:'left',
      render: rowData => {
        return <span>{rowData.netAmt}</span>;
      },
    },{
      title: 'Advance Amount',
      align:'left',
      render: rowData => {
        return <span>{`${rowData.advanceAmt}`}</span>;
      },
    },{
      title: 'Status',
      align:'left',
      render: rowData => {
        return (
        <>{["Awaiting_Approval","Created","Scrutinized","Verified","Certified","Approved"].includes(`${rowData.status}`) ? 
        <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[2])}>{rowData.status}</span> :
        <span style={{color:"gray"}} >{rowData.status}</span>
        }</>
         )},
    },
     {
      title: 'View P.O', 
      align:'center',
      render: rowData => {
        return <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"viewPo")}></FaIcons.FaEye>
      },
    },{
      title: 'Po Advance',
      align:'center',
      render: rowData => {
        return <FaIcons.FaMoneyCheck style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"poAdvance")}></FaIcons.FaMoneyCheck>
      },
    },
    
  ];
};


export default OrderTable