import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
// This is the table constant/settings which needed to render table elements

export const AdviceTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unitName}</span>;
      },
    },
    {
      title: 'Customer Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.customerName}</span>;
      },
    },

    /* {
      title: 'Pro Code',
      align:'left',
      
      render: rowData => {
        return <span
        onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
          color:"blue",cursor:"pointer" }}>{rowData.itemCode}</span>;
      },
    }, */{
      title: 'Order No',
      align:'center',
      
      render: rowData => {
        return <span>{rowData.orderNumber }</span>;
      
      },
    },
   
    {
        title: 'CC Date',
        align:'left',
        
        render: rowData => {
          const OrdDate = format(new Date(rowData.orderDate), 'dd-MM-yyyy');
          const expecDate = format(new Date(rowData.ccDate), 'dd-MM-yyyy');
          return (
           
          <span>{/* OrdDate} <br/> */}
          {expecDate}</span>
          )
        },
      },
      /*  {
        title: (
          <>
            Product <br/> GSM/SZ A/SZ B
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} >{rowData.productName}</span> <br />{rowData.gsm}/{rowData.sizeA}/{rowData.sizeB}</>
          )
        },
      },
    */
     
      {
        title: (
          <>
            Product
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} >{rowData.productName}</span></>
          )
        },
      },
   
      {
        title: (
          <>
             GSM
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} >{rowData.gsm}</span> </>
          )
        },
      },
   
      {
        title: (
          <>
           SZ A
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} >{rowData.sizeA}</span></>
          )
        },
      },
      {
        title: (
          <>
           SZ B
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} >{rowData.sizeB}</span></> )
        },
      },
      {
        title: 'Ord Qty',
        align:'center',
        
        render: rowData => {
          return (
          
          <span>{rowData.orderQty}</span>
          )
        },
      },
      {
        title: 'FG Qty',
        align:'center',
        
        render: rowData => {
          return (
          
          <span  onClick={showFormHandler(rowData,"transfer")}>{rowData.stkQty}</span>
          )
        },
      }
   
    
      
    ];
  };
  
  export default AdviceTable;
  