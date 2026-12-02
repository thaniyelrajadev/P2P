import React from 'react';
import {FiEdit,FiTrash2} from 'react-icons/fi'
import {BiRevision} from 'react-icons/bi'
import {FcApproval} from 'react-icons/fc'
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

export const GrnApprovalTable = (handleEdit,actions,status) => {
  
  return [
    {
      title: 'Item Names',
      align:'center',
      render: rowData => {
        return <span>{rowData?.poItems?.material?.materialName}</span>;
      },
    }, /* {
      title: 'Due Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.dueDate}</span>;
      },
    }, */
    {
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        return <span>{rowData?.poItems?.unitPrice}</span>;
      },
    },{
      title: 'GRN QTY',
      align:'center',
      render: rowData => {
        return <span>{rowData.receivedQty}</span>;
      },
    },/* ,{
      title: 'Expected Qty',
      align:'center',
      render: rowData => {
        let nameRow = `expected${rowData.materialRequestId}`
         return  (
      <Form.Group key="expecQty">
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={Number(rowData.expecQty).toLocaleString}
          onChange={(e) => handleChange("expecQty", e.target.value, rowData)}
          onBlur={(e) => handleEdit("expecQty", e.target.value, rowData)}
          style={{ minWidth: '80px' }}
        ></Form.Control>
      </Form.Group>
      )
      }
    },  */
    {
      title: "Verify Qty",
      align: "left",
      render: (rowData) => {
        let nameRow = `qty${rowData.materialRequestPRId}`;
        let qtyRow = rowData.verifiedQty
        return (
          rowData.grnStatus == "Closed"  ? <span>{1}</span> : ["Cancelled","Rejected"].includes(rowData.grnStatus) ?  
          <span>0</span> : rowData.grnStatus=="Received"  ?
              <span>
              <Form.Group key="materialQty">
                   <Form.Control
                     type="text"
                     id={nameRow}
                     name={nameRow}
                   //  defaultValue={rowData.verifiedQty}
                   value={rowData.verifiedQty}
                    // onChange={e => this.setState({ text: e.target.value })}
                    onChange = {e=>handleEdit("verifiedQty",e.target.value,rowData)}
                   />
                 </Form.Group>
                  </span>
   : <span>{rowData.verifiedQty}</span>
 

        )
      },
    },...(status== "Verified" ? [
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
                value={rowData.verifiedQty}
               // onChange={e => this.setState({ text: e.target.value })}
               onChange = {e=>handleEdit("verifiedQty",e.target.value,rowData)}
              />
            </Form.Group> 
             </span>
        )}}]:[]), /* {
      title: 'Disc Perc(%)',
      align:'center',
      render: rowData => {
        return <span>{rowData.discPerc}</span>;
      },
    } *//* ,   {
      title: 'Disc Price',
      align:'center',
      render: rowData => {
        return <span>{rowData.discPrice}</span>;
      },
    }, {
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData?.material?.uomDetails?.uomName }</span>;
      
      },
    },{
      title: 'Gst (%)',
      align:'center',
      render: rowData => {
        return <span>{rowData.gst}</span>;
      },
    },
    {
      title: 'Gst',
      align:'center',
      render: rowData => {
        return (<span>{Number(rowData.gstAmt).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>);
      },
    },
    {
      title: 'Amount',
      align:'center',
      render: rowData => {
        return (
        <span>{Number(rowData.amount).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>);
      },
    } */
    /* {
        title: 'Remove',
        align:'center',
        render: rowData => {
          return <FiTrash2 style={{cursor:"pointer"}} onClick={showFormHandler(rowData, "delete")}></FiTrash2>
        },
      } */
      {
        title: `Status`,
        align:'center',
        render: rowData => {
          return <span>{["Closed","Cancelled","Rejected"].includes(rowData.grnStatus) ? `${rowData.grnStatus} by ${rowData.closingUser.personName} with Closing Remarks ${rowData.closingRemarks}` : rowData.grnStatus}</span>;
           
        },
      },
  ]
};

export default GrnApprovalTable ;