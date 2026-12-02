import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

export const Couriertable= (showFormHandler,actions) => {
  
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
      title: 'Reference Number',
      align:'center',
    
      render: rowData => { 
        return <span>{rowData.gateEntryNo}</span>;

     } },
   
    {
        title: 'Date',
        align:'center',
   
        render: rowData => { 
          return <span>{rowData.entryDate}</span>;
  
       } },
       {
        title: 'Type',
        align:'center',
        
        render: rowData => { 
          return <span>{rowData.courierType.categoryName}</span>;
  
       } },
       {
        title: 'Courier Name',
        align:'center',
        
        render: rowData => { 
          return <span>{rowData.courierName}</span>;
  
       } },
      
       {
        title: 'From',
        align:'center',
        
        render: rowData => { 
          return <span>{rowData.fromDetails}</span>;
  
       } },
       {
        title: 'To',
        align:'center',
       
        render: rowData => { 
          return <span>{rowData.toDetails}</span>;
  
       } },
       {
        title: 'Department',
        align:'center',
      
        render: rowData => { 
          return <span>{rowData.department}</span>;
  
       } },
       
       {
        title: 'Remark',
        align:'center',
        
        render: rowData => { 
          return <span>{rowData.remarks}</span>;
  
       } },
       {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaEdit>
        },
      },
      {
        title: 'Delete',
        align:'center',
        render: rowData => {
            return  <FaIcons.FaTrashAlt  onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',cursor:"pointer"}}>
            </FaIcons.FaTrashAlt>
        },
      },






  ];
};


export default Couriertable;

