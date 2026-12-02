import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const AssignProductTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Unit Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.unitName}</span>;
      
      },
    }, 
   
  ];
};


export default AssignProductTable

