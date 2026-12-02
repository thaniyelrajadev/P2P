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

export const PurchaseItemsTable = (handleEdit,deleteSelected,actions,selectedColumns) => {
  
  return [
    {
      title: 'Material Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.materialName}</span>;
      },
    },
    {
      title: 'Quantity',
      align:'center',
      render: rowData => {
        let nameRow = `qty${rowData.materialRequestId}`
        return  (
          <span>
      {
       <Form.Group key="producedQty">
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          defaultValue={rowData.reqQty}
          onBlur={(e) => handleEdit("update", e.target.value, rowData)}
        ></Form.Control>
      </Form.Group>
      
    }
    </span>
      )
      },
    },
    {
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.uom}</span>;
      },
    },
    {
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.lastPurchasePrice}</span>;
      },
    },
    {
      title: 'Total Cost',
      align:'center',
      render: rowData => {
        return <span>{rowData.totalCost}</span>;
      },  
    },
    {
      title: 'Remove',
      align:'center',
      render: rowData => {
        return <FiTrash2 style={{cursor:"pointer"}} onClick={deleteSelected("delete", 1, rowData)}></FiTrash2>
      },
    },
  ]

};

export default PurchaseItemsTable ;