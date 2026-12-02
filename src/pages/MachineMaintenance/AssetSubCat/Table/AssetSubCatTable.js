import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const AssetSubCatTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Category',
      align: 'center',
      val:"categoryname",
      render: rowData => {
        return <span>{rowData.categoryname}</span>; 
      },
    },
    {
        title: 'Sub Category',
        align: 'center',
        val:"subcat",
        render: rowData => {
          return <span>{rowData.subcat}</span>; 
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



export default AssetSubCatTable;
