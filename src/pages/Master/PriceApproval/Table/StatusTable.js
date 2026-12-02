import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { format } from 'date-fns';
// This is the table constant/settings which needed to render table elements

export const StatusTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Approved By',
      align:'center',
      render: rowData => {
        return <span>{rowData.approverName}</span>;
      
      },
    },
    {
    title: 'Revised Date',
    align:'center',
    render: rowData => {
      const formattedRevisedDate = format(new Date(rowData.priceRevisedDate), 'dd-MM-yyyy');
          return <span>{formattedRevisedDate}</span>;
    
    },
  },  {
        title: 'Update On',
        align:'center',
        render: rowData => {
          // Format the date string
         // const formattedDate = format(new Date(rowData.updatedOn), 'dd-MM-yyyy HH:mm:ss.SSS');
            // const formattedDate = format(new Date(rowData.updatedOn), 'dd-MM-yyyy hh:mm:ss.SSS a');
       const formattedDate = format(new Date(rowData.updatedOn), 'dd-MM-yyyy hh:mm a');
         
         return <span>{formattedDate}</span>;
        
        },
      },
      {
        title: 'Remarks',
        align:'center',
        render: rowData => {
          return <span>{rowData.remarks}</span>;
        
        },
      },
  ];
};


export default StatusTable


