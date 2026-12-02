import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as FaIcons from 'react-icons/fa'

const MatCatTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Material Category Name',
      align: 'left',
      val:"categoryName",
      render: rowData => {
        return <span>{rowData.categoryName}</span>; 
      },
    },
  
      {
        title: "Edit",
        align: 'center',
        render: rowData => { 
          return  <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"edit")}></FaIcons.FaEdit>
        },
      }
     ];
};



export default MatCatTable;
