import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import DailyFG from '../DailyFG';

export const DailyFGTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'Production Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.productiondate}</span>;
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
        title: 'Customer Name',
        align:'left',
        render: rowData => {
          return <span>{rowData.customername}</span>;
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
      title: 'Quantity',
      align:'left',
      render: rowData => {
        return <span>{rowData.quantity}</span>;
      },
    },
    {
      title: 'Unit Price',
      align:'left',
      render: rowData => {
        return <span>{rowData.unitprize}</span>;
      },
    },
    {
      title: 'Total Price',
      align:'left',
      render: rowData => {
        return <span>{rowData.totalprize}</span>;
      },
    },
    {
      title: 'Production Loss Percentage(7%)',
      align:'left',
      render: rowData => {
        return <span>{rowData.productionloss}</span>;
      },
    },
    {
      title: 'Stock Loss(4%)',
      align:'left',
      render: rowData => {
        return <span>{rowData.stockloss}</span>;
      },
    },
    {
      title: 'Mix(3%)',
      align:'left',
      render: rowData => {
        return <span>{rowData.mix}</span>;
      },
    },
    {
      title: 'Cash Discount',
      align:'left',
      render: rowData => {
        return <span>{rowData.cashdiscount}</span>;
      },
    },
    {
      title: 'Qty Discount',
      align:'left',
      render: rowData => {
        return <span>{rowData.qtydiscount}</span>;
      },
    },
    {
      title: 'Other Discount',
      align:'left',
      render: rowData => {
        return <span>{rowData.totalprize}</span>;
      },
    },
    {
      title: 'Final Price',
      align:'left',
      render: rowData => {
        return <span>{rowData.totalprize}</span>;
      },
    },
    {
      title: 'Edit',
      align:'left',
      render: rowData => {
        return  <FaIcons.FaEdit  onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',cursor:"pointer"}}>
        </FaIcons.FaEdit>
    },
    },
      
      
    
   
   
    ];
  };
  
  export default DailyFGTable