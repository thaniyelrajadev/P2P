import React from 'react';
import * as BsIcons from 'react-icons/bs'
import {FiEdit} from 'react-icons/fi'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements
export const PoTable = (showFormHandler) => {
  return [
    {
        title: 'Po Number',
        align:'center',
        render: rowData => {
          return <span>{rowData.poMaster.poNo}</span>;
        
        },
      },
      {
        title: 'Suppiler name',
        align:'center',
        render: rowData => {
          return <span>{rowData.poMaster.supplier.supplierName}</span>;
        
        },
      },
      {
        title: 'Po Amount',
        align:'center',
        render: rowData => {
          return <span>{rowData.poMaster.grossAmt}</span>;
        
        },
      },{
        title: 'Invoiced amount',
        align:'center',
        render: rowData => {
          return <span>{rowData.poMaster.invoicedAmt}</span>;
        
        },
      },
    {
      title: 'Remaining to be invoiced',
      align:'center',
      render: rowData => {
        return <span>{rowData.poMaster.grossAmt - rowData.poMaster.invoicedAmt}</span>;
      
      },
    },
   {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return <FiEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"edit")}></FiEdit>
      },
    }
  ]
};