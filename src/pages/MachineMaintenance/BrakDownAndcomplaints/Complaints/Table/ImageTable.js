import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const ImageTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Image status',
      align: 'center',
      val:"image",
      render: rowData => {
        return <span>{rowData.image}</span>; 
      },
    },
    {
      title: 'Upload',
      align: 'center',
      val:"upload",
      render: rowData => {
        return <span>{rowData.upload}</span>; 
      },
    },
   
   
   
   

     ];
};



export default ImageTable;
