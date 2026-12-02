import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const PriceTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Region',
      align:'center',
      render: rowData => {
        return <span>{rowData.region}</span>;
      
      },
    },{
      title: 'Price',
      align:'center',
      
      render: rowData => {
        return <FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaPrint>
      },  
    },
    {
      title: 'Status',
      align:'center',
      render: rowData => {
        return <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[0])}>{rowData.approvalStatus}</span>;
      
      },
    }
   
  ];
};


export default PriceTable


