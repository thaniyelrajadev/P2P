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

export const PORequestsTable = (handleEdit,isDefault,handleChange) => {
  
  return [
    {
      title: 'Item Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.materialName}</span>;
      
      },
    },{
      title: 'Service Description',
      align:'center',
      render: rowData => {
        return <span>{rowData.specification}</span>;
      
      },
    },{
      title: 'Request No',
      align:'center',
      render: rowData => {
        return <span>{rowData.purchaseRequest.requestNo}</span>;
      
      },
    },{
      title: 'Department',
      align:'center',
      render: rowData => {
        return <span>{rowData.purchaseRequest.department}</span>;
      
      },
    },{
      title: 'Request Person',
      align:'center',
      render: rowData => {
        return <span>{rowData.purchaseRequest.user.userName}</span>;
      
      },
    },
    {
      title: 'Quantity',
      align:'center',
      render: rowData => {
        let nameRow = `qty${rowData.materialQty}`
        return  (
          <span>
      {  <Form.Group key="producedQty">
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={rowData.poQty}
          // onChange={(e) => handleChange(e.target.value, rowData)}
          // onBlur={(e) => handleEdit(e.target.value, rowData)}
          // onChange={(e) => {
          //   let value = e.target.value;
      
          //   // Allow only numbers with up to 2 decimal places
          //   if (/^\d*\.?\d{0,2}$/.test(value)) {
          //     handleChange(value, rowData);
          //   }
          // }}
          // onBlur={(e) => {
          //   let value = parseFloat(e.target.value).toFixed(2); // Ensure 2 decimal places
          //   if (!isNaN(value)) {
          //     handleEdit(value, rowData);
          //   }
          // }}
          onChange={(e) => {
            let value = e.target.value;
      
            // Allow only numbers with up to 2 decimal places
            if (/^\d*\.?\d{0,2}$/.test(value)) {
             // const updatedValue = parseFloat(e.target.value).toFixed(2); 
             handleChange(value, rowData);
             handleEdit(value, rowData);
            }
          }}
        ></Form.Control>
      </Form.Group>
    }
    </span>
      )
      },
    },{
      title: 'Remaining Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.poInit}</span>;
      
      },
    },{
      title: 'Approved Qty',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span>{rowData.materialQty}</span>
      )
      }
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span>{rowData.uomDetails.uomName}</span>
      )
      }
    } ,{
      title: 'Gst Perc',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span>{rowData.material.gst}</span>
      )
      }
    }      
  ]
};

export default PORequestsTable ;