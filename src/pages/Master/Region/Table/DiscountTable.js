import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const DiscountTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Machine',
      align:'center',
      render: rowData => {
        return <span>{rowData.machine}</span>;
      
      },
    }, {
      title: 'Fright',
      align:'center',
      render: rowData => {
        return <span>{rowData.freight}</span>;
      },
    }, {
      title: 'Fright Rebate Per MT',
      align:'center',
      render: rowData => {
        return <span>{rowData.freightRebate}</span>;
      },
    },
    {
        title: 'CD Days',
        align:'center',
        render: rowData => {
          return <span>{rowData.cdDays}</span>;
        },
      },
   
      {
        title: 'Deckle Size Range From',
        align:'center',
        render: rowData => {
          return <span>{rowData.deckleSizeRangeFrom}</span>;
        },
      },
      {
        title: 'Deckle Size Range To',
        align:'center',
        render: rowData => {
          return <span>{rowData.deckleSizeRangeTo}</span>;
        },
      },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
        },
      }
  ];
};


export default DiscountTable

