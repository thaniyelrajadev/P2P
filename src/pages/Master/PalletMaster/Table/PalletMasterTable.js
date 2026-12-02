import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const PalletMasterTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'Pallet Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.palletnumber}</span>;
      },
    },
    {
      title: 'Make',
      align:'left',
      render: rowData => {
        return <span>{rowData.make}</span>;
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
  
  export default PalletMasterTable;
  