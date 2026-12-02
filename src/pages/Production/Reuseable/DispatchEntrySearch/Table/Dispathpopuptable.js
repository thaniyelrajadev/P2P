import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
// This is the table constant/settings which needed to render table elements

export const Dispathpopuptable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'MA Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.MAdate}</span>;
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
        title: 'Product Name',
        align:'left',
        render: rowData => {
          return <span>{rowData.productname}</span>;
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
        title: 'Dispath Quantity',
        align:'left',
        render: rowData => {
          return <span>{rowData.dispathquantity}</span>;
        },
      },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
        },
      },
      {
        title: 'Delete',
        align:'center',
        render: rowData => {
            return  <FaIcons.FaTrashAlt  onClick={showFormHandler(rowData,actions[2])} style={{ marginLeft: '5px',cursor:"pointer"}}>
            </FaIcons.FaTrashAlt>
        },
      },
     
  
    
   
   
      
    ];
  };
  
  export default Dispathpopuptable;
  