import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const FoodSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Visitor Name',
      align: 'left',
      val:"name",
      render: rowData => {
        return <span>{rowData.name}</span>; 
      },
    },
    {
      title: 'Department',
      align: 'left',
      val:"department",
      render: rowData => {
        return <span>{rowData.department}</span>; 
      },
    },
    
    
    {
      title: 'Host Name',
      align: 'left',
      val:"hostname",
      render: rowData => {
        return <span>{rowData.hostname}</span>; 
      },
    },
    
    {
      title: 'Number Of Person',
      align: 'center',
      val:"numberofperson",
      render: rowData => { 
        return <span>{rowData.numberofperson}</span>; 
      },
      renderTotal: (data) => {
        const totalQty = data.reduce((total, item) => total + item.numberofperson, 0);
        return <span>{totalQty}</span>;
      },
    
    },
   
    
    {
      title: 'Status',
      align:'center',
      render: rowData => {
        return  <FaIcons.FaAddressCard style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"taken")}></FaIcons.FaAddressCard>
        
      },
    },
   
    
     ];
};



export default FoodSearchTable;
