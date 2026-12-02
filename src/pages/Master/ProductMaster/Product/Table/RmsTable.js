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
} from "react-bootstrap"
// This is the table constant/settings which needed to render table elements

export const RmsTable = (showFormHandler, actions) => {
  return [
    {
        title: 'RM Name',
        align: 'center',
        render: rowData => {
          return <span>{rowData.rmName}</span>;
        },
      },
   
    ,
    {
      title: "QTY",
      align: "center",
      render: rowData => {
        return <span>{rowData.quantity}</span>;
      },
    },
    {
      title: "UOM",
      align: "center",
      render: rowData => {
        return <span>{rowData.uom}</span>;
      },
    }
  ];
};


export default RmsTable

