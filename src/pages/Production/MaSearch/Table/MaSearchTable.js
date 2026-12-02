import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa'
// This is the table constant/settings which needed to render table elements

export const MaSearchTable = (showFormHandler,actions) => {
  
  return [
    {
      title: 'Unit',
      align:'left',
      //val:"productQuantity",
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'MA Number',
      align:'left',
      //val:"dispatchDate",
      render: rowData => {
        return <span>{rowData.maNumber}</span>;
      },
    },
    {
      title: 'MA Date',
      align:'left',
      //val:"dispatchNumber",
      render: rowData => {
        return <span>{rowData.maDate}</span>;
      },
    },
    {
      title: 'Remarks',
      align:'left',
      //val:"transportName",
      render: rowData => {
        return <span>{rowData.remarks}</span>;
      },
    },
    {
      title: 'Approval',
      align:'center',
      val:"approval",
      render: rowData => { 
        return   ( 
           <span onClick={showFormHandler(rowData,actions[2])} style={{ marginLeft: '5px',
        color:"blue",cursor:"pointer" }}
          >{rowData.approval}</span>)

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
            return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
          },
        },
      
    
    ];
  };
  
  export default MaSearchTable;
