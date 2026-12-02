import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const CcdTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Approved By',
      align:'center',
      render: rowData => {
        return <span>{rowData.approvedBy}</span>;
      
      },
    },  {
        title: 'Approved Date',
        align:'center',
        render: rowData => {
          return <span>{rowData.dateTime}</span>;
        
        },
      },
      {
        title: 'CC Date',
        align:'center',
        render: rowData => {
          return <span>{rowData.remarks}</span>;
        
        },
      },
  ];
};


export default CcdTable


