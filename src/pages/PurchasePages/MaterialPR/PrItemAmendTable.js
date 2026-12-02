import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { classes } from '../../../Components/CommonImports/CommonImports'
import { ImCross } from "react-icons/im"
// This is the table constant/settings which needed to render table elements

export const PrItemAmendTable = (showFormHandler,actions) => {
  return [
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
         return <span>{rowData.material.categoryDetails.categoryName}</span>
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
    },{title : 'Unit Price',
    align:'center',
    val:"unit Price",  
    render: rowData => {
      return  <>{  <span >{rowData.unitPrice}</span>
      }</>
     },
  },
    {
        title: 'Amend Price', 
        align:'center',
        render: rowData => {
          return  <>{  <span >{rowData.amendPrice}</span>
          }</>
         },
      },
    {
        title: 'Approve',
        align: 'center',
        render: rowData => {
          return (
            <>
              { <button style={{cursor:"pointer", color:"White"}}  onClick={showFormHandler(rowData,"AmendPrice")}
              className={classes.smallUpdateButton} >
                Approve
              </button>}
            </>
          );
        },
      }
  ];
};


export default PrItemAmendTable