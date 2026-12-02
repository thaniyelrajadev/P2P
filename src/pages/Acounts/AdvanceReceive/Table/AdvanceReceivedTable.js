import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const AdvanceReceivedTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Customer Name',
      align: 'left',
      val:"receivedCustomerName",
      render: rowData => {
        return <span>{rowData.receivedCustomerName}</span>; 
      },
    },
    {
      title: 'Date',
      align: 'left',
      val:"receivedDate",
      render: rowData => {
        return <span>{rowData.receivedDate}</span>; 
      },
    },
    
    
    
    
    {
      title: 'Amount',
      align: 'center',
      val:"receivedAmount",
      render: rowData => { 
        return <span>{rowData.receivedAmount}</span>; 
      },
     
    },
    
      {
        title: 'Remarks',
        align: 'left',
        val:"receivedRemarks",
        render: rowData => { 
          return <span>{rowData.receivedRemarks}</span>; 
        },
       
      },
     
    
     ];
};



export default AdvanceReceivedTable;
