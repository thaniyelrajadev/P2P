import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const OrderTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Request Date',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.storesRequest.requestDate}</span></>
        )
      },
    },
    {
      title: 'Store Request No',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.storesRequest.requestNo}</span></>
        )
      },
    }, {
      title: 'Department',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.storesRequest.department}</span></>
        )
      },
    },{
      title: 'Material Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.material.materialName}</span>;
      },
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.uom}</span>;
      },
    },
    {
      title: 'Requested Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.reqQty}</span>;
      },
    },{
      title: 'Approved Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.approvedQty}</span>;
      },
    },{
      title: 'Issued Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.issuedQty}</span>;
      },
    },
    
    
  ];
};


export default OrderTable