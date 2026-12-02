import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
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

export const SplitUpTable = (handleEdit,actions,selectedColumns) => {
  return [
    {
      title: 'Po Date',
      align:'center',
      render: rowData => {
        return (<span>{rowData.poDate}</span> );
      
      },
    },
    {
      title: 'Po No',
      align:'center',
      render: rowData => {
        return <span>{rowData.poNo}</span>;

      },
    },{
      title: 'Supplier Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.supplierName}</span>;
      },
    },{
      title: 'Po Quantity',
      align:'center',
      render: rowData => {
        return <span>{rowData.qty}</span>;
      },
    },{
        title: 'Po Status',
        align:'center',
        render: rowData => {
          return <span>{rowData.poStatus}</span>;
        },
      }
  ]
};


export default SplitUpTable