import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const UnitMasterTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.unitname}</span>;
      
      },
      
    },
    {
      title: 'Price Last Updated Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.pricedate}</span>;
      
      },
      
    },
      {
        title: 'Price Upload',
        align:'center',
        render: rowData => {
          return  <div style={{display:"flex",justifyContent:"space-around"}}> 
         <div title="Price Upload">
          <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaUpload>
          </div>

         <div title="Price Approve" > <FaIcons.FaCheckCircle style={{ cursor: "pointer",color: "green" }} onClick={showFormHandler(rowData,actions[2])} ></FaIcons.FaCheckCircle> 
            </div>

</div>
       
        },
      },  {
        title: 'Terms Last Updated Date',
        align:'center',
        render: rowData => {
          return <span>{rowData.termsLastDate}</span>;
        
        },
        
      },
      
      {
        title: 'Terms Upload',
        align:'center',
        render: rowData => {
          return <div style={{display:"flex",justifyContent:"space-around"}}>  
         
         <div title="Terms Upload"> 
          <FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaUpload>
          </div>
         
         <div title="Terms Approve" > <FaIcons.FaCheckCircle style={{ cursor: "pointer",color: "green" }} onClick={showFormHandler(rowData,actions[2])} ></FaIcons.FaCheckCircle> 
            </div>
          </div>
     
        },
      }
      ,
  ];
};


export default UnitMasterTable

