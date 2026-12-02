import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa'


export const DispatchSearchTable = (showFormHandler,actions) => {
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'Dispatch Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.dispatchDate}</span>;
      },
    },
    {
      title: 'Dispatch Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.dispatchNumber}</span>;
      },
    },
    {
      title: 'Dealar Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.dealarname}</span>;
      },
    },
     
    {
      title: 'Approval',
      align:'center',
      val:"approval",
      render: rowData => { 
        return   ( 
           <span onClick={showFormHandler(rowData,actions[3])} style={{ marginLeft: '5px',
        color:"blue",cursor:"pointer" }}
          >{rowData.approval}</span>)

     } }, 
     
      {
        title: 'Dispatch Slip',
        align:'center',
        render: rowData => {
          return  <FaIcons.FaDiscord  onClick={showFormHandler(rowData,actions[0])} style={{ marginLeft: '5px', }}>
          </FaIcons.FaDiscord>
      },
        },
      {
        title: 'Uploaded',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[4])}></FaIcons.FaUpload>
          </span> 
  
       } }, 
       
      {
        title: 'Print',
        align:'center',
        render: rowData => {
          return  <FaIcons.FaPrint  onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px', }}>
          </FaIcons.FaPrint>
      },
        }, 
        {
          title: 'Edit',
          align:'center',
          render: rowData => {
            return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2])}></FaIcons.FaEdit>
          },
        },
      
    
    ];
  };
  
  export default DispatchSearchTable;
