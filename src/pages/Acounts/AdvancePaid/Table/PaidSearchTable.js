import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const PaidSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Supplier Name',
      align: 'left',
      val:"paidSupplierName",
      render: rowData => {
        return <span>{rowData.paidSupplierName}</span>; 
      },
    },
    {
      title: 'Date',
      align: 'left',
      val:"paidDate",
      render: rowData => {
        return <span>{rowData.paidDate}</span>; 
      },
    },
    
    
    
    
    {
      title: 'Amount',
      align: 'center',
      val:"paidAmount",
      render: rowData => { 
        return <span>{rowData.paidAmount}</span>; 
      },
     
    },
    
      {
        title: 'Remarks',
        align: 'left',
        val:"paidRemarks",
        render: rowData => { 
          return <span>{rowData.paidRemarks}</span>; 
        },
       
      },
     
    
     ];
};



export default PaidSearchTable;
