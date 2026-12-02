import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  // InputGroup,
  // FormControl
} from "react-bootstrap";
import { format, differenceInDays } from 'date-fns';
// This is the table constant/settings which needed to render table elements

export const FgFormTable = (showFormHandler,actions) => {
 
  
  return [
   
    
   {
      title: 'SI No',
      align:'center',
      
      render: rowData => {
        return <span>{rowData.siNo }</span>;
      
      },
    },
    {
      title: 'Delete',
      align:'center',
      render: rowData => {
        return <FaIcons.FaTrashAlt style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Delete")}></FaIcons.FaTrashAlt>
      },
    } 
    ];
  };
  
  export default FgFormTable;
  