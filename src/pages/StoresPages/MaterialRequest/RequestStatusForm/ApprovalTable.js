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

export const ApprovalTable = (handleEdit,actions,selectedColumns,showFormHandler,inputRefs,handleTemp) => {
  return [
    {
      title: 'Material  Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.materialName}</span>;
      
      },
    },{
      title: 'Uom',
      align:'center',
      render: rowData => {
        return <span>{rowData.material.uom}</span>;
      
      },
    },
    {
      title: 'Request Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.reqQty}</span>;
      },
    },{
      title: 'Approved Qty',
      align:'center',
      render: rowData => {
        return <span>{rowData.approvedQty}</span>;
      },
    },
//     {
//       title: "Issue Qty",
//       align: "left",
//       render: (rowData) => {
//         let nameRow = `qty${rowData.storesReqItemsId}`;
//         let qtyRow = rowData.issuedQty
//         return (
//          <span>
//          { 
//               <Form.Group key="producedQty">
//                 <Form.Control
//                   type="text"
//                   id={nameRow}
//                   name={nameRow}
//                   defaultValue={rowData.issuedQty}
//                //   ref={(ref) => inputRefs.current[rowData.storesReqItemsId] = ref}
//                   onBlur={(e) => handleEdit("issuedQty", e.target.value, rowData,e)}
//                 ></Form.Control>  
//               </Form.Group>
//       }
//              </span> 
//         )
//       },
//     },
//   ]
// };
{
  title: 'Issued Qty',
  align:'center',
  render: rowData => {
    return <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData, "issuedTransac")}>{rowData.issuedQty}</span>;
  },
},
{
  title: "Issue Qty",
  align: "left",
  render: (rowData) => {
    let nameRow = `qty${rowData.storesReqItemsId}`;
    let qtyRow = rowData.issuedQty
    return (
     <span>
     {rowData.status == "Closed"  ? <span>{rowData.issuedQty}</span> : ["Cancelled","Rejected"].includes(rowData.status) ?  
          <span>Can't Issue</span> : Number(rowData.issuedQty)>=Number(rowData.approvedQty) ?
        rowData.material.batchwiseStore == "Yes" ? 
        <span style={{ cursor: "pointer", color: "blue" }}
        onClick={showFormHandler(rowData, "EditEntry")}>Issued</span>
        :<span>Issued</span>
         :
         rowData.material.batchwiseStore == "Yes" ?

         <span
         style={{ cursor: "pointer", color: "blue" }}
         onClick={showFormHandler(rowData, "EditEntry")}
       >{rowData.issuedQty}
       </span> :             
         <Form.Group key="producedQty">
            <Form.Control
              type="text"
              id={nameRow}
              name={nameRow}
              value={rowData.issueQty}
           //   ref={(ref) => inputRefs.current[rowData.storesReqItemsId] = ref}
              onChange={(e) => handleTemp("issuedQty", e.target.value, rowData,e)}
              onBlur={(e) => handleEdit("issuedQty", e.target.value, rowData,e)}
            ></Form.Control>  
          </Form.Group>
  }
         </span> 
    )
  },
},  {
  title: 'Returned Qty',
  align:'center',
  render: rowData => {
    return <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData, "returnTransac")}>{rowData.returnedQty}</span>;
  },
},{
  title: "Return Qty",
  align: "left",
  render: (rowData) => {
    let nameRow = `qty${rowData.storesReqItemsId}`;
    let qtyRow = rowData.returnQty
    return (
     <span>
     { rowData.status == "Closed"  ? <span>{rowData.returnedQty}</span> : ["Cancelled","Rejected"].includes(rowData.status) ?  
          <span>Can't Return</span> : Number(rowData.issuedQty)>0 && Number(rowData.returnedQty) 
     < Number(rowData.issuedQty) ?
        
        rowData.material.batchwiseStore == "Yes" ?
        <span style={{ cursor: "pointer", color: "blue" }}
        onClick={showFormHandler(rowData, "EditEntry")}>{rowData.returnedQty}</span>
        
        : <Form.Group key="producedQty">
            <Form.Control
              type="text"
              id={nameRow}
              name={nameRow}
              value={rowData.returnQty}
           //   ref={(ref) => inputRefs.current[rowData.storesReqItemsId] = ref}
              onChange={(e) => handleTemp("returnQty", e.target.value, rowData,e)}
              onBlur={(e) => handleEdit("returnQty", e.target.value, rowData,e)}
            ></Form.Control>  
          </Form.Group>
          :
          <span>Can't Return</span>
  }
         </span> 
    )
  },
},{
  title: `Status`,
  align:'center',
  render: rowData => {
    return <span>{["Closed","Cancelled","Rejected"].includes(rowData.status) ? `${rowData.status} by ${rowData.closingUser.personName} with Closing Remarks ${rowData.closingRemarks}` : rowData.status}</span>;
     
  },
},{
  title: 'Cancel', 
  align:'center',
  render: rowData => {
    return<> { ( rowData.status == "Closed" || rowData.status == "Cancelled" || rowData.status == "Rejected")  ?  <span>{rowData.status} </span> : <span  ><ImCross  style={{cursor:"pointer",color:"red"}} onClick={showFormHandler(rowData, "close")}></ImCross>  </span>

  }
    </>
  },
   }
]
};


export default ApprovalTable