import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const MaterialItemTable= (showFormHandler,actions) => {
  // console.log(showFormHandler,actions,"showFormHandler,actions")
  return [
   
   {
        title: 'Gate Entry No',
        align:'center',
        render: rowData => {
          return rowData.gateEntryNo
        },
      },
      {
        title: 'Entry Date',
        align:'center',
        render: rowData => {
          return rowData.entryDate
        },
      },{
        title: 'Entry Time',
        align:'center',
        render: rowData => {
          return rowData.inwardDateTime
        },
      },{
        title: 'No Of Persons',
        align:'center',
        render: rowData => {
          return rowData.noOfPersons
        },
      }, {
        title: 'Material Item ',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaAcquisitionsIncorporated style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"material")}></FaIcons.FaAcquisitionsIncorporated>
          </span> 
       } },  
  ];
};


export default MaterialItemTable;

