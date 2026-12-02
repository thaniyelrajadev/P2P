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
import { ImCross } from "react-icons/im"

// This is the table constant/settings which needed to render table elements

export const MovementTable = (showFormHandler) => {
  return [
    {
      title: 'Material  Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.materialName}</span>;
      
      },
    },{
      title: 'Quantity',
      align:'center',
      render: rowData => {
        return <span>{rowData.qty}</span>;
      
      },
    },
    {
      title: 'Date',
      align:'center',
      render: rowData => {
        return <span >{rowData.movementDate}</span>;
      },
    },{
      title: 'Updated By',
      align:'center',
      render: rowData => {
        return <span>{rowData.updatedByUser.email}</span>;
      
      },
    },{
      title: 'Delete',
      align:'center',
      render: rowData => {
        return <FaIcons.FaTrashAlt style={{cursor:"pointer"}} onClick={showFormHandler(rowData, "delete")}></FaIcons.FaTrashAlt>
      },
    }
]
};


export default MovementTable
