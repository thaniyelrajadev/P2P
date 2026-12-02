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

export const ApprovalTable = (handleEdit,actions,status,departmentId,showFormHandler) => {
  return [
    {
      title: 'Material  Name',
      align:'center',
      render: rowData => {
        return (<><span>{rowData.material.materialName}</span> <br></br>
        {(rowData.specification != null && rowData.specification!="") &&
      <span>{`(${rowData.specification})`}</span>}</>);
      
      },
    },{
      title: 'Purpose',
      align:'center',
      render: rowData => {
        return <span>{rowData.remarks}</span>;
      
      },
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.uomDetails.uomName}</span>;
      },
    },
    {
      title: 'Request Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.reqQty}</span>;
      },
    },{
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{Number((rowData.unitPrice).toFixed(2)).
          toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>;
      },
    },{
      title: 'Request Value',
      align:'center',
      render: rowData => {
        return <span>{Number((rowData.reqQty*rowData.unitPrice).toFixed(2)).
          toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>;
      },
    },{
      title: 'Available Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.currentStock <0 ? 0: rowData.material.currentStock}</span>;
      
      },
    },
    {
      title: `Expected Date`,
      align:'center',
      render: rowData => {
        return <span>{rowData.expectedDate.split("-")[2]+"-"+rowData.expectedDate.split("-")[1]+"-"+rowData.expectedDate.split("-")[0]
      }</span>;
         
      },
    },{
      title: "Verify Qty",
      align: "left",
      render: (rowData) => {
        let nameRow = `qty${rowData.materialRequestPRId}`;
        let qtyRow = rowData.verifiedQty
        return (
          rowData.status == "Closed"  ? <span>{rowData.verifiedQty}</span> : ["Cancelled","Rejected"].includes(rowData.status) ?  
          <span>0</span> : status=="Requested"  ?
              <span>
              <Form.Group key="materialQty">
                   <Form.Control
                     type="text"
                     id={nameRow}
                     name={nameRow}
                   //  defaultValue={rowData.verifiedQty}
                   value={rowData.reqVerifiedQty}
                    // onChange={e => this.setState({ text: e.target.value })}
                    onChange = {e=>handleEdit("verifiedQty",e.target.value,rowData)}
                   />
                 </Form.Group>
                  </span>
   : <span>{rowData.verifiedQty}</span>
 

        )
      },
    },/* {
      title: "Approve Qty",
      align: "left",
      render: (rowData) => {
        let nameRow = `qty${rowData.materialRequestPRId}`;
        let qtyRow = rowData.verifiedQty
        return (
          status== "Verified" ? 
          <span>
         <Form.Group key="materialQty">
              <Form.Control
                type="text"
                id={nameRow}
                name={nameRow}
                defaultValue={rowData.materialQty}
               // onChange={e => this.setState({ text: e.target.value })}
                onBlur = {e=>handleEdit("materialQty",e.target.value,rowData)}
              />
            </Form.Group> 
             </span>
             :
             <span>{rowData.verifiedQty}</span>
        )
      },
    }, */
...(status== "Verified" ? [
    {title: "Approve Qty",
    align: "left",
    render: (rowData) => {
      let nameRow = `qty${rowData.materialRequestPRId}`;
      let qtyRow = rowData.verifiedQty
      return (
        rowData.status == "Closed"  ? <span>{0}</span> :
              <span>
       <Form.Group key="materialQty">
            <Form.Control
              type="text"
              id={nameRow}
              name={nameRow}
              value={rowData.verificationAppQty}
             // onChange={e => this.setState({ text: e.target.value })}
             onChange = {e=>handleEdit("materialQty",e.target.value,rowData)}
            />
          </Form.Group> 
           </span>
      )}}]:[]),{
        title: `Status`,
        align:'center',
        render: rowData => {
          return <span>{["Closed","Cancelled","Rejected"].includes(rowData.status) ? `${rowData.status} by ${rowData.closingUser.personName} with Closing Remarks ${rowData.closingRemarks}` : rowData.status}</span>;
           
        },
      },{
        title: 'Reject Indent', 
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