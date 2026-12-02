import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { classes } from '../../../Components/CommonImports/CommonImports';

// This is the table constant/settings which needed to render table elements

export const ProductTable = (showFormHandler,actions,activityId) => {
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
      align:'left',
      val:"user.userName",
      render: rowData => {
        return <span>{rowData?.user?.userName}</span>;
      
      },
    },
    {
      title: 'Request No',
      align: 'center',
      render: rowData => {
        return (
          <>
            {rowData.amendVersion > 0 
              ? <span style={{cursor:"pointer", color:"blue"}} onClick={showFormHandler(rowData,"listAmend")}>{rowData.requestNo}</span> 
              : <span>{rowData.requestNo}</span>}
          </>
        );
      },
    },
    {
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
        return <span>{rowData?.reqDepartment?.departmentName}</span>;
      },
    },{
      title: 'Common Note',
      align:'center',
      render: rowData => {
        return <span>{rowData.purpose}</span>;
      },
    }, {
      title: 'Priority',
      align:'center',
      render: rowData => {
        return <span>{rowData.priority}</span>;
      },
    },...([165,163].includes(activityId) ?[{
      title: 'View Items',
      align:'center',
      render: rowData => {
        return (
          <> 
          <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[3])}></FaIcons.FaEye>
    
           </>)
      },
    },] : []),{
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
    ...([165,163].includes(activityId) ?[ {
      title: 'Upload Docs',
      align:'center',
      render: rowData => { 
        return (
          <>
            {["Requested"].includes(`${rowData.status}`)  ?<FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"upload")}></FaIcons.FaUpload>
              : <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"upload")} >
              
            </FaIcons.FaEye>}
          </>
        );
        // return  (
        // <>{ <span>  <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"upload")}></FaIcons.FaUpload>
        // </span> }</>)
     } }] : []),...([163].includes(activityId) ?[  {
      title: 'Status',
      align:'center',
      render: rowData => {
        return (
          <>   {["Requested","Verified"].includes(`${rowData.status}`) ?
            
            <span><span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[2])}>{`${rowData.status} `}</span> <br></br>{`on ${rowData.latestApprovalDate.split("-")[2]+"-"+rowData.latestApprovalDate.split("-")[1]+"-"+rowData.latestApprovalDate.split("-")[0]}`}</span> :
            <>{rowData.status}
            <br></br>
            
             {`on ${rowData.latestApprovalDate.split("-")[2]+"-"+rowData.latestApprovalDate.split("-")[1]+"-"+rowData.latestApprovalDate.split("-")[0]}`}</>
      }
           </>)
      },
    },] : [{
      title: 'Status',
      align:'center',
      render: rowData => {
        return (
          <>   {["newScreen"].includes(`${rowData.status}`) ?
            
            <span><span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[2])}>{`${rowData.status} `}</span> <br></br>{`on ${rowData.latestApprovalDate.split("-")[2]+"-"+rowData.latestApprovalDate.split("-")[1]+"-"+rowData.latestApprovalDate.split("-")[0]}`}</span> :
            <>{rowData.status}
            <br></br>
            
             {`on ${rowData.latestApprovalDate.split("-")[2]+"-"+rowData.latestApprovalDate.split("-")[1]+"-"+rowData.latestApprovalDate.split("-")[0]}`}</>
      }
           </>)
      },
    }]),
    ,...([165].includes(activityId) ?[  {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return (
            <> {["Requested","Draft_PR"].includes(`${rowData.status}`) ? <span><FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit></span> : <span>Cannot Edit</span>}
             </>) },
      },/* {
        title: 'Amendment',
        align: 'center',
        render: rowData => (
          <button className={classes.smallUpdateButton} onClick={showFormHandler(rowData,"amend")}>
    Amend
  </button>
  
        
        ),
      }, */ {
        title: 'Amendment',
        align: 'center',
        render: rowData => {
          return (
            <>
              {["Approved"].includes(`${rowData.status}`)  ?<button className={classes.smallUpdateButton} onClick={showFormHandler(rowData,"amend")}>
                Amend
              </button>
                : <button style={{cursor:"not-allowed", color:"gray"}} className={classes.smallUpdateButton} >
                Amend
              </button>}
            </>
          );
        },
      },{
        title: 'Cancel Indent', 
        align:'center',
        render: rowData => {
          return  <>{["Cancelled","PO_Partially_Generated","Rejected","Closed","Draft_PR"].includes(`${rowData.status}`) ? 
          <span style={{color:"gray"}} >{rowData.status == "Cancelled" ?  `Cancelled by ${rowData?.cancellingUser?.userName} with remarks ${rowData.cancelledRemarks}` : "Cannot Cancel" }</span>:
          <ImCross style={{cursor:"pointer",color:"red"}} onClick={showFormHandler(rowData,"cancelForm")}></ImCross> 
          }</>
         },
      },] : []),
  ];
};


export default ProductTable