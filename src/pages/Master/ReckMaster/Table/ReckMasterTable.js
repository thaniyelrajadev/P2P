import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const ReckMasterTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'Location',
      align:'left',
      render: rowData => {
        return <span>{rowData.location}</span>;
      },
    },
    {
      title: 'Rack Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.recknumber}</span>;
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
        title: 'Available',
        align:'left',
        render: rowData => {
          return <span>{rowData.available}</span>;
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
  
  export default ReckMasterTable;
  