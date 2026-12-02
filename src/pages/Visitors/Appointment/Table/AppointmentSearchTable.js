import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const AppointmentSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Host Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData.hostname}</span>; 
      },
    },
    {
      title: 'Department',
      align: 'center',
      render: rowData => {
        return <span>{rowData.department}</span>; 
      },
    },
   
    {
      title: 'Visitor Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData.visitorname}</span>; 
      },
    },
    {
      title: 'Company',
      align: 'center',
      render: rowData => { 
        return <span>{rowData.company}</span>; 
      },
    },
   
   
    
    {
      title: 'Phone',
      align: 'center',
      render: rowData => {
        return <span>{rowData.phone}</span>; 
      },
    },
   
    {
      title: 'Email',
      align: 'center',
      render: rowData => {
        return <span>{rowData.email}</span>; 
      },
    },
    {
      title: 'No.Persons',
      align: 'center',
      render: rowData => {
        return <span>{rowData.numberofperson}</span>; 
      },
    },
   
    {
      title: 'Type',
      align: 'center',
      render: rowData => {
        return <span>{rowData.visitortype}</span>; 
      },
    },
    
    
    {
      title: 'Food',
      align: 'center',
      render: rowData => {
        return <span>{rowData.foodrequired}</span>; 
      },
    },
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return <span>{rowData.status}</span>; 
      },
    },
    {
      title: 'In',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaSignInAlt style={{ cursor: "pointer" }}onClick={showFormHandler(rowData,"intime")}></FaIcons.FaSignInAlt>
      },
    },
    {
      title: 'Out',
      align: 'center',
      render: rowData => {
        return  <FaIcons.FaSignOutAlt style={{ cursor: "pointer" }} onClick={showFormHandler(rowData,"outtime")}></FaIcons.FaSignOutAlt>
 
      },
    },
    {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"edit")}></FaIcons.FaEdit>
      },
    },

     ];
};



export default AppointmentSearchTable;
