import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  // InputGroup,
  // FormControl
} from "react-bootstrap";
import { format, differenceInDays } from 'date-fns';
// This is the table constant/settings which needed to render table elements

export const ProdEditTable = (showFormHandler,handleEdit,actions) => {
 
  
  return [
   
    
    
      {
        title: 'Date',
        align:'center',
        render: rowData => {
          let nameRow = `dueDate${rowData.materialRequestId}`
          return <>{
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
        title: 'Productio Qty',
        align:'center',
        
        render: rowData => {
         // let nameRow = `unitPrice${rowData.materialRequestId}`
         let nameRow="stkQty"
          return  (
        <Form.Group key="Quantity">
          <Form.Control
            type="text"
            id={nameRow}
            name={nameRow}
            defaultValue={rowData.stkQty}
            onBlur={(e) => handleEdit("stkQty", e.target.value, rowData)}
          ></Form.Control>
        </Form.Group>
        )
        }
      },
//<span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"transfer")}>{rowData.stkQty}</span>
    
      {
        title: 'Remove',
        align:'center',
        render: rowData => {
          return <FaIcons.FaTrashAlt style={{cursor:"pointer"}} onClick={showFormHandler(rowData, "delete")}></FaIcons.FaTrashAlt>
        },
      }
    
      
    ];
  };
  
  export default ProdEditTable;
  