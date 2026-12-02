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
import { ImCross } from "react-icons/im"
// This is the table constant/settings which needed to render table elements

export const ApprovalTable = (handleEdit,actions,selectedColumns, handleTempUpdate, showFormHandler) => {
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
    },/* {
      title: 'Available Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.currentStock <0 ? 0: rowData.material.currentStock}</span>;
      
      },
    }, */
    {
      title: "Approve Qty",
      align: "left",
      render: (rowData) => {
        let nameRow = `qty${rowData.materialRequestPRId}`;
        let qtyRow = rowData.verificationAppQty
        return (
         <span>
         <Form.Group key="materialQty">
              <Form.Control
                type="text"
                id={nameRow}
                name={nameRow}
                value={qtyRow}
                onChange={e => handleTempUpdate("materialQty",e.target.value,rowData)}
                onBlur = {e=>handleEdit("materialQty",e.target.value,rowData)}
              />
            </Form.Group>
             </span> 
        )
      },
    },
    {
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.uom}</span>;
      },
    },
    {
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.lastPurchasePrice}</span>;
      },
    },
    {
      title: 'Total Cost',
      align:'center',
      render: rowData => {
        return <span>{rowData.totalCost}</span>;
      },
    },{
      title: 'Reject Request', 
      align:'center',
      render: rowData => {
        return<> { ( rowData.status == "Closed" || rowData.status == "Cancelled" || rowData.status == "Rejected")  ?  <span>{rowData.status} </span> : <span><ImCross style={{cursor:"pointer",color:"red"}} onClick={(e)=>(showFormHandler(rowData, "close"))} ></ImCross>  </span>

      }
        </>
      }
       }
  ]
};


export default ApprovalTable