import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';

export const ProductionPlanTable = (showFormHandler,actions) => {
 
  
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
      title: 'MA Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.manumber}</span>;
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
        return <span>{rowData.gsn}</span>;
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
      title: 'Edit',
      align:'left',
      render: rowData => {
        return  <FaIcons.FaEdit  onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',cursor:"pointer"}}>
        </FaIcons.FaEdit>
    },
    },
      
      
    
   
   
    ];
  };
  
  export default ProductionPlanTable;
  