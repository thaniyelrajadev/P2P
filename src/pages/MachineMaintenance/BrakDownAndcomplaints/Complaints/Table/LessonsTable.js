import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const LessonsTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Date',
      align: 'center',
      val:"date",
      render: rowData => {
        return <span>{rowData.date}</span>; 
      },
    },
    {
      title: 'Lessons',
      align: 'center',
      val:"lessons",
      render: rowData => {
        return <span>{rowData.lessons}</span>; 
      },
    },
    {
      title: 'Learnt',
      align: 'center',
      val:"learnt",
      render: rowData => {
        return <span>{rowData.learnt}</span>; 
      },
    },
   
   
   

     ];
};



export default LessonsTable;
