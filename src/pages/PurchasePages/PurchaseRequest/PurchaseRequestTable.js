import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

import { ImCross } from "react-icons/im"
// This is the table constant/settings which needed to render table elements

export const PurchaseRequestTable = (showFormHandler,actions, showIcons, showAdd) => {
  return [

    ...(showAdd ? [ {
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
      title: `Item Name`,
      align:'center',
      val:"material.materialName",
      render: rowData => {
         return <span>{rowData.material.materialName}</span>
      },
    },{
      title: `Specification`,
      align:'center',
      val:"material.materialName",
      render: rowData => {
         return <span>{rowData.specification}</span>
      },
    }, {
      title: `Item Category`,
      align:'center',
      val:"material.categoryDetails.categoryName",
      render: rowData => {
         return <span>{rowData?.material?.categoryDetails?.categoryName}</span>
      },
    },
    
    {
      title: 'Req No',
      align:'center',
      val:"purchaseRequest.requestNo",
      render: rowData => {
        return <span>{rowData.purchaseRequest.requestNo}</span>;
      },
    }, {
      title: `Req Date`,
      align:'center',
      val:"purchaseRequest.requestDate",
      render: rowData => {
       return <span>{ rowData.purchaseRequest.requestDate.split("-")[2]+"-"+rowData.purchaseRequest.requestDate.split("-")[1]+"-"+rowData.purchaseRequest.requestDate.split("-")[0]}</span>;
      },
    }, {
      title: `Unit`,
      align:'center',
      val:"purchaseRequest.unit",
      render: rowData => {
         return <span>{rowData.purchaseRequest.unit}</span>
      },
    },{
      title: `Capex`,
      align:'center',
      val:"costCenterDetails.costName",
      render: rowData => {
        return <span>{rowData.costCenterDetails.costName}</span>;
      },
    }, {
      title: `Priority`,
      align:'center',
      val:"purchaseRequest.priority",
      render: rowData => {
         return <span>{rowData.purchaseRequest.priority}</span>
      },
    },
   {
      title: 'User Name',
      align:'center',
      val:"purchaseRequest.user.userName",
      render: rowData => {
        return <span>{rowData.purchaseRequest.user.userName}</span>;
      
      },
    },
    {
      title: `Expected On`,
      align:'center',
      val:"expectedDate",
      render: rowData => {
        
        return <span>{rowData.expectedDate.split("-")[2]+"-"+rowData.expectedDate.split("-")[1]+"-"+rowData.expectedDate.split("-")[0]
      }</span>;
      },
    }, 
   {
      title: `Aprd Qty`,
      align:'center',
      val:"materialQty",
      render: rowData => {
         return <span>{rowData.materialQty}</span>
      },
    },{
      title: `Hod Remarks`,
      align:'center',
      val:"purchaseRequest.hodRemarks",
      render: rowData => {
         return <span>{rowData.purchaseRequest.hodRemarks}</span>
      },
    }, {
      title: `PO Generated`,
      align:'center',
      val:"oldPoQty",
      render: rowData => {
         return <span>{rowData.oldPoQty}</span>
      },
    },{
      title: `Remaining Qty`,
      align:'center',
      val:"remainingQty",
      render: rowData => {
         return <span>{rowData.remainingQty}</span>
      },
    },
    {
      title: 'Department',
      align:'center',
      val:"purchaseRequest.reqDepartment.departmentName",
      render: rowData => {
        return <span>{rowData.purchaseRequest.reqDepartment.departmentName}</span>;
      },
    },{
      title: 'Purpose',
      align:'center',
      val:"purchaseRequest.purpose",
      render: rowData => {
        return <span>{rowData.remarks}</span>;
      },
    },{title : 'Approved On',
    align:'center',
    val:"purchaseRequest.latestApprovalDate",  
    render: rowData => {
        return <span>{ rowData.purchaseRequest.latestApprovalDate.split("-")[2]+"-"+rowData.purchaseRequest.latestApprovalDate.split("-")[1]+"-"+rowData.purchaseRequest.latestApprovalDate.split("-")[0]}</span>;
      },


    },...(showIcons ? [ {
      title: 'View Docs',
      align:'center',
      render: rowData => { 
        return  (
        <>{ <span>  <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"upload")}></FaIcons.FaUpload>
        </span> }</>)
     } },{
      title: 'Amend Price', 
      align:'center',
      render: rowData => {
        return  <>{ rowData.oldPoQty > 0 ? <span style={{cursor:"not-allowed",color:"grey"}} /* onClick={showFormHandler(rowData,"AmendPrice")} */>{"Cannot Amend"}</span> : rowData.amendPrice > 0 ? <span /* onClick={showFormHandler(rowData,"AmendPrice")} */ style={{cursor:"not-allowed",color:"grey"}}>{rowData.amendPrice}</span> : <span style={{cursor:"pointer",color:"red"}} onClick={showFormHandler(rowData,"AmendPrice")}>{rowData.amendPrice}</span>
        }</>
       },
    },
    {
      title: 'Close Indent', 
      align:'center',
      render: rowData => {
        return  <>{<ImCross style={{cursor:"pointer",color:"red"}} onClick={showFormHandler(rowData,"closeForm")}></ImCross> 
        }</>
       },
    },]: [])
  ];
};


export default PurchaseRequestTable