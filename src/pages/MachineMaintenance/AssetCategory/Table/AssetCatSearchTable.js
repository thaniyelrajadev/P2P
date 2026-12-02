import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const AssetCatSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Category Name',
      align: 'center',
      val:"categoryname",
      render: rowData => {
        return <span>{rowData.categoryname}</span>; 
      },
    },
    
    {
        title: 'Display Name',
        align: 'center',
        val:"displayname",
        render: rowData => {
          return <span>{rowData.displayname}</span>; 
        },
      },
      
     
    {
      title: 'Status',
      align: 'center',
      val:"status",
      render: rowData => {
        return <span>{rowData.status}</span>; 
      },
    },
    
   

     ];
};



export default AssetCatSearchTable;
