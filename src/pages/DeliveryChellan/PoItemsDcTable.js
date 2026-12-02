import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const PoItemsDcTable = (showFormHandler,actions,activityId) => {
  return [
    ...([210,214].includes(activityId) ? [ {
        title: 'Add',
        align:'center',
        render: rowData => { 
          return  (
            <span>
          {rowData.isAlreadyChecked ? (<FaIcons.FaStopCircle  style={{cursor:"not-allowed", color:"grey"}} ></FaIcons.FaStopCircle >  ) : rowData.isChecked ? (<FaIcons.FaCheckCircle style={{cursor:"pointer", color:"green"}} onClick={showFormHandler(rowData,"remove")}></FaIcons.FaCheckCircle>  ) : ( <FaIcons.FaPlusCircle style={{cursor:"pointer", color:"blue"}} onClick={showFormHandler(rowData,"add")}></FaIcons.FaPlusCircle> 
          )}
        </span>
      );
    }
  },] :[]),
      {
        title: 'Po Date',
        align:'center',
        render: rowData => {
          return <span>{rowData.poMaster.poDate.split("-")[2]+"-"+rowData.poMaster.poDate.split("-")[1]+"-"+rowData.poMaster.poDate.split("-")[0]
        }</span>;
        
        },
      },{
        title: 'Po No',
        align:'center',
        render: rowData => {
          return <span>{rowData.poMaster.poNo}</span>;
        },
      }, {
        title: 'Supplier Name',
        align:'center',
        render: rowData => {
          return <span>{rowData.poMaster.supplier.supplierName}</span>;
        },
      },
      {
        title: 'Material Name',
        align:'center',
        render: rowData => {
          return <span>{rowData.itemName}</span>;
        
        },
      },{
        title: 'Uom',
        align:'center',
        render: rowData => {
          return <span>{rowData.uomDetails.uomName}</span>;
        
        },
      },{
        title: 'Unit Price',
        align:'center',
        render: rowData => {
          return <span>{rowData.unitPrice}</span>;
        
        },
      },{
        title: 'Total',
        align:'center',
        render: rowData => {
          return <span>{rowData.amount}</span>;
        
        },
      },
   {
        title: 'Po Quantity',
        align:'center',
        render: rowData => {
          return (
          <>
          <span>{rowData.poQty}</span></>
          )
        },   
    },
    {
      title: 'DC Qty',
      align:'center',
      render: rowData => {
        return (
        <>
        <span> {rowData.dcTotalQty}</span></>
        )
      },
      
    },{
      title: 'Status',
      align:'center',
      render: rowData => {
        return (
        <>
        <span> {["Created"].includes(rowData.status) ? rowData.poMaster.status : rowData.status}</span></>
        )
      },
    }
   
  ];
};


export default PoItemsDcTable
