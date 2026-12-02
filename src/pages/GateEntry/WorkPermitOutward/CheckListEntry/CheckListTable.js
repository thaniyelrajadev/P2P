import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const MaterialItemTable= (showFormHandler,actions,onCheckBoxEvent) => {
  // console.log(showFormHandler,actions,"showFormHandler,actions")
  return [
   
   {
        title: 'Outward Time',
        align:'center',
        render: rowData => {
          return rowData.outwardDateTime
        },
      },
      {
        title: 'No of Persons',
        align:'center',
        render: rowData => {
          return rowData.noOfPersons
        },
      }
  ];
};


export default MaterialItemTable;

