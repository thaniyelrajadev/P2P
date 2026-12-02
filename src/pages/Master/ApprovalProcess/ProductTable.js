import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const ProductTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Process Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.processName}</span>;
      
      },
    },
    {
      title: 'Process Type',
      align:'left',
      render: rowData => {
        return <span>{rowData.approvalType}</span>;
      },
    },
    {
      title: 'Description',
      align:'left',
      render: rowData => {
        return <span>{rowData.description}</span>;
      },
    },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"edit")}></FaIcons.FaEdit>
        },
      }
  ];
};


export default ProductTable