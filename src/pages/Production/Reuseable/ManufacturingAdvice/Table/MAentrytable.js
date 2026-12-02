import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
// This is the table constant/settings which needed to render table elements

export const MAentrytable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'Dispath Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.disDate}</span>;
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
        title: 'Customer Name',
        align:'left',
        render: rowData => {
          return <span>{rowData.customername}</span>;
        },
      },
      {
        title: 'Gsn',
        align:'left',
        render: rowData => {
          return <span>{rowData.gsn}</span>;
        },
      },
      {
        title: 'Size A',
        align:'left',
        render: rowData => {
          return <span>{rowData.sizeA}</span>;
        },
      },
      {
        title: 'Size B',
        align:'left',
        render: rowData => {
          return <span>{rowData.sizeB}</span>;
        },
      },
      {
        title: 'Available FG Quantity',
        align:'left',
        render: rowData => {
          return <span>{rowData.availableFGquantity}</span>;
        },
      },
      {
        title: 'Dispath Quantity',
        align:'left',
        render: rowData => {
          return <span>{rowData.dispathquantity}</span>;
  
        },
      },
     
  
    
   
   
      
    ];
  };
  
  export default MAentrytable;
  