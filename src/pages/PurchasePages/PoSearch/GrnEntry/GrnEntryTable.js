import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const GrnEntryTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Received Date',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.receivedDate}</span></>
        )
      },
    },
    {
      title: 'Grn Number',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.grnNumber}</span></>
        )
      },
    },
    {
        title: 'Material Name',
        align:'center',
        render: rowData => {
          return (
          <>
          <span>{rowData.poItems.itemName}</span></>
          )
        },   
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.poItems.uomDetails.uomName}</span></>
        )
      },   
  },{
      title: 'Po Quantity',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.poItems.poQty}</span></>
        )
      },   
  },
    {
        title: 'Received Qty(till Date)',
        align:'center',
        render: rowData => {
          return (
          <>
          <span>{rowData.receivedTillDate}</span></>
          )
        },   
    },{
      title: 'Accepted Qty(till Date)',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.acceptedTillDate}</span></>
        )
      },   
  },
   
    {
        title: 'Inward Qty',
        align:'center',
        render: rowData => {
          return (
          <>
          <span>{rowData.receivedQty}</span></>
          )
        },
      },{
        title: 'Aceppted Qty',
        align:'center',
        render: rowData => {
          return (
          <>
          <span> {<span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"acceptedEdit")}>{rowData.acceptedQty}</span>}</span></>
          )
        },
      },
      {
        title: 'Balance Qty',
        align:'center',
        render: rowData => {
          return <span>{rowData.poItems.poQty-rowData.acceptedTillDate}</span>;
        
        },
      }   
  ];
};


export default GrnEntryTable