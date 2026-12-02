import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const AmendIndentTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Requset Date',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.requestDate}</span></>
        )
      },
    },{
        title: 'Amendment Date',
        align:'center',
        render: rowData => {
          return (
          <>
          <span>{rowData.amendedDate}</span></>
          )
        },
      },
    {
      title: 'Budget Name',
      align:'center',
      render: rowData => {
        return <span>{rowData?.budgetMaster?.budgetName}</span>;
      },
    },
    {
      title: 'Amended By',
      align:'center',
      render: rowData => {
        return <span>{rowData?.amendUser?.userName}</span>;
      },
    },
    {
      title: 'Net Amt',
      align:'left',
      render: rowData => {
        return <span>{rowData.totalIndentAmt}</span>;
      },
    },{
      title: 'Print PR',
      align:'center',
      render: rowData => {
        return (
        <>{
        <FaIcons.FaPrint style={{cursor:"pointer"}} 
        onClick={showFormHandler(rowData,"viewPr")}></FaIcons.FaPrint>
        }</>)
      },
    },
  ];
};


export default AmendIndentTable
