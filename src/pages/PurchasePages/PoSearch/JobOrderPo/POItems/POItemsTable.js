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

export const POItemsTable = (showFormHandler,handleEdit,actions) => {
  
  return [
    {
      title: 'Item Name',
      align:'center',
      render: rowData => {
        return (
        <> 
        {rowData.specs === "" ? <span>{rowData.itemName}</span> 
    : <span>{rowData.itemName}({rowData.specs})</span>
          } 
          </>
      
      )
      }
    },
  {
      title: 'Specs',
      align:'center',
      render: rowData => {
        return <FiEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"EditEntry")}></FiEdit>
      },
    },{
      title: 'Due Date',
      align:'center',
      render: rowData => {
        let nameRow = `dueDate${rowData.materialRequestId}`
        return <>{rowData.dueDate === null || rowData.dueDate === "" ? "As Per Schedule" :
        <span><Form.Group key="producedQty">
        <Form.Control
          type="date"
          id={nameRow}
          name={nameRow}
          defaultValue={rowData.dueDate}
          onBlur={(e) => handleEdit("dueDate", e.target.value, rowData)}
        ></Form.Control>
      </Form.Group></span>}</>;
      
      },
    },
    {
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        let nameRow = `unitPrice${rowData.purchaseRequestId}`
        return  (
      <Form.Group key="producedQty">
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          defaultValue={rowData.unitPrice}
          onBlur={(e) => handleEdit("unitPrice", e.target.value, rowData)}
        ></Form.Control>
      </Form.Group>
      )
      }
    },
    {
      title: 'Quantity',
      align:'center',
      render: rowData => {
        let nameRow = `qty${rowData.purchaseRequestId}`
        return  (
          <span>
      {
        rowData.requests >1  ? 
        <span
        style={{ cursor: "pointer", color: "blue" }}
        onClick={showFormHandler(rowData, "FurnanceForm")}
      >{rowData.poQty}
      </span>
       :
       <Form.Group key="producedQty">
       <Form.Control
         type="text"
         id={nameRow}
         name={nameRow}
         defaultValue={rowData.poQty}
         onBlur={(e) => handleEdit("qty", e.target.value, rowData)}
       ></Form.Control>
     </Form.Group>
    }
    </span>
      )
      },
    },{
      title: 'Projects',
      align:'center',
      render: rowData => {
        return <span>{rowData.costCenter}</span>;
      
      },
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.uom}</span>;
      
      },
    },
    {
      title: 'Gst Percentage',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span><Form.Group key="gst">
          <Form.Select
            id={nameRow}
            defaultValue={rowData.gst}
            onChange={(e) => handleEdit("gst", e.target.value, rowData)}
          >
            {[
        { value: 0, label: "0" },       
        { value: 5, label: "5" },
        { value: 12, label: "12" }, 
        { value: 18, label: "18" },       
        { value: 28, label: "28" },
      ].map(({ value, label }, index) => (
              <option value={value}>{label}</option>
            ))}
          </Form.Select>
        </Form.Group></span>
      )
      }
      
    },{
      title: 'Gst',
      align:'center',
      render: rowData => {
        return (<span>{rowData.gstAmt}</span>);
      },
    },
    {
      title: 'Amount',
      align:'center',
      render: rowData => {
        return (
        <span>{rowData.amount}</span>);
      },
    },
    
    {
        title: 'Remove',
        align:'center',
        render: rowData => {
          return <FiTrash2 style={{cursor:"pointer"}} onClick={showFormHandler(rowData, "delete")}></FiTrash2>
        },
      }
  ]
};

export default POItemsTable ;