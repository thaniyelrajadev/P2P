import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const InvoiceSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Conpany Name',
      align: 'left',
      val:"company.companyName",
      render: rowData => {
        return <span>{rowData.company ? rowData.company.companyName : ''}</span>; 
      },
    },
    {
      title: 'Supplier Name',
      align: 'left',
      val:"supplier.supplierName",
      render: rowData => {
        return <span>{rowData.supplier ? rowData.supplier.supplierName : ''}</span>; 
      },
    },
   
    {
      title: 'Invoice Date',
      align: 'left',
      val:"invoiceData",
      render: rowData => {
        return <span>{rowData.invoiceDate}</span>; 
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
      title: 'Invoice Net Amount',
      align: 'center',
      val:"invoiceAmount",
      render: rowData => { 
        return <span>{rowData.netAmt}</span>; 
      },
     
    },
    {
        title: 'Gross',
        align: 'center',
        val:"invoiceGross",
        render: rowData => { 
          return <span>{rowData.grossAmt}</span>; 
        },
       
      },
      {
        title: 'Gst',
        align: 'center',
        val:"invoiceGst",
        render: rowData => { 
          return <span>{rowData.intGst+rowData.centGst+rowData.stateGst}</span>; 
        },
       
      },
      {
        title: 'paid',
        align: 'center',
        val:"invoicePaid",
        render: rowData => { 
          return <span>{rowData.netAmt-rowData.tdsAmt-rowData.remainingAmt}</span>;  /* invoice amt - paid-tds */
        },
       
      },
      {
        title: 'TDS',
        align: 'center',
        val:"invoiceBalance",
        render: rowData => { 
          return <span>{rowData.tdsAmt}</span>; 
        },
       
      },
      {
        title: 'Balance',
        align: 'center',
        val:"invoiceBalance",
        render: rowData => { 
          return <span>{rowData.remainingAmt}</span>; 
        },
       
      },
      
      {
        title: 'Due Date',
        align: 'center',
        val:"invoiceDueDate",
        render: rowData => { 
          return <span>{rowData.dueDate}</span>; 
        },
       
      },
      {
        title: 'Approval',
        align: 'center',
        val:"invoiceApproval",
        render: rowData => { 
          return <span style={{cursor:"pointer",color:"blue"}}  onClick={showFormHandler(rowData,"approval")}>{rowData.status}</span>; 
        },
       
      },
      {
        title: 'Payment',
        align: 'center',
        render: rowData => { 
          return (
            <> 
              {["Yet_To_Approval"].includes(`${rowData.status}`) ? 
                <FaIcons.FaCashRegister style={{cursor: "pointer",color:"grey"}} /> :  
                <FaIcons.FaCashRegister style={{cursor: "pointer"}} onClick={showFormHandler(rowData,actions[2])} />
              }
            </>
          );
        },
      }
,      
      {
        title: 'Upload',
        align:'center',
        render: rowData => {
          return  <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"upload")}></FaIcons.FaUpload>
          
        },
      },
     
      {
        title: 'Edit',
        align: 'center',
        
        render: rowData => { 
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
        },
       
      },
    
      {
        title: 'Cancel',
        align:'center',
        render: rowData => {
          return (
            <> {["Paid"].includes(`${rowData.status}`) ? <span>{rowData.status}</span> :<span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"statusUpdate")}>Cancel</span>}
             </>)
          
        },
      },
    
   
   
      
     ];
};



export default InvoiceSearchTable;
