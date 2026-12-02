import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';

// This is the table constant/settings which needed to render table elements

export const DispathEntryTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
   
    {
      title: 'Order Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.ordernumber}</span>;
      },
    },
    {
      title: 'Dealer Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.dealername}</span>;
      },
    },
    {
      title: 'Product',
      align:'left',
      render: rowData => {
        return <span>{rowData.product}</span>;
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
      title: 'Size A',
      align:'left',
      render: rowData => {
        return <span>{rowData.sizea}</span>;
      },
    },{
      title: 'Size B',
      align:'left',
      render: rowData => {
        return <span>{rowData.sizeb}</span>;
      },
    },
    {
      title: 'Order Qty',
      align:'left',
      render: rowData => {
        return <span>{rowData.orderqty}</span>;
      },
    },
    {
      title: 'machine Qty',
      align:'left',
      render: rowData => {
        return <span>{rowData.machineqty}</span>;
      },
    },

    {
      title: 'FG Stock Qty',
      align:'center',
      val:"mcqty",
      render: rowData => { 
        return   ( 
           <span onClick={showFormHandler(rowData,actions[0])} style={{ marginLeft: '5px',
        color:"blue",cursor:"pointer" }}
          >{rowData.mcqty}</span>)

     } }, 
    
   
      
     
      
    
   
   
    ];
  };
  
  export default DispathEntryTable;
  