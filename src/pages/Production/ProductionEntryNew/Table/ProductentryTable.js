import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const ProductentryTable = (showFormHandler,actions) => {
 
  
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
        return <span>{rowData.madate}</span>;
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
      title: 'M/C Qty',
      align:'left',
      render: rowData => {
        return <span>{rowData.mcqty}</span>;
      },
    },
    {
      title: 'RW Qty',
      align:'left',
      render: rowData => {
        return <span>{rowData.rwqty}</span>; 
      },
    },
    {
      title: 'SH Qty',
      align:'left',
      render: rowData => {
        return <span>{rowData.shqty}</span>;
      },
    },

    {
        title: 'FG Qty',
        align:'left',
        render:  rowData => {
          return <span>{rowData.fgqty}</span>;
        },
      },
      // {
      //   title: 'Rej Qty',
      //   align:'left',
      //   render: rowData => {
      //     return  <FaIcons.FaRebel  onClick={showFormHandler(rowData,actions[2])} style={{ marginLeft: '5px',cursor:"pointer"}}>
      //     </FaIcons.FaRebel>
      // },
      // },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaEdit>
        },
      },
      
      
    
   
   
      
    ];
  };
  
  export default ProductentryTable;
  