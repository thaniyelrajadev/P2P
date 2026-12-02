import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const LocationMastertable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Check List Group',
      align:'left',
      render: rowData => {
        return <span>{rowData.checkListGroupName}</span>;
      },
    },
    {
      title: 'Check List Group Description',
      align:'left',
      render: rowData => {
        return <span>{rowData.checkListGroupDesc}</span>;
      },
    },
    {
      title: 'Check List Items',
      align:'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"CheckListItems")}></FaIcons.FaEdit>
      },
    },
    
   
    
    
      
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaEdit>
        },
      },
      
      
    
   
   
      
    ];
  };
  
  export default LocationMastertable;
  