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

export const POItemsTable = (showFormHandler,handleEdit,actions,handleChange) => {
  
  return [
    {
      title: 'Item Name',
      align:'center',
      render: rowData => {
        return (
        <> 
        {rowData.specs === "" ? <span>{rowData.itemName}</span> 
    : <span>{rowData.itemName}({rowData.specs})</span>
          } 
          </>
      
      )
      }
    },
  {
      title: 'Specs',
      align:'center',
      render: rowData => {
        return <FiEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"EditEntry")}></FiEdit>
      },
    },{
      title: 'Due Date',
      align:'center',
      render: rowData => {
        let nameRow = `dueDate${rowData.uniqueId}`
        return <>{rowData.dueDate === null || rowData.dueDate === "" ? "As Per Schedule" :
        <span><Form.Group key={nameRow}>
        <Form.Control
          type="date"
          id={nameRow}
          name={nameRow}
          defaultValue={rowData.dueDate}
          onBlur={(e) => handleEdit("dueDate", e.target.value, rowData)}
        ></Form.Control>
      </Form.Group></span>}</>;
      
      },
    },
    {
      title: 'Unit Price',
      align:'center',
      render: rowData => {
        let nameRow = `unitPrice${rowData.purchaseRequestId}`
        return  (
      <Form.Group key={nameRow}>
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={rowData.unitPrice}
          // onBlur={(e) => handleEdit("unitPrice", e.target.value, rowData)}
          // onChange={(e) => handleChange("unitPrice", e.target.value, rowData)}
          onChange={(e) => {
            let value = e.target.value;
      
            // Allow only numbers with up to 2 decimal places
            if (/^\d*\.?\d{0,2}$/.test(value)) {
              handleChange("unitPrice", value, rowData);
              handleEdit("unitPrice", value, rowData);
            }
          }}
          // onBlur={(e) => {
          //   let value = parseFloat(e.target.value).toFixed(2); // Ensure 2 decimal places
          //   if (!isNaN(value)) {
          //     handleEdit("unitPrice", value, rowData);
          //   }
          // }}
          style={{ minWidth: '80px' }}
        ></Form.Control>
      </Form.Group>
      )
      }
    },
    // {
    //   title: 'Po Qty',
    //   align:'center',
    //   render: rowData => {
    //     let nameRow = `qty${rowData.purchaseRequestId}`
    //     return  (
    //       <span>
    //   {
    //     rowData.requests >1  ? 
    //     <span
    //     style={{ cursor: "pointer", color: "blue" }}
    //     onClick={showFormHandler(rowData, "FurnanceForm")}
    //   >{rowData.poQty}
    //   </span>
    //    :
    //    <Form.Group key="producedQty">
    //    <Form.Control
    //      type="text"
    //      id={nameRow}
    //      name={nameRow}
    //      value={rowData.poQty}
    //      max={Number(rowData.materialQty)}
    //      onChange={(e) => handleChange("qty", e.target.value, rowData)}
    //      onBlur={(e) => handleEdit("qty", e.target.value, rowData)}
    //      style={{ minWidth: '80px' }}
    //    ></Form.Control>
    //  </Form.Group>
    // }
    // </span>
    //   )
    //   },
    // },
    {
      title: 'Quantity',
      align:'center',
      render: rowData => {
        let nameRow = `qty${rowData.uniqueId}`
        return  (
          <span>
      {
        rowData.isRequest == "Yes" ? 
        <span
      style={{ cursor: "pointer", color: "blue" }}
      onClick={showFormHandler(rowData, "FurnanceForm")}
    >{rowData.poQty}
    </span>
       :
       <Form.Group key={nameRow}>
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={rowData.poQty}
          // onChange={(e) => handleChange("qty", e.target.value, rowData)}
          // onBlur={(e) => handleEdit("qty", e.target.value, rowData)}
          onChange={(e) => {
            let value = e.target.value;
      
            // Allow only numbers with up to 2 decimal places
            if (/^\d*\.?\d{0,2}$/.test(value)) {
              handleChange("qty", value, rowData);
              handleEdit("qty", value, rowData);
            }
          }}
          // onBlur={(e) => {
          //   let value = parseFloat(e.target.value).toFixed(2); // Ensure 2 decimal places
          //   if (!isNaN(value)) {
          //     handleEdit("qty", value, rowData);
          //   }
          // }}

          style={{ minWidth: '80px' }}
        ></Form.Control>
      </Form.Group>
      
    }
    </span>
      )
      },
    },     
    {
      title: 'Disc Perc(%)',
      align:'center',
      render: rowData => {
        let nameRow = `discPerc${rowData.uniqueId}`
         return  (
      <Form.Group key={nameRow}>
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={rowData.discPerc}
          // onChange={(e) => handleChange("discPerc", e.target.value, rowData)}
          // onBlur={(e) => handleEdit("discPerc", e.target.value, rowData)}
          onChange={(e) => {
            let value = e.target.value;
      
            // Allow only numbers with up to 2 decimal places
            if (/^\d*\.?\d{0,2}$/.test(value)) {
            //  const updatedValue = parseFloat(e.target.value).toFixed(2); 
              handleChange("discPerc", value, rowData);
              handleEdit("discPerc", value, rowData);
            }
          }}
          style={{ minWidth: '80px' }}
        ></Form.Control>
      </Form.Group>
      )
      }
    },  {
      title: 'Disc Price',
      align:'center',
      render: rowData => {
        let nameRow = `discPrice${rowData.uniqueId}`
        return  (
      <Form.Group key={nameRow}>
        <Form.Control
          type="text"
          id={nameRow}
          name={nameRow}
          value={rowData.discPrice}
          // onChange={(e) => handleChange("discPrice", e.target.value, rowData)}
          // onBlur={(e) => handleEdit("discPrice", e.target.value, rowData)}

          onChange={(e) => {
            let value = e.target.value;
      
            // Allow only numbers with up to 2 decimal places
            if (/^\d*\.?\d{0,2}$/.test(value)) {
              // const updatedValue = parseFloat(e.target.value).toFixed(2); 
              handleChange("discPrice", value, rowData);
              handleEdit("discPrice", value, rowData);
            }
          }}
          // onBlur={(e) => {
          //   let value = parseFloat(e.target.value).toFixed(2); // Ensure 2 decimal places
          //   if (!isNaN(value)) {
          //     handleEdit("discPrice", value, rowData);
          //   }
          // }}
          style={{ minWidth: '80px' }}
        ></Form.Control>
      </Form.Group>
      )
      }
    },/* {
      title: 'Disc Price',
      align:'center',
      render: rowData => {
        return <span>{rowData.discPrice}</span>;
      },
    }, */
    {
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.uomDetails.uomName}</span>;
      },
    },
    {
      title: (
        <span style={{
          whiteSpace: 'nowrap',
          display: 'inline-block'
        }}>
         GST (%)
        </span>
      ),
   //   title: 'Gst (%)',
      align:'center',
      render: rowData => {
        let nameRow = `gst${rowData.purchaseRequestId}`
        return  (
          <span><Form.Group key={nameRow}>
          <Form.Select
            id={nameRow}
            defaultValue={rowData.gst}
            onChange={(e) => handleEdit("gst", e.target.value, rowData)}
            style={{ minWidth: '65px' }}
          >
            {[
        { value: 0, label: "0" },       
        { value: 5, label: "5" },
        { value: 12, label: "12" }, 
        { value: 18, label: "18" },       
        { value: 28, label: "28" },
      ].map(({ value, label }, index) => (
              <option value={value}>{label}</option>
            ))}
          </Form.Select>
        </Form.Group></span>
      )
      }
      
    },{
      title: 'GST',
      align:'center',
      render: rowData => {
        return (<span>{rowData.gstAmt}</span>);
      },
    },
    {
      title: 'Amount',
      align:'center',
      render: rowData => {
        return (
        <span>{rowData.amount}</span>);
      },
    },
    
    {
        title: 'Remove',
        align:'center',
        render: rowData => {
          return <FiTrash2 style={{cursor:"pointer"}} onClick={showFormHandler(rowData, "delete")}></FiTrash2>
        },
      }
  ]
};

export default POItemsTable ;