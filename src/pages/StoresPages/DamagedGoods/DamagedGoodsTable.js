import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const StockInwardTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Inward Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.inwardDate}</span>;
      
      },
    },
    {
      title: 'Material Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.material.materialName}</span>;
      
      },
    }, 
   {
      title: 'Inward Quantity',
      align:'right',
      render: rowData => {
        return (
        <>
        <span>{rowData.inwardQty}</span></>
        )
      },   
  },{
    title: 'Uom',
    align:'left',
    render: rowData => {
      return <span>{rowData.material.uom}</span>;
    
    },
  },{
    title: 'Damage Type',
    align:'left',
    render: rowData => {
      return <span>{rowData.damageType}</span>;
    
    },
  },{
    title: 'Reason For Damage',
    align:'left',
    render: rowData => {
      return <span>{rowData.remarks}</span>;
    
    },
  },{
    title: 'Approval Remarks',
    align:'left',
    render: rowData => {
      return <span>{rowData.approvalRemarks}</span>;
    
    },
  },{
    title: 'Status',
    align:'center',
    render: rowData => {
      return (
        <> {["Select","No"].includes(`${rowData.isApproved}`) ? <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"approvalForm")}>Approve Request</span> : <span>Approved</span>}
         </>)
    },
  },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
        },
      },
  ];
};


export default StockInwardTable