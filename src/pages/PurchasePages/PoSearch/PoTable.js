import React from 'react';
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const OrderTable = (showFormHandler,actions, activityId) => {
  return [
    
    /* {
      title: 'PO Date',
      align:'center',
      val:"poDate",
      render: rowData => {
        return (
        <>      
        <span>{rowData?.poDate.split("-")[2]+"-"+rowData?.poDate.split("-")[1]+"-"+rowData?.poDate.split("-")[0]}</span></>
        )
      },
    }, */
    {
      title: 'PO Date',
      align: 'center',
      val: 'poDate',
      render: rowData => {
        const poDate = rowData?.poDate;
        if (poDate) {
          const parts = poDate.split("-");
          if (parts.length === 3) {
            return <span>{`${parts[2]}-${parts[1]}-${parts[0]}`}</span>;
          }
        }
        return <span>-</span>; // or return null or any placeholder
      },
    },
    {
      title: 'PO Number',
      align:'center',
      val:"poNo",
      render: rowData => {
        return (
          <>
        <>{rowData.isAmendment==="Yes" ? 
        <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"amendmentsView")  }>{rowData.poNo}</span> :
        <span style={{color:"black"}} >{rowData.poNo}</span>
        }</>
        </>
         )}
  },{
    title: 'Pr Number',
    align:'center',
    val:"requestNo",
    render: rowData => {
      return (
        <>
      <>{rowData.requestNo !== "" && rowData.requestNo !== null && rowData.requestNo !== undefined ?
      <span style={{color:"green"}}><br />{`${rowData.requestNo}`}</span> : "NA"}</>
      </>
       )}
},{
      title: 'Company Name',
      align:'center',
      val:"company.companyName",
      render: rowData => {
        return <span>{rowData?.company?.companyName}</span>;
      },
    },
    {
      title: 'Supplier Name',
      align:'center',
      val:"supplier.supplierName",
      render: rowData => {
        return <span>{rowData.supplier?.supplierName}</span>;
      },
    },/* {
      title: 'Gross Amt',
      align:'left',
      val:"grossAmt",
      render: rowData => {
        return <span>{rowData.grossAmt
          .toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>;
      },
    },
    {
      title: 'Net Amt',
      align:'left',
      val:"netAmt",
      render: rowData => {
        return <span>{rowData.netAmt.toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</span>;
      },
    } */{
  title: 'Gross Amt',
  align: 'left',
  val: 'grossAmt',
  render: rowData => {
    const grossAmt = rowData?.grossAmt;
    return (
      <span>
        {typeof grossAmt === 'number'
          ? grossAmt.toLocaleString('en-IN', {
              style: 'decimal',
              maximumFractionDigits: 2,
            })
          : '-'}
      </span>
    );
  },
},
{
  title: 'Net Amt',
  align: 'left',
  val: 'netAmt',
  render: rowData => {
    const netAmt = rowData?.netAmt;
    return (
      <span>
        {typeof netAmt === 'number'
          ? netAmt.toLocaleString('en-IN', {
              style: 'decimal',
              maximumFractionDigits: 2,
            })
          : '-'}
      </span>
    );
  },
}
, {
      title: 'Advance Amount',
      align:'left',
      val:"advanceAmt",
      render: rowData => {
        return <span>{`${rowData.advanceAmt}`}</span>;
      },
    },...([168].includes(activityId) ?[{
      title: 'Status',
      align:'left',
      val:"status",
      render: rowData => {
        return (
        <>{/* !rowData.sentForApproval ? <span style={{color:"grey"}}  >{rowData.status}</span> : */ rowData.isDraft==="Yes" ? "Draft Po":
        ["Awaiting_Approval","Created","Certified","Commercial_And_Purchase_Approved","Commercial_Approved", "HO_Approved", "Purchase_Approved", "Finance_Approved"].includes(`${rowData.status}`) ? 
        <span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[2])}>{rowData.status}</span> :
        <span style={{color:"grey"}}  onClick={showFormHandler(rowData,actions[2])}>{rowData.status}</span>
        }</>
         )},
    },] : [{
      title: 'Status',
      align:'left',
      val:"status",
      render: rowData => {
        return (
        <>{<span style={{color:"grey"}} onClick={showFormHandler(rowData,actions[2])} >{rowData.status}</span>
        }</>
         )},
    }]),
    // {
    //   title: 'Invoice',
    //   align:'center',
   //   
  //  render: rowData => {
    //     return <FaIcons.FaFileInvoice style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"invoice")}></FaIcons.FaFileInvoice>
    //    },
    // },
    ...([167].includes(activityId) ?[
    {
      title: 'Edit',
      align:'center',
    
      render: rowData => {
        return (
        <>{["Awaiting_Approval","Created","Draft_Po"].includes(`${rowData.status}`) ? 
        <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit> :
        <span style={{color:"gray"}} >Cannot Edit</span>
        }</>)
      },
    },/* {
      title: 'Grn',
      align:'center',
      render: rowData => {
        return <FaIcons.FaCentercode style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"AddGrn")}></FaIcons.FaCentercode>
      },}, */{
      title: 'Cancel Po', 
      align:'center',
      
      render: rowData => {
        return  <>{["Cancelled"].includes(`${rowData.status}`) ? 
        <span style={{color:"gray"}} >{rowData.status == "HO_Approved" ? "Cannot Cancel" : rowData.canceledRemarks}</span>:
        <ImCross style={{cursor:"pointer",color:"red"}} onClick={showFormHandler(rowData,"cancelForm")}></ImCross> 
        }</>
       },
    },] : []),
    {
      title: 'PO PR View',
      align:'center',
    //  val:"poNo",
      render: rowData => {
        return (
          <>
        <>{<FaIcons.FaEye style={{cursor:"pointer"}} 
        onClick={showFormHandler(rowData,"viewPr")}></FaIcons.FaEye>
        }</>
        </>
         )}
  },
    {
      title: 'Print Po',
      align:'center',
     // val:"poNo",
      render: rowData => {
        return (
        <>{rowData.isDraft==="Yes" || rowData.status == "Cancelled" ? 
        rowData.status == "Cancelled"  ? "Cannot view cancelled po" :
        <FaIcons.FaEye style={{cursor:"pointer"}} 
        onClick={showFormHandler(rowData,"viewPo")}></FaIcons.FaEye> :
        <FaIcons.FaEye style={{cursor:"pointer"}} 
        onClick={showFormHandler(rowData,"viewPo")}></FaIcons.FaEye>
        }</>)
      },
    },
    // {
    //   title: 'View P.O', 
    //   align:'center',
    //   render: rowData => {
    //     return
    //    ( <> {rowData.isDraft==="Yes" ? 
    //    ( " Please save as Po to View") :
    //     (<FaIcons.FaEye style={{cursor:"pointer"}} 
    //     onClick={showFormHandler(rowData,"viewPo")}></FaIcons.FaEye>)
    //   }</>)}
    // },
      //{
    //   title: 'Po Advance',
    //   align:'center',
    //   render: rowData => {
    //     return <FaIcons.FaMoneyCheck style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"poAdvance")}></FaIcons.FaMoneyCheck>
    //   },
    // },
    {
      title: 'Anexture',
      align:'center',
      render: rowData => {
        
        return (
        <>{<FaIcons.FaFile style={{cursor:"pointer"}} 
          onClick={showFormHandler(rowData,"anexture")}></FaIcons.FaFile>
        }</>)
      },
    },
    ...([167].includes(activityId) ?[ {
      title: 'Quotations',
      align:'center',
      render: rowData => {
        return (
          <>
            {["Created"].includes(`${rowData.status}`)  ?<FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[3])}></FaIcons.FaUpload>
              : <FaIcons.FaEye onClick={showFormHandler(rowData,actions[3])} style={{cursor:"pointer"}} >
              
            </FaIcons.FaEye>}
          </>
        );
        // return (
        // <>{<FaIcons.FaFile style={{cursor:"pointer"}} 
        //   onClick={showFormHandler(rowData,actions[3])}></FaIcons.FaFile>
        // }</>)
      },
    },
    // {
    //   title: 'Quotations',
    //   align:'center',
    //   render: rowData => {
    //     return 
    //     (<span>
    //      {rowData.isDraft==="Yes" ? " Please save as Po to Upload" :<FaIcons.FaFile style={{cursor:"pointer"}} 
    //       onClick={showFormHandler(rowData,actions[3])}></FaIcons.FaFile>}
    //       </span>)
    //   },
    // },
    {
      title: 'Amendment',
      align:'center',
      render: rowData => {
        return (
        <>{rowData.isDraft==="Yes" || rowData.status == "Cancelled" ? 
        rowData.status == "Cancelled"  ? "Cannot Amend cancelled po" :
        " Please save as Po to Amend" :
        <FaIcons.FaFolderPlus style={{cursor:"pointer"}} 
        onClick={showFormHandler(rowData,"amendment")}></FaIcons.FaFolderPlus>
        }</>)
      },
    },] : [168].includes(activityId) ?[ {
      title: 'Quotations',
      align:'center',
      render: rowData => {
        return (
          <>
            {["Created"].includes(`${rowData.status}`)  ?<FaIcons.FaUpload style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[3])}></FaIcons.FaUpload>
              : <FaIcons.FaEye onClick={showFormHandler(rowData,actions[3])} style={{cursor:"pointer"}} >
              
            </FaIcons.FaEye>}
          </>
        );
      
      },
    }] :[]),
    // {
    //   title: 'Amendment',
    //   align:'center',
    //   render: rowData => {
    //     return 
    //    ( <span>
    //       {rowData.isDraft==="Yes" ? " Please save as Po to Amend" :<FaIcons.FaFolderPlus style={{cursor:"pointer"}} 
    //     onClick={showFormHandler(rowData,"amendment")}></FaIcons.FaFolderPlus>
    //     }</span>)
    //    },
    // },
    // {
    //   title: 'Grn Entry',
    //   align:'center',
    //   render: rowData => {
    //     return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={rowData.poType != "Service_Purchase_Order" ? showFormHandler(rowData,actions[1],"PO") :  showFormHandler(rowData,actions[1],"SERVICE")}></FaIcons.FaEdit>
    //   },
    // }
    
  ];
};


export default OrderTable