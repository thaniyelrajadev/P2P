import React, { useState } from 'react';



const MastersTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Department Head',
      align: 'left',
      val:"name",
      render: rowData => {
        return <span>{rowData.name}</span>; 
      },
    },
    {
      title: 'Department Head',
      align: 'left',
      val:"name",
      render: rowData => {
        return <span>{rowData.name}</span>; 
      },
    },
    {
        title: 'Mobile',
        align: 'left',
        val:"id",
        render: rowData => {
          return <span>{rowData.id}</span>; 
        },
      },
    
     ];
};



export default MastersTable;
