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
import { FaFileImport } from 'react-icons/fa';


// This is the table constant/settings which needed to render table elements

export const InwardTable = (showFormHandler,handleEdit,actions,handleChange,storeOptions) => {
  
  return [
    /* {
      title: 'Item Names',
      align:'center',
      render: rowData => {
        return <span>{rowData.material?.materialName}</span>;
      },
    }, {
      title: 'Due Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.dueDate}</span>;
      },
    },
    {
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{rowData.unitPrice}</span>;
      },
    },{
      title: 'GRN QTY',
      align:'center',
      render: rowData => {
        return <span>{rowData.poQty}</span>;
      },
    },,{
      title: 'Expected Qty',
      align:'center',
      render: rowData => {
        let nameRow = `expected${rowData.materialRequestId}`
         return  (
      <Form.Group key="expecQty">
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={Number(rowData.expecQty).toLocaleString}
          onChange={(e) => handleChange("expecQty", e.target.value, rowData)}
          onBlur={(e) => handleEdit("expecQty", e.target.value, rowData)}
          style={{ minWidth: '80px' }}
        ></Form.Control>
      </Form.Group>
      )
      }
    },  {
      title: 'Disc Perc(%)',
      align:'center',
      render: rowData => {
        return <span>{rowData.discPerc}</span>;
      },
    },   {
      title: 'Disc Price',
      align:'center',
      render: rowData => {
        return <span>{rowData.discPrice}</span>;
      },
    }, {
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData?.material?.uomDetails?.uomName }</span>;
      
      },
    },{
      title: 'Gst (%)',
      align:'center',
      render: rowData => {
        return <span>{rowData.gst}</span>;
      },
    }, */{
      title: 'Item Names',
      align:'center',
      render: rowData => {
        return <span>{rowData.poItems.material?.materialName}</span>;
      },
    }, {
      title: 'Due Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.poItems.dueDate}</span>;
      },
    },
    {
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{rowData.poItems.unitPrice}</span>;
      },
    },{
      title: 'PO Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.poItems.poQty}</span>;
      },
    },{
      title: 'GRN Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.receivedQty}</span>;
      },
    },{
      title: 'Store',
      align:'center',
      render: rowData => {
        let nameRow = `store${rowData.materialRequestId}`
        return  (
          <span><Form.Group key="store">
          <Form.Select
            id={nameRow}
            defaultValue={rowData.store}
            onChange={(e) => handleEdit("store", e.target.value, rowData)}
            style={{ minWidth: '65px' }}
          >
            {storeOptions.map(({ value, label }, index) => (
              <option value={value}>{label}</option>
            ))}
          </Form.Select>
        </Form.Group></span>
      )
      }
      
    },
   /*  {
      title: 'Gst',
      align:'center',
      render: rowData => {
        return (<span>{Number(rowData.gstAmt).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>);
      },
    },
    {
      title: 'Amount',
      align:'center',
      render: rowData => {
        return (
        <span>{Number(rowData.amount).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>);
      },
    }, */
    {
        title: 'Inward',
        align:'center',
        render: rowData => {
          return <FaFileImport style={{cursor:"pointer"}} onClick={showFormHandler(rowData, "delete")}></FaFileImport>
        },
      }
  ]
};

export default InwardTable ;