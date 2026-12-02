import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const FGStockTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'Grade',
      align:'left',
      render: rowData => {
        return <span>{rowData.grade}</span>;
      },
    },
    {
      title: 'GSM',
      align:'left',
      render: rowData => {
        return <span>{rowData.gsm}</span>;
      },
    },
    {
      title: 'Reel Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.reelnumber}</span>;
      },
    },
    {
      title: 'Available Ream Count',
      align:'left',
      render: rowData => {
        return <span>{rowData.availablereamcount}</span>;
      },
    },
    {
      title: 'Balance Ream Count',
      align:'left',
      render: rowData => {
        return <span>{rowData.balancereamcount}</span>;
      },
    },
    {
      title: 'Status',
      align:'left',
      render: rowData => {
        return <span>{rowData.status}</span>;
      },
    },
   
    {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaEdit>
      },
    },
      
    
   
   
      
    ];
  };
  
  export default FGStockTable;
  