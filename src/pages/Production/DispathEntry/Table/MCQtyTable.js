import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';

// This is the table constant/settings which needed to render table elements

export const MCQtyTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Disaptch Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.date}</span>;
      },
    },
   
    {
      title: 'Disaptch Qty',
      align:'left',
      render: rowData => {
        return <span>{rowData.qty}</span>;
      },
    },
    
    {
      title: 'Edit',
      align:'left',
      render: rowData => {
        return  <FaIcons.FaEdit  onClick={showFormHandler(rowData,actions[0])} style={{ marginLeft: '5px',cursor:"pointer"}}>
        </FaIcons.FaEdit>
    },
    },
      
     
      
    
   
   
    ];
  };
  
  export default MCQtyTable;
  