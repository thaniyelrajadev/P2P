import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { Button } from 'react-bootstrap';

// This is the table constant/settings which needed to render table elements

export const MCTable= (showFormHandler,actions) => {
  // console.log(showFormHandler,actions,"showFormHandler,actions")
  return [
    {
      title: 'Production Date',
      align:'center',
      //val:"vehicel number",
      render: rowData => { 
        return      <span>{rowData.productiondate}</span>;

     } },
     
     {
      title: 'Machine Qty',
      align:'center',
      //val:"vehicel number",
      render: rowData => { 
        return      <span>{rowData.machineqty}</span>;

     } },
   
   
   
     
       
     
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
        },
      },
      {
        title: 'Delete',
        align: 'center',
        render: (rowData) => {
          return  <FaIcons.FaTrash  onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px', }}>
</FaIcons.FaTrash>
            
          
        },
      },
  ];
};


export default MCTable

