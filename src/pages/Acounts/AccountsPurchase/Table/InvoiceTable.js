import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const InvoiceTable = (showFormHandler,actions) => {
  return [
          {
        title: 'Invoice Date From',
        align:'left',
        render: rowData => {
          return <span>{rowData.invoiceFromDate}</span>;
        },
      },
      {
        title: 'Supplier name',
        align:'left',
        render: rowData => {
          return <span>{rowData.supplierName}</span>;
        },
      },
      {
        title: 'Invocie Amount Gross',
        align:'left',
        render: rowData => {
          return <span>{rowData.invoiceAmountGross}</span>;
        },
      },
      {
        title: 'CGST',
        align:'left',
        render: rowData => {
          return <span>{rowData.cgst}</span>;
        },
      },
      {
        title: 'SGST',
        align:'left',
        render: rowData => {
          return <span>{rowData.sgst}</span>;
        },
      },
      {
        title: 'IGST',
        align:'left',
        render: rowData => {
          return <span>{rowData.Igst}</span>;
        },
      },
      {
        title: 'Total Invoiced Amount',
        align:'left',
        render: rowData => {
          return <span>{rowData.totalInvoicedAmount}</span>;
        },
      },
     
      {
        title: 'TDS Slab',
        align:'left',
        render: rowData => {
          return <span>{rowData.tdsSlab}</span>;
        },
      },
     
      {
        title: 'Payable Amount',
        align:'left',
        render: rowData => {
          return <span>{rowData.payableAmount}</span>;
        },
      },
     
      {
        title: 'Expenses Category',
        align:'left',
        render: rowData => {
          return <span>{rowData.category}</span>;
        },
      },
     
     
      {
        title: 'Remarks',
        align:'left',
        render: rowData => {
          return <span>{rowData.remarks}</span>;
        },
      },
     
     
   
    
  ];
};


export default InvoiceTable
