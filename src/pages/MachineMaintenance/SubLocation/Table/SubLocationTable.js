import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const SubLocationTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Location',
      align: 'center',
      val:"location",
      render: rowData => {
        return <span>{rowData.location}</span>; 
      },
    },
    {
      title: 'Sub Location',
      align: 'center',
      val:"sub",
      render: rowData => {
        return <span>{rowData.sub}</span>; 
      },
    },
   
    {
      title: 'Active Status',
      align: 'center',
      val:"status",
      render: rowData => {
        return <span>{rowData.status}</span>; 
      },
    },
    
   

     ];
};



export default SubLocationTable;
