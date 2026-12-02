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

export const PurchaseItemsTable = (handleEdit,deleteSelected,actions,selectedColumns, handleChange,setIsRowEditing) => {
  
  return [
    {
      title: 'Service Description',
      align:'center',
      render: rowData => {
        return <span>{rowData.specification}</span>;
      },
    },
    {
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.uomDetails.uomName}</span>;
      },
    },
    /* {
      title: 'Service Quantity',
      align:'center',
      render: rowData => {
        return <span>{rowData.reqQty}</span>;
      },
    }, */
    {
      title: 'Service Qty',
      align:'center',
      render: rowData => {
        
        let nameRow = `qty${rowData.materialRequestId}`
        return  (
          <span>
      {
       <Form.Group key={nameRow}>
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={rowData.reqQty}
         // onChange={(e) => handleChange("qty", e.target.value, rowData)}
         onFocus={() => setIsRowEditing(true)}
         onChange={(e) => {
          let value = e.target.value;
    
          // Allow only numbers with up to 2 decimal places
          if (/^\d*\.?\d{0,2}$/.test(value)) {
           // const updatedValue = parseFloat(e.target.value).toFixed(2); 
            handleChange("qty", value, rowData);
            handleEdit("update", value, rowData);
          }
        }}
        onBlur={(e) => {
          setIsRowEditing(false);
          
        }}
     
      //    onBlur={(e) => handleEdit("update", e.target.value, rowData)}
        ></Form.Control>
      </Form.Group>
      
    }
    </span>
      )
      },
    },/* {
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{Number(rowData.unitPrice).
          toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>;
      },
    }, */{
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        let nameRow = `unitPrice${rowData.materialRequestId}`
        return  (
      // <Form.Group key="producedQty">
      <Form.Group key={`${nameRow}`}> 
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={rowData.unitPrice}
         // onChange={(e) => handleChange("qty", e.target.value, rowData)}
         onFocus={() => setIsRowEditing(true)}
         onChange={(e) => {
          let value = e.target.value;
    
          // Allow only numbers with up to 2 decimal places
          if (/^\d*\.?\d{0,2}$/.test(value)) {
           // const updatedValue = parseFloat(e.target.value).toFixed(2); 
            handleChange("unitpriceQty", value, rowData);
            handleEdit("unitPriceUpdate", value, rowData);
          }
        }}
        onBlur={(e) => {
          setIsRowEditing(false);
          
        }}
        ></Form.Control>
      </Form.Group>
      )
      }
    },
    {
      title: 'Total Cost',
      align:'center',
      render: rowData => {
        return <span>{Number(rowData.totalCost).
          toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>;
      },  
    },
    {
      title: 'Service Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.expectedDate}</span>;
      },
    }, {
      title: 'Remarks',
      align:'center',
      render: rowData => {
        return <span>{rowData.remarks}</span>;
      },
    },
    {
      title: 'Remove',
      align:'center',
      render: rowData => {
        return <FiTrash2 style={{cursor:"pointer"}} onClick={deleteSelected("delete", 1, rowData)} /* onClick={handleEdit(rowData)} */></FiTrash2>
      },
    },
  ]

};

export default PurchaseItemsTable ;