import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';

export const DailyTransactionTable = (showFormHandler,actions) => {
 
  
  return [
    
    {
      title: 'Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.date}</span>;
      },
    },
   
    {
        title: 'Input Cost',
        align:'center',
        val:"inputcost",
        render: rowData => { 
          return   ( 
             <span onClick={showFormHandler(rowData,actions[0])} style={{ marginLeft: '5px',
          color:"blue",cursor:"pointer" }} >{rowData.inputcost}</span>)
       } }, 
       {
        title: 'Sales Value',
        align:'center',
        val:"inputcost",
        render: rowData => { 
          return   ( 
             <span onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
          color:"blue",cursor:"pointer" }} >{rowData.salesvalue}</span>)
       } }, 
    
    
   
    ];
  };
  
  export default DailyTransactionTable;
  