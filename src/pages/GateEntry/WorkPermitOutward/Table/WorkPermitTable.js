import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { Button } from 'react-bootstrap';


export const WorkPermitTable = (showFormHandler,actions) => {
 
  return [
    {
      title: 'Gate Entry No',
      align:'center',
      render: rowData => { 
        return <span>{rowData.gateEntryNo}</span>;
     } }, {
      title: 'Entry Gate',
      align:'center',
      render: rowData => { 
        return <span>{rowData.gate.gateName}</span>;
     } },
   
   
   {
        title: 'Entry Date',
        align:'center',
        render: rowData => { 
          return <span>{rowData.entryDate}</span>;
       } },
       {
        title: 'Inward Time',
        align:'center',
        render: rowData => { 
          return <span>{rowData.inwardDateTime}</span>;
       } },
    {
        title: 'Vendor Name',
        align:'center',
        render: rowData => { 
          return <span>{rowData.workPermit.vendorName}</span>;
       } },
       
       {
        title: 'Department',
        align:'center',
        render: rowData => { 
          return <span>{rowData.workPermit.department}</span>; 
       } },
       {
        title: 'Location',
        align:'center',
        render: rowData => { 
          return <span>{rowData.workPermit.locationOfWork}</span>;
       } }, {
        title: 'Persons Entered',
        align:'center',
        render: rowData => { 
          return <span>{rowData.noOfPersons}</span>;
       } }, {
        title: 'Persons Exited',
        align:'center',
        render: rowData => { 
          return <span>{rowData.outPersons}</span>;
       } },
       
       {
        title: 'Outward Entry',
        align:'center',
        render: rowData => {
          return <FaIcons.FaMars style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"checkList")}></FaIcons.FaMars>
        },
      }
  ];
};


export default WorkPermitTable;

