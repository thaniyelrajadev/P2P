import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const StockInwardTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Grn Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.inwardDate}</span>;
      
      },
    },
    {
      title: 'Grn Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.gateEntryNo}</span>;
      
      },
    }, {
      title: 'Po Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.poNumber}</span>;
      
      },
    },
    {
      title: 'Invoice No',
      align:'left',
      render: rowData => {
        return <span>{rowData.invoiceNo}</span>;
      
      },
    },
   {
      title: 'Invoice Value',
      align:'right',
      render: rowData => {
        return (
        <>
        <span>{rowData.invoiceValue}</span></>
        )
      },   
  }, {
    title: 'Vechicle No',
    align:'right',
    render: rowData => {
      return (
      <>
      <span>{rowData.vechicleNo}</span></>
      )
    },   
}, 	{
  title: 'Supplier Name',
  align:'right',
  render: rowData => {
    return (
    <>
    <span>{rowData.supplierName}</span></>
    )
  },   
},{
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
        },
      },
  ];
};


export default StockInwardTable