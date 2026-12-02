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

export const GrnItemTable = (actions,showFormHandler) => {
  
  return [
    {
      title: 'GRN Number',
      align:'center',
      render: rowData => {
        return <span>{rowData?.grnEntry?.grnNumber}</span>;
      },
    },{
      title: 'Item Names',
      align:'center',
      render: rowData => {
        return <span>{rowData?.poItems?.material?.materialName}</span>;
      },
    },{
      title: 'UOM',
      align:'center',
      render: rowData => {
        return <span>{rowData?.poItems?.uomDetails?.uomName}</span>;
      },
    },{
      title: 'GRN QTY',
      align:'center',
      render: rowData => {
        return <span style={{color:"blue"}} onClick={showFormHandler(rowData, "poItem")}>{rowData.receivedQty}</span>;
      },
    },{
        title: 'Accepted Qty',
        align:'center',
        render: rowData => {
          return <span>{rowData.acceptedQty}</span>;
        },
      },{
        title: 'Rejected Qty',
        align:'center',
        render: rowData => {
          return <span>{rowData.rejectedQty}</span>;
        },
      },{
        title: `Status`,
        align:'center',
        render: rowData => {
          return <span>{rowData.grnStatus}</span>;
           
        },
      },
  ]
};

export default GrnItemTable ;
