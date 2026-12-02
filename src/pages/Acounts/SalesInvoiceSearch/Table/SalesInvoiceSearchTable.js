import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const SalesInvoiceSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Supplier Name',
      align: 'left',
      val:"supplierName",
      render: rowData => {
        return <span>{rowData.supplierName}</span>; 
      },
    },
    {
      title: 'Invoice Date',
      align: 'left',
      val:"invoiceData",
      render: rowData => {
        return <span>{rowData.invoiceData}</span>; 
      },
    },
    
    
    {
      title: 'Invoice No',
      align: 'left',
      val:"invoiceNo",
      render: rowData => {
        return <span>{rowData.invoiceNo}</span>; 
      },
    },
    
    {
      title: 'Invoice Amount',
      align: 'center',
      val:"invoiceAmount",
      render: rowData => { 
        return <span>{rowData.invoiceAmount}</span>; 
      },
     
    },
    {
        title: 'Gross',
        align: 'center',
        val:"invoiceGross",
        render: rowData => { 
          return <span>{rowData.invoiceGross}</span>; 
        },
       
      },
      {
        title: 'Gst',
        align: 'center',
        val:"invoiceGst",
        render: rowData => { 
          return <span>{rowData.invoiceGst}</span>; 
        },
       
      },
      {
        title: 'paid',
        align: 'center',
        val:"invoicePaid",
        render: rowData => { 
          return <span>{rowData.invoicePaid}</span>; 
        },
       
      },
      {
        title: 'Balance',
        align: 'center',
        val:"invoiceBalance",
        render: rowData => { 
          return <span>{rowData.invoiceBalance}</span>; 
        },
       
      },
      {
        title: 'Due Date',
        align: 'center',
        val:"invoiceDueDate",
        render: rowData => { 
          return <span>{rowData.invoiceDueDate}</span>; 
        },
       
      },
      {
        title: 'Status',
        align:'center',
        render: rowData => {
          return (
            <> {["Fully Paid"].includes(`${rowData.invoiceStatus}`) ? <span>{rowData.invoiceStatus}</span> :<span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"statusUpdate")}>{rowData.invoiceStatus}</span>}
             </>)
          
        },
      },
    
   
    {
        title: 'Payment',
        align: 'center',
        val:"invoicePayment",
        render: rowData => { 
          return  <FaIcons.FaCashRegister style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"payment")}></FaIcons.FaCashRegister>
        },
       
      },
      {
        title: 'Upload',
        align:'center',
        render: rowData => {
          return  <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"upload")}></FaIcons.FaUpload>
          
        },
      },
      {
        title: 'Approval',
        align: 'center',
        val:"invoiceApproval",
        render: rowData => { 
          return <span style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"approval")}>{rowData.invoiceApproval}</span>; 
        },
       
      },
      {
        title: "Print",
        align: 'center',
        render: rowData => { 
          return  <FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"print")}></FaIcons.FaPrint>
        },
      },
     ];
};



export default SalesInvoiceSearchTable;
