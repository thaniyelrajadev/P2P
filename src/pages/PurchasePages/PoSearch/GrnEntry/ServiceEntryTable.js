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

export const ServiceEntryTable = (handleEdit,actions) => {
  return [
    {
      title: 'Grn Number',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.grnNumber}</span></>
        )
      },   
  },{
        title: 'Service Name',
        align:'center',
        render: rowData => {
          return (
          <>
          <span>{rowData.poItems.itemName}</span></>
          )
        },   
    },{
      title: 'Po Quantity',
      align:'center',
      render: rowData => {
        return (
        <>
        <span>{rowData.poItems.poQty}</span></>
        )
      },   
  },{
    title: 'Due Date',
    align:'center',
    render: rowData => {
      return (
      <>
      <span>{rowData.poItems.dueDate}</span></>
      )
    },   
},
{
  title: 'Due Date',
  align:'center',
  render: rowData => {
    return (
    <>
    <span>{rowData.receivedDate}</span></>
    )
  },   
},{
    title: 'Service Status',
    align:'center',
    render: rowData => {
      return (
      <>
      <span>{rowData.grnStatus}</span></>
      )
    },   
},
       
  ];
};
export default ServiceEntryTable