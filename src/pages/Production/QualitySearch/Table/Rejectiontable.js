import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

export const Rejectiontable = (showFormHandler,actions) => {

  return [
   
    {
        title: 'Stock Lock Quantity',
        align:'center',
        render: rowData => { 
          return <span>{rowData.stocklock}</span>;
       } },

       {
        title: 'Mix Field Quantity',
        align:'center',
        render: rowData => { 
          return <span>{rowData.mixfield}</span>;
       } },

       {
        title: 'Remark',
        align:'center',
        render: rowData => { 
          return <span>{rowData.remark}</span>;
       } },

       {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
        },
      },
      
      {
        title: 'Delete',
        align:'center',
        render: rowData => {
            return  <FaIcons.FaTrashAlt  onClick={showFormHandler(rowData,actions[2])} style={{ marginLeft: '5px',cursor:"pointer"}}>
            </FaIcons.FaTrashAlt>
        },
      },
  ];
};


export default Rejectiontable;

