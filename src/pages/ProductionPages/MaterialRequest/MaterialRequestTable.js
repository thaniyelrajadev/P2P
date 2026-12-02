import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const ProductTable = (showFormHandler,actions,departmentId) => {
  return [
    {
      title: 'User Name',
      align:'center',
      render: rowData => {
        return <span>{rowData?.user?.userName}</span>;
      
      },
    },
    {
      title: 'Request No',
      align:'center',
      render: rowData => {
        return <span>{rowData.requestNo}</span>;
      },
    }, {
      title: `Request Date`,
      align:'center',
      render: rowData => {
        return <span>{rowData.requestDate}</span>;
      },
    },
    {
      title: 'Department',
      align:'center',
      render: rowData => {
        return <span>{rowData?.reqDepartment?.departmentName}</span>;
      },
    },{
      title: 'Description',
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
      title: 'Status',
      align:'center',
      render: rowData => {
        return (
          <> {departmentId==="Foundry" ? ["Requested","Verified"].includes(`${rowData.status}`) ? 
          Number(localStorage.userId) === 19 || Number(localStorage.userId) === 18 ? <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[2])}>{rowData.status}</span> :
          <span><span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[3])}>{rowData.status}</span></span>
          : <span><span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[3])}>{rowData.status}</span></span>          
          : ["Requested","Verified"].includes(`${rowData.status}`) ? 
          <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[2])}>{rowData.status}</span> 
          : <span><span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[3])}>{rowData.status}</span></span>
          }
           </>)
      },
    },{
      title: 'Approval Remarks',
      align:'center',
      render: rowData => {
        return <span>{rowData.approvalRemarks}</span>;
      },
    },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return (
         <> {["Requested"].includes(`${rowData.status}`) ? <span><FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit></span> : <span>Cannot Edit</span>}
          </>)
        },
      },,
      {
        title: 'Print',
        align:'center',
        render: rowData => {
          return (
         <> {["Approved","Closed"].includes(`${rowData.status}`) ? <span><FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"print")}></FaIcons.FaEdit></span> : <span>Waiting For Approval</span>}
          </>)
        },
      },
  ];
};


export default ProductTable