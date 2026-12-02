import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { Button } from 'react-bootstrap';


export const CostSheetTable = (showFormHandler,actions) => {
 
  return [
    
       {
        title: 'Unit Name',
        align:'center',
        val:"unitname",
        render: rowData => { 
          return   ( 
             <span onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',
          color:"blue",cursor:"pointer" }} >{rowData.unitname}</span>)
       } }, 
       
     
  ];
};


export default CostSheetTable

