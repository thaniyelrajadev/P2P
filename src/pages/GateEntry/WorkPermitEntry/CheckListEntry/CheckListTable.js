import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const MaterialItemTable= (showFormHandler,actions,onCheckBoxEvent) => {
  // console.log(showFormHandler,actions,"showFormHandler,actions")
  return [
   
   {
        title: 'Check List',
        align:'center',
        render: rowData => {
          return rowData.checkList.checkListName
        },
      },
      {
        title: 'Check Item',
        align:'center',
        render: rowData => {
          return rowData.checkItem
        },
      },
      {
        title: 'Mark Check List',
        align:'center',
        render: rowData => {
            return    <input type='checkbox' name={`isOkay${rowData.checKListId}`} 
            checked={rowData.isOkay==1 ? true : false} 
            onClick={(e) => showFormHandler(rowData, "CheckBox", e.target.checked)}/>
        },
      },
  ];
};


export default MaterialItemTable;

