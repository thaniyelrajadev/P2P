import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import api,{proxy} from "../../../../Api";
import {Link }from 'react-router-dom'

// This is the table constant/settings which needed to render table elements

export const ApprovalTable = (showFormHandler,po) => {
  return [
    {
      title: 'Advance Voucher',
      align:'left',
      render: rowData => {
        return (
        <>
        <span>{rowData.voucherNo}</span></>
        )
      },
    },{
        title: 'Po No',
        align:'left',
        render: rowData => {
          return (
          <>
          <span>{po.poNo}</span></>
          )
        },
      },
      {
        title: 'Payment Date',
        align:'left',
        render: rowData => {
          return <span>{rowData.paymentDate}</span>;
        
        },
      },{
        title: 'Payment Mode',
        align:'left',
        render: rowData => {
          return <span>{rowData.paymentMode}</span>;
        
        },
      },{
        title: 'Bank Account From',
        align:'left',
        render: rowData => {
          return <span>{rowData.bankAccount.bankName}</span>;
        
        },
      },
      {
        title: 'Advance Amount',
        align:'left',
        render: rowData => {
          return <span>{rowData.advanceAmt}</span>;
        
        },
      }, 
    {
      title: 'Remarks',
      align:'left',
      render: rowData => {
        return <span>{rowData.remarks}</span>;
      
      },
    },{
      title: 'View',
      align:'left',
      render: rowData => {
        return <span><FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Print")}></FaIcons.FaPrint></span>;
      
      },
    }, {
      title: 'Edit',
      align:'left',
      render: rowData => {
        return <span><FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit></span>;
      
      },
    },
  ];
};


export default ApprovalTable