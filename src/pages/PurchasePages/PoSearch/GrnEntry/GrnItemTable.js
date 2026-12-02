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

export const GrnItemTable = (showFormHandler,handleEdit,actions,handleChange) => {
  
  return [
  {
      title: 'Item Names',
      align:'center',
      render: rowData => {
        return <span>{rowData.material?.materialName}</span>;
      },
    }, {
      title: 'Specification',
      align:'center',
      render: rowData => {
        return <span>{rowData.specs}</span>;
      },
    }, 
   {
      title: 'Po Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.poQty}</span>;
      },
    },
   {
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData?.material?.uomDetails?.uomName }</span>;
      
      },
    },/* {
      title: 'Received Qty',
      align:'center',
      render: rowData => {
        return <span style={{color:"blue"}} onClick={showFormHandler(rowData, "ViewGrn")}>{rowData.receivedQty}</span>;
      },
    }, */{
      title: 'Received Qty',
      align:'center',
      render: rowData => {
        return <span /* style={{color:"blue"}} onClick={showFormHandler(rowData, "ViewGrn")} */>{rowData.receivedQty}</span>;
      },
    },
    {
      title: 'Grn Qty',
      align:'center',
      render: rowData => {
        let nameRow = `qty${rowData.poItemsId}`
        return  (
          <span>
      {
        
       <Form.Group key={rowData.poItemsId}>
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={rowData.grnQty}
          onChange={(e) => handleChange("qty", e.target.value, rowData)}
          // onBlur={(e) => handleEdit("qty", e.target.value, rowData)}
          style={{ minWidth: '80px' }}
        ></Form.Control>
      </Form.Group>
      
    }
    </span>
      )
      },
    }
   
  ]
};

export default GrnItemTable ;