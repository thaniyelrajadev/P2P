import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  // InputGroup,
  // FormControl
} from "react-bootstrap";
import { ImCross } from "react-icons/im"

// This is the table constant/settings which needed to render table elements

export const ApprovedTable = (handleEdit,actions,showFormHandler) => {
  return [
    {
      title: 'Material  Name',
      align:'center',
      val:"material.materialName",
      render: rowData => {
        return (<><span>{rowData.material.materialName}</span> <br></br>
        {rowData.specification != null && rowData.specification!="" && rowData.specification !=undefined &&
      <span>{`(${rowData.specification})`}</span>}</>);
      
      },
    },{
      title: 'Purpose/Remarks',
      align:'center',
      val:"remarks",
      render: rowData => {
        return <span>{rowData.remarks}</span>;
      
      },
    },
    {
      title: 'Request Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.reqQty}</span>;

      },
    },{
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{Number((rowData.unitPrice).toFixed(2)).
          toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>;
      },
    },{
      title: 'Request Value',
      align:'center',
      render: rowData => {
        return <span>{Number((rowData.reqQty*rowData.unitPrice).toFixed(2)).
          toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>;
      },
    },
    {
      title: `Expected Date`,
      align:'center',
      render: rowData => {
        return <span>{rowData.expectedDate.split("-")[2]+"-"+rowData.expectedDate.split("-")[1]+"-"+rowData.expectedDate.split("-")[0]
      }</span>;
         
      },
    },{
      title: `Verified Qty`,
      align:'center',
      render: rowData => {
        return (
        <>{["Requested","Cancelled","Rejected"].includes(rowData.status) ?  
          <span>0</span>
        : <span>{rowData.verifiedQty}</span>}
        </>)
         
      },
    },{
      title: `Approved Qty`,
      align:'center',
      render: rowData => {
        return (
        <>{["Requested","Verified","Cancelled","Rejected"].includes(rowData.status) ?  
          <span>0</span>
        : <span>{rowData.materialQty}</span>}
        </>)
         
      },
    },{
      title: `Po Qty`,
      align:'center',
      render: rowData => {
        return <span>{Number(rowData.poQty) > 0 ?  <span
          style={{ cursor: "pointer", color: "blue" }}
          // onClick={(e)=>(showFormHandler(rowData, "FurnanceForm"))}
          onClick={showFormHandler(rowData,"FurnanceForm")}
        >{rowData.poQty}
        </span> : 0  }</span>;
         
      },
    },{
      title: 'GRN Qty',
      align:'center',
      render: rowData => {
        return <span style={{cursor:"pointer",color:"blue"}} 
        onClick={showFormHandler(rowData,"viewGrn")} /*  onClick={(e)=>(showFormHandler(rowData, "viewGrn"))} */>{rowData.grnQty}</span>;
      },
    },{
      title: `Status`,
      align:'center',
      render: rowData => {
        return <span>{["Closed","Cancelled","Rejected"].includes(rowData.status) ? `${rowData.status} by ${rowData?.closingUser?.personName} with Closing Remarks ${rowData.closingRemarks}` : rowData.status}</span>;
         
      },
    },{
      title: 'Cancel Indent', 
      align:'center',
      render: rowData => {
        return<> { ( rowData.poQty == rowData.materialQty || rowData.status == "Closed" || rowData.status == "Cancelled" || rowData.status == "Rejected" )  ?  <span><ImCross style={{cursor:"pointer",color:"grey"}}  ></ImCross> </span> : <span><ImCross style={{cursor:"pointer",color:"red"}} 
        onClick={showFormHandler(rowData,"close")} /* onClick={(e)=>(showFormHandler(rowData, "close"))} */ ></ImCross>  </span>

      }
        </>
      }
       }
  ]
};


export default ApprovedTable