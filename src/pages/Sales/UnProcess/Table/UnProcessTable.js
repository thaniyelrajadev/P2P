import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa'
// This is the table constant/settings which needed to render table elements

export const UnProcessTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Customer Name',
      align:'left',
      val:"customerCode",
      render: rowData => {
        return <span>{rowData.customerCode}</span>;
      },
    },{
      title: 'Order No',
      align:'left',
      val:"orderNumber",
      render: rowData => {
        return <span>{rowData.orderNumber}</span>;
      
      },
    },
    {
        title: 'Order Date',
        align:'left',
        val:"orderDate",
        render: rowData => {
          return (
          
          <span>{rowData.orderDate}</span>
          )
        },
      },
    {
      title: 'Po No',
      align:'left',
      val:"pONumber",
      render: rowData => {
        return (
        
        <span>{rowData.poNumber}</span>
        )
      },
    },
    
    {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return  <FaIcons.FaEdit  onClick={showFormHandler(rowData,actions[0])} style={{ cursor:"pointer", }}>
        </FaIcons.FaEdit>
    },
      }, 
    
      
    ];
  };
  
  export default UnProcessTable;
  