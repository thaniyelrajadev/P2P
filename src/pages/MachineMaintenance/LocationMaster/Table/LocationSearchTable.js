import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const LocationSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Asset Location',
      align: 'center',
      val:"assetlocation",
      render: rowData => {
        return <span>{rowData.assetlocation}</span>; 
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



export default LocationSearchTable;
