import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa'
// This is the table constant/settings which needed to render table elements

export const DispatchEntryTable = (showFormHandler,actions) => {
  
  return [
    {
      title: 'Unit',
      align:'left',
      //val:"productQuantity",
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'Dispatch Date',
      align:'left',
      //val:"productQuantity",
      render: rowData => {
        return <span>{rowData.dispatchDate}</span>;
      },
    },
    {
      title: 'Company',
      align:'left',
      //val:"productQuantity",
      render: rowData => {
        return <span>{rowData.company}</span>;
      },
    },
   
   
    {
      title: 'Dispath Number',
      align:'left',
      //val:"productQuantity",
      render: rowData => {
        return <span>{rowData.ordNumber}</span>;
      },
    },
    // {
    //   title: 'Product Name',
    //   align:'left',
    //   //val:"gsm",
    //   render: rowData => {
    //     return <span>{rowData.productName }</span>;
      
    //   },
    // },
    // {
    //   title: (
    //     <>
    //        GSM
    //     </>
    //   ),
    //   align:'center',
      
    //   render: rowData => {
    //     return (
        
    //     <> <span
    //     onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
    //       color:"blue",cursor:"pointer" }}>{rowData.gsm}</span> </>
    //     )
    //   },
    // },
 
    // {
    //   title: (
    //     <>
    //      SZ A
    //     </>
    //   ),
    //   align:'center',
      
    //   render: rowData => {
    //     return (
        
    //     <> <span
    //     onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
    //       color:"blue",cursor:"pointer" }}>{rowData.sizeA}</span></>
    //     )
    //   },
    // },
    // {
    //   title: (
    //     <>
    //      SZ B
    //     </>
    //   ),
    //   align:'center',
      
    //   render: rowData => {
    //     return (
        
    //     <> <span
    //     onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
    //     color:"blue",cursor:"pointer" }}>{rowData.sizeB}</span></> )
    //   },
    // },
    // {
    //   title: 'Ord Qty',
    //   align:'center',
      
    //   render: rowData => {
    //     return (
        
    //     <span>{rowData.orderQty}</span>
    //     )
    //   },
    // },
    // {
    //   title: 'Dispatch Qty',
    //   align:'center',
      
    //   render: rowData => {
    //     return (
        
    //     <span  onClick={showFormHandler(rowData,"fgqty")}>{rowData.fgQty}</span>
    //     )
    //   },
    // },
    {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2])}></FaIcons.FaEdit>
      },
    },
    ];
  };
  
  export default DispatchEntryTable;
  