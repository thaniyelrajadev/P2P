import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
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
    },{
        title: 'Amendment Date',
        align:'center',
        render: rowData => {
          return (
          <>
          <span>{rowData.poDate}</span></>
          )
        },
      },
    {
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
    },
    {
      title: 'Net Amt',
      align:'left',
      render: rowData => {
        return <span>{rowData.netAmt}</span>;
      },
    },
    {
      title: 'View P.O', 
      align:'center',
      render: rowData => {
        return <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"viewPo")}></FaIcons.FaEye>
      },
    },{
      title: 'Quotations',
      align:'center',
      render: rowData => {
        return <FaIcons.FaFile style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[3])}></FaIcons.FaFile>
      },
    }
    
  ];
};


export default OrderTable