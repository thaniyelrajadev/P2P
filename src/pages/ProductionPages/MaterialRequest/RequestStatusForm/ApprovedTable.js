import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  // InputGroup,
  // FormControl
} from "react-bootstrap";

// This is the table constant/settings which needed to render table elements
import { ImCross } from "react-icons/im"

export const ApprovedTable = (handleEdit,actions,showFormHandler) => {
  return [
    {
      title: 'Material  Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.materialName}</span>;
      
      },
    },
    {
      title: 'Request Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.reqQty}</span>;
      },
    },
    {
      title: `Approved Qty`,
      align:'center',
      render: rowData => {
        return (
        <>{!["Requested"].includes(rowData.status) ?  
          <span>{rowData.approvedQty}</span>
        : <span>0</span>}
        </>)
         
      },
    },{
      title: `Issued Qty`,
      align:'center',
      render: rowData => {
        return <span>{rowData.issuedQty}</span>;
         
      },
    },{
      title: `Status`,
      align:'center',
      render: rowData => {
        return <span>{["Closed","Cancelled","Rejected"].includes(rowData.status) ? `${rowData.status} by ${rowData.closingUser.personName} with Closing Remarks ${rowData.closingRemarks}` : rowData.status}</span>;
         
      },
    },{
      title: 'Cancel Request', 
      align:'center',
      render: rowData => {
        return<> { ( rowData.status == "Closed" || rowData.status == "Cancelled" || rowData.status == "Rejected")  ?  <span>{rowData.status} </span> : <span><ImCross style={{cursor:"pointer",color:"red"}} onClick={(e)=>(showFormHandler(rowData, "close"))} ></ImCross>  </span>

      }
        </>
      }
       }
  ]
};


export default ApprovedTable