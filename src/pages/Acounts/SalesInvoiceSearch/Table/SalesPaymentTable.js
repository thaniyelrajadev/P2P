import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const SalesPaymentTable = (showFormHandler,actions) => {
  return [
   
    {
        title: "Voucher Date",
        align: 'left',
        val: "voucherDate",
        render: rowData => {
          return <span>{rowData.voucherDate}</span>;
        },
      },
      {
        title: "Voucher No",
        align: 'left',
        val: "voucherNo",
        render: rowData => {
          return <span>{rowData.voucherNo}</span>;
        },
      },
      {
        title: "Invoice No",
        align: 'left',
        val: "invoiceNo",
        render: rowData => {
          return <span>{rowData.invoiceNo}</span>;
        },
      },
      {
        title: "Invoice Amount Total",
        align: 'center',
        val: "invoiceAmountTotal",
        render: rowData => {
          return <span>{rowData.invoiceAmountTotal}</span>;
        },
      },
      {
        title: "Tds Amount",
        align: 'center',
        val: "tdsAmount",
        render: rowData => {
          return <span>{rowData.tdsAmount}</span>;
        },
      },
      {
        title: "Balance To Pay",
        align: 'center',
        val: "balanceToPay",
        render: rowData => {
          return <span>{rowData.balanceToPay}</span>;
        },
      },
      
      
      {
        title: "Current Payment",
        align: 'center',
        val: "currentPayment",
        render: rowData => {
          return <span>{rowData.currentPayment}</span>;
        },
      },
      {
        title: "New Balance To Pay",
        align: 'center',
        val: "newBalanceToPay",
        render: rowData => {
          return <span>{rowData.newBalanceToPay}</span>;
        },
      },
      
     
     ];
};



export default SalesPaymentTable;
