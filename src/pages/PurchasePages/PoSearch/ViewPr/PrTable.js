import React from 'react';
import {FiEdit,FiTrash2} from 'react-icons/fi'
import {BiRevision} from 'react-icons/bi'
import {FcApproval} from 'react-icons/fc'
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  // InputGroup,
  // FormControl
} from "react-bootstrap";
import * as FaIcons from 'react-icons/fa'

// This is the table constant/settings which needed to render table elements

export const PORequestsTable = (propsShowFormHandler,showFormHandler) => {
  
  return [
    {
      title: 'Item Name',
      align:'center',
      render: rowData => {
        return (<><span>{rowData.material.materialName}</span> <br></br>
        {rowData.specification != null && rowData.specification!="" && rowData.specification !=undefined &&
      <span>{`(${rowData.specification})`}</span>}</>);
      
      },
    }, {
      title: 'Unit',
      align:'center',
      render: rowData => {
        return <span>{rowData.purchaseRequest.unit}</span>;
      
      },
    },{
      title: 'Request No',
      align:'center',
      render: rowData => {
        let nameRow = `qty${rowData.materialQty}`
        return  (
          <span
    
      style={{ cursor: "pointer", color: "blue" }}
      onClick={propsShowFormHandler(rowData, "prDetails")}
    >{rowData.purchaseRequest.requestNo}
   
    </span>
      )
      },
    },{
      title: 'Department',
      align:'center',
      render: rowData => {
        return <span>{rowData.purchaseRequest.reqDepartment.departmentName}</span>;
      
      },
    },{
      title: 'Request Person',
      align:'center',
      render: rowData => {
        return <span>{rowData.purchaseRequest.user.userName}</span>;
      
      },
    },
    {
      title: 'Total Po Qty',
      align:'center',
      render: rowData => {
        let nameRow = `qty${rowData.materialQty}`
        return  (
          <span
    
      style={{ cursor: "pointer", color: "blue" }}
      onClick={propsShowFormHandler(rowData, "prPoItems")}
    >{rowData.totalPoQty}
   
    </span>
      )
      },
    },{
      title: 'Current Po Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.poQty}</span>;
      
      },
    },{
      title: 'Approved Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.materialQty}</span>;
      
      },
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span>{rowData.material.uomDetails.uomName}</span>
      )
      }},{
        title: 'Unit Price',
        align:'center',
        render: rowData => {
          let nameRow = `gst${rowData.purchaseRequestId}`
          return  (
            <span>{rowData.unitPrice}</span>
        )
          }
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
  ]
};

export default PORequestsTable ;