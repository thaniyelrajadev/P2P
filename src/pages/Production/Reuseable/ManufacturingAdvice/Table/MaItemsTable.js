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

export const ItemTable = (showFormHandler,handleEdit,actions) => {
 
  
  return [
   
    
    /* {
      title: 'Item Code',
      align:'left',
      
      render: rowData => {
        return <span
        onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
          color:"blue",cursor:"pointer" }}>{rowData.itemCode}</span>;
      },
    }, */{
      title: 'Order No',
      align:'center',
      
      render: rowData => {
        return <span>{rowData.orderNumber }</span>;
      
      },
    },
    {
      title: 'Customer Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.customerName}</span>;
      },
    },
   
    /* {
        title: 'CC Dt. From/CC Dt. To',
        align:'left',
        
        render: rowData => {
          const OrdDate = format(new Date(rowData.orderDate), 'dd-MM-yyyy');
          const expecDate = format(new Date(rowData.ccDate), 'dd-MM-yyyy');
          return (
           
          <span>{OrdDate} <br/>
          {expecDate}</span>
          )
        },
      }, */
      
      {
        title: (
          <>
            Product
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
            color:"blue",cursor:"pointer" }}>{rowData.productName}</span></>
          )
        },
      },
   
      {
        title: (
          <>
             GSM
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
            color:"blue",cursor:"pointer" }}>{rowData.gsm}</span> </>
          )
        },
      },
   
      {
        title: (
          <>
           SZ A
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
            color:"blue",cursor:"pointer" }}>{rowData.sizeA}</span></>
          )
        },
      },
      {
        title: (
          <>
           SZ B
          </>
        ),
        align:'center',
        
        render: rowData => {
          return (
          
          <> <span
          onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
          color:"blue",cursor:"pointer" }}>{rowData.sizeB}</span></> )
        },
      },
      {
        title: 'Ord Qty',
        align:'center',
        
        render: rowData => {
          return (
          
          <span>{rowData.orderQty}</span>
          )
        },
      },
      {
        title: 'Balanced Qty',
        align:'center',
        
        render: rowData => {
          return (
          
          <span>{rowData.balancedQty}</span>
          )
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
  
  export default ItemTable;
  