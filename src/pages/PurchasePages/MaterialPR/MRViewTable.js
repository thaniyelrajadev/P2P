import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const ProductTable = (showFormHandler,actions,departmentId) => {
  return [
    {
      title: 'Budget Name',
      align:'center',
      render: rowData => {
        return <span>{rowData?.budgetMaster?.budgetName}</span>;
      
      },
    }, 
    {
      title: 'User Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.user.userName}</span>;
      
      },
    },
    {
      title: 'Request No',
      align:'center',
      render: rowData => {
        return <span>{rowData.requestNo}</span>;
      },
    },{
      title: 'Unit',
      align:'center',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    }, {
      title: `Request Date`,
      align:'center',
      render: rowData => {
        return <span>{rowData.requestDate.split("-")[2]+"-"+rowData.requestDate.split("-")[1]+"-"+rowData.requestDate.split("-")[0]}</span>;
      },
    }, 
    {
      title: 'Department',
      align:'center',
      render: rowData => {
        return <span>{rowData.reqDepartment.departmentName}</span>;
      },
    },{
      title: 'Purpose',
      align:'center',
      render: rowData => {
        return <span>{rowData.purpose}</span>;
      },
    },{
      title: 'View Items',
      align:'center',
      render: rowData => {
        return (
          <> 
          <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[3])}></FaIcons.FaEye>
    
           </>)
      },
    },{
      title: 'Print PR',
      align:'center',
      render: rowData => {
        return (
        <>{
        <FaIcons.FaEye style={{cursor:"pointer"}} 
        onClick={showFormHandler(rowData,"viewPr")}></FaIcons.FaEye>
        }</>)
      },
    },
    {
      title: 'Upload Docs',
      align:'center',
      render: rowData => { 
        return  (
        <>{ <span>  <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"upload")}></FaIcons.FaUpload>
        </span> }</>)
     } }, {
      title: 'Status',
      align:'center',
      render: rowData => {
        return (
          <>   {rowData.status}
           </>)
      },
    },
      
  ];
};


export default ProductTable