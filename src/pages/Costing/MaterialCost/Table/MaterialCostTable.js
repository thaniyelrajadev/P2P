import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';

export const MaterialCostTable = (showFormHandler,actions) => {
 
  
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
        title: 'Material Name',
        align:'left',
        render: rowData => {
          return <span>{rowData.materialname}</span>;
        },
      },
    {
      title: 'Quantity Price',
      align:'left',
      render: rowData => {
        return <span>{rowData.quantityprize}</span>;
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
      title: 'Edit',
      align:'left',
      render: rowData => {
        return  <FaIcons.FaEdit  onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',cursor:"pointer"}}>
        </FaIcons.FaEdit>
    },
    },
      
      
    
   
   
    ];
  };
  
  export default MaterialCostTable;
  