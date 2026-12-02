import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const CreditSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Customer Name',
      align: 'left',
      val:"creditCustomerName",
      render: rowData => {
        return <span>{rowData.creditCustomerName}</span>; 
      },
    },
    {
      title: 'Date',
      align: 'left',
      val:"creditDate",
      render: rowData => {
        return <span>{rowData.creditDate}</span>; 
      },
    },
    
    
    
    
    {
      title: 'Amount',
      align: 'center',
      val:"creditAmount",
      render: rowData => { 
        return <span>{rowData.creditAmount}</span>; 
      },
     
    },
    {
        title: 'Ref',
        align: 'left',
        val:"creditRef",
        render: rowData => { 
          return <span>{rowData.creditRef}</span>; 
        },
       
      },
     
      {
        title: 'Remarks',
        align: 'left',
        val:"creditRemarks",
        render: rowData => { 
          return <span>{rowData.creditRemarks}</span>; 
        },
       
      },
     ];
};



export default CreditSearchTable;
