import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const DebitSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Supplier Name',
      align: 'left',
      val:"debitSupplierName",
      render: rowData => {
        return <span>{rowData.debitSupplierName}</span>; 
      },
    },
    {
      title: 'Date',
      align: 'left',
      val:"debitDate",
      render: rowData => {
        return <span>{rowData.debitDate}</span>; 
      },
    },
    
    
    
    
    {
      title: 'Amount',
      align: 'center',
      val:"debitAmount",
      render: rowData => { 
        return <span>{rowData.debitAmount}</span>; 
      },
     
    },
    {
        title: 'Ref',
        align: 'left',
        val:"debitRemarks",
        render: rowData => { 
          return <span>{rowData.debitRef}</span>; 
        },
       
      },
      {
        title: 'Remarks',
        align: 'left',
        val:"debitRemarks",
        render: rowData => { 
          return <span>{rowData.debitRemarks}</span>; 
        },
       
      },
     
    
     ];
};



export default DebitSearchTable;
