import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { Button } from 'react-bootstrap';



export const RGPTable = (showFormHandler,actions) => {
 
  return [
    {
      title: 'Unit',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.unit.unitName}</span>;
     } },
     {
      title: 'Gate No',
      align:'center',
      render: rowData => { 
        return <span>{rowData.gate.gateName}</span>;
     } }, 
     {
      title: 'Date ',
      align:'center',
      render: rowData => {
        return <span>{rowData.entryDate}</span>;
      },
    }, {
      title: 'Gate Entry Number',
      align:'center',
      render: rowData => {
        return <span>{rowData.gateEntryNo}</span>;
      },
    },

    {
      title: 'Type',
      align:'center',
      render: rowData => {
        return <span>{rowData.rgpType.categoryName}</span>;
      },
    },

    {
      title: 'Vendor',
      align:'center',
      render: rowData => {
        return <span>{rowData.vendorName}</span>;
      },
    }, {
      title: 'Contact Person',
      align:'center',
      render: rowData => {
        return <span>{rowData.vendorContactPerson}</span>;
      },
    },
   
      {
        title: 'Mobile Number',
        align:'center',
        render: rowData => {
          return <span>{rowData.mobileNo}</span>;
        },
      },
      
      {
        title: 'Department',
        align:'center',
        render: rowData => {
          return <span>{rowData.department}</span>;
        },
      },
      
      {
        title: 'Approval',
        align:'center',
        render: rowData => {
          return  ( 
            <span onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
         color:"blue",cursor:"pointer" }}
           >{rowData.status}</span>)
        },
      },
      
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[5])}></FaIcons.FaEdit>
        },
      },
      
      {
        title: 'Material Item',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaAcquisitionsIncorporated style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[4])}></FaIcons.FaAcquisitionsIncorporated>
          </span> 
       } }, 
       
       {
        title: 'Uploaded',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[6])}></FaIcons.FaUpload>
          </span> 
       } }, 
    
      {
        title: 'Ruturn Date',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaOutdent style={{cursor:"pointer"}}onClick={showFormHandler(rowData,actions[2])}></FaIcons.FaOutdent>
          </span> 
       } },    
  ];
};


export default RGPTable;

