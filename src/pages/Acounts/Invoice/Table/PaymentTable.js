import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const PaymentTable = (showFormHandler,actions) => {
  return [
   
    {
        title: "Voucher Date",
        align: 'left',
             render: rowData => {
          return <span>{rowData.paymentDate}</span>;
        },
      },{
        title: "Voucher No",
        align: 'left',
      
        render: rowData => {
          return <span>{rowData.voucherNo}</span>;
        },
      },
      {
        title: "Paid Amount",
        align: 'left',
       
        render: rowData => {
          return <span>{rowData.amtPaid}</span>;
        },
      },
      
      {
        title: "Voucher Remarks",
        align: 'center',
                render: rowData => {
          return <span>{rowData.voucherRemarks}</span>;
        },
      },
      {
        title: "Print",
        align: 'center',
        render: rowData => { 
          return  <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"view")}></FaIcons.FaEye>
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



export default PaymentTable;
