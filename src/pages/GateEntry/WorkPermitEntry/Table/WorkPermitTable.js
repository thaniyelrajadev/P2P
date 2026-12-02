import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { Button } from 'react-bootstrap';


export const WorkPermitTable = (showFormHandler,actions) => {
 
  return [
   
    {
      title: 'Unit',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.unit.unitName}</span>;
     } },
   
    {
        title: 'Work Start Date',
        align:'center',
        render: rowData => { 
          return <span>{rowData.validFrom}</span>;
       } },
       {
        title: 'Work End Date',
        align:'center',
        render: rowData => { 
          return <span>{rowData.validTo}</span>;
       } },
    {
        title: 'Vendor Name',
        align:'center',
        render: rowData => { 
          return <span>{rowData.vendorName}</span>;
       } },
       
       {
        title: 'Department',
        align:'center',
        render: rowData => { 
          return <span>{rowData.department}</span>; 
       } },
       {
        title: 'Nature Of Work',
        align:'center',
        render: rowData => { 
          return <span>{rowData.natureOfWork}</span>;
       } },
       {
        title: 'Location',
        align:'center',
        render: rowData => { 
          return <span>{rowData.locationOfWork}</span>;
       } },
       {
        title: 'Contact Person',
        align:'center',
        render: rowData => { 
          return <span>{rowData.locationOfWork}</span>; 
       } },
       
       {
        title: 'Contact No',
        align:'center',
        render: rowData => { 
          return <span>{rowData.mobile}</span>;
       } },
       {
        title: 'Approve Check List',
        align:'center',
        render: rowData => {
          return <FaIcons.FaMars style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"checkList")}></FaIcons.FaMars>
        },
      },
       {
        title: 'Material Item',
        align:'center',
        render: rowData => {
          return <FaIcons.FaMars style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[7])}></FaIcons.FaMars>
        },
      }
  ];
};


export default WorkPermitTable;

