import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { Button } from 'react-bootstrap';


export const CheckoutTable= (showFormHandler,actions) => {
 
  return [
    {
      title: 'Available Bundle Qty',
      align:'center',
      //val:"vehicel number",
      render: rowData => { 
        return      <span>{rowData.availablebundle}</span>;

     } },
     
     {
      title: 'CheckOut Bundle Qty',
      align:'center',
      //val:"vehicel number",
      render: rowData => { 
        return      <span>{rowData.checkoutbundle}</span>;

     } },
   
     {
      title: 'Updated By',
      align:'center',
      //val:"vehicel number",
      render: rowData => { 
        return      <span>{rowData.updatedby}</span>;

     } }, 
     {
        title: 'Updated Date and Time',
        align:'center',
        //val:"vehicel number",
        render: rowData => { 
          return      <span>{rowData.updateddate}</span>;
  
       } }, 
       
       
     
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
        },
      },
      
  ];
};


export default CheckoutTable

