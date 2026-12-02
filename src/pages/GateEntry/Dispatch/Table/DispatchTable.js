import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { Button } from 'react-bootstrap';


export const DispatchTable = (showFormHandler,actions) => {
 
  return [
    {
      title: 'Unit',
      align:'center',
      render: rowData => { 
        return  <span>{rowData.unit.unitName}</span>;
     } },
     {
      title: 'Gate No',
      align:'center',
      render: rowData => { 
        return <span>{rowData.gate.gateName}</span>;
     } }, 
     {
      title: 'Date',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.entryDate}</span>;
     } },
     
     {
      title: 'Gate Entry Number',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.gateEntryNo}</span>;
     } },
    
     {
      title: 'Customer Name',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.customerName}</span>;
     } },
     
     {
      title: 'Destination',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.destination}</span>;
     } }, 
     
     {
      title: 'Transport',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.transportName}</span>;
     } },
   
    {
      title: 'Vehicel Number',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.vehicelNo}</span>;
     } }, 
     
     {
      title: 'Driver Name',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.driverName}</span>;
     } }, 
     
     {
      title: 'Mobile Number ',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.mobileNo}</span>;
     } }, 
    
       {
        title: 'Approval',
        align:'center',
        val:"approval",
        render: rowData => { 
          return   ( 
             <span onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
          color:"blue",cursor:"pointer" }} >{rowData.status}</span>)
       } }, 
       
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[5])}></FaIcons.FaEdit>
        },
      },

      {
        title: 'Print',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[9])}></FaIcons.FaPrint>
          </span> 
       } },

       {
        title: 'Uploade',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[6])}></FaIcons.FaUpload>
          </span> 
       } }, 

       {
        title: 'In Time',
        align:'center',
        render: rowData => { 
          return  <span onClick={showFormHandler(rowData,"inTime")}>  
          {rowData.inTime =="" || rowData.inTime == null ?
            <FaIcons.FaBusinessTime style={{cursor:"pointer"}} 
          ></FaIcons.FaBusinessTime> : rowData.inTime.substring(0, 16).replace('T', ' ')
          }</span> 
       } }, 
      
       {
        title: 'Out Time',
        align:'center',
        render: rowData => { 
          return  <span onClick={showFormHandler(rowData,"outTime")}>  
          {rowData.outTime =="" || rowData.outTime == null ?
            <FaIcons.FaBusinessTime style={{cursor:"pointer"}} 
          ></FaIcons.FaBusinessTime>  : rowData.outTime.substring(0, 16).replace('T', ' ')
          }</span> 
       } },
  ];
};


export default DispatchTable

