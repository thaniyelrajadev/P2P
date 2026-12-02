import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const TransferSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Transfer Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.transferDate}</span>;
      
      },
    }, {
      title: 'Type',
      align:'left',
      render: rowData => {
        return <span>{rowData.type}</span>;
      
      },
    },{
        title: 'Store Name',
        align:'left',
        render: rowData => {
          return <span>{rowData.storeName}</span>;
        },
      },{
      title: 'Remarks',
      align:'left',
      render: rowData => {
        return <span>{rowData.transferRemarks}</span>;
      },
    },{
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
        },
      }
  ];
};


export default TransferSearchTable