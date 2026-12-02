import React, { useState } from 'react';

const SalesApprovalTable = (showFormHandler,actions) => {
  return [
   
    {
        title: "Status",
        align: 'left',
        val: "invoiceStatus",
        render: rowData => {
          return <span>{rowData.invoiceStatus}</span>;
        },
      },
      {
        title: "Approval Remarks",
        align: 'left',
        val: "approvalRemarks",
        render: rowData => {
          return <span>{rowData.approvalRemarks}</span>;
        },
      },
      {
        title: "By",
        align: 'left',
        val: "preparedBy",
        render: rowData => {
          return <span>{rowData.preparedBy}</span>;
        },
      },
      {
        title: "Date",
        align: 'left',
        val: "schritanisedBy",
        render: rowData => {
          return <span>{rowData.schritanisedBy}</span>;
        },
      },
     
     
     ];
};



export default SalesApprovalTable;
