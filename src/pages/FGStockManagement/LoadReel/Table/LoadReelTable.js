import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const LoadReelTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'center',
      render: rowData => {
        return <span>{rowData.unitName}</span>;
      },
    },
  
    {
      title: 'Type',
      align:'center',
      render: rowData => {
        return <span>{rowData.type}</span>;
      },
    },
    {
      title: 'Grade',
      align:'center',
      render: rowData => {
        return <span>{rowData.productMaster?.quality ?? ''}</span>;
      },
    },
    {
      title: 'GSM',
      align:'center',
      render: rowData => {
        return <span>{rowData.gsm}</span>;
      },
    },
    {
      title: 'Size A',
      align:'center',
      render: rowData => {
        return <span>{rowData.sizeA}</span>;
      },
    },
    
   
    {
      title: 'Weight',
      align:'center',
      render: rowData => {
        return <span>{rowData.weight}</span>;
      },
    },
    
     /*  {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"edit")}></FaIcons.FaEdit>
        },
      }, */
      
      
    
   
   
      
    ];
  };
  
  export default LoadReelTable;
  