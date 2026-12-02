import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const DashboardTable = (showFormHandler,actions) => {
  const getRowStyle = (rowData) => {
    const noOfDays = differenceInDays(new Date(), new Date(rowData.ccDate));
    let backgroundColor = '';
    if (noOfDays <= 0) {
      backgroundColor = 'green';
    } else {
      backgroundColor = 'red';
    }
    return {
      backgroundColor: backgroundColor,
      padding: "5px",
      display: "block",
      color: "white"
    };
  };
  
  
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
   {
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
           
          <span>
          {expecDate}</span>
          )
        },
      },
   
  
    
      {
        title: 'Product Name',
        align:'left',
        //val:"gsm",
        render: rowData => {
          return <span>{rowData.productName }</span>;
        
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
        title: 'FG Qty',
        align:'center',
        
        render: rowData => {
          return (
          
          <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"transfer")}>{rowData.stkQty}</span>
          )
        },
      },
      
      
    ];
  };
  
  export default DashboardTable;
  