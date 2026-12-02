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


// This is the table constant/settings which needed to render table elements

export const PORequestsTable = (showFormHandler) => {
  
  return [
    {
      title: 'Item Name',
      align:'center',
      render: rowData => {
        return (<><span>{rowData.itemName}</span> <br></br>
        {rowData.specs != null && rowData.specs!="" && rowData.specs !=undefined &&
      <span>{`(${rowData.specs})`}</span>}</>);
      
      },
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span>{rowData.material.uomDetails.uomName}</span>
      )
      }
    },{
      title: 'Po Qty',
      align:'center',
      render: rowData => {
        let nameRow = `qty${rowData.materialQty}`
        return  (
          <span
    
      style={{ cursor: "pointer", color: "blue" }}
      onClick={showFormHandler(rowData, "prItems")}
    >{rowData.poQty}
   
    </span>
      )
      },
    },{
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span>{rowData.unitPrice}</span>
      )
      }
    },{
      title: 'Expected Date',
      align:'center',
      render: rowData => {
     
        return  (
          <span>{rowData.dueDate}</span>
      )
      }
    },{
      title: 'Total Amount',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span>{rowData.amount}</span>
      )
      }
    },
  ]
};

export default PORequestsTable ;