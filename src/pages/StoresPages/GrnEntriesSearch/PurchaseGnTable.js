import React from 'react';
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import { AiOutlinePullRequest, AiOutlineReconciliation } from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const PurchaseGnTable = (showFormHandler, actions, isQc) => {
  return [

    {
      title: 'GRN Date',
      align: 'left',
      val: "poNo",
      render: rowData => {
        return <span>{`${rowData?.grnEntry?.receivedDate}`}</span>;
      },
    }, {
      title: 'PO Number',
      align: 'left',
      val: "poNo",
      render: rowData => {
        return <span>{`${rowData?.poItems?.poMaster?.poNo}`}</span>;
      },
    }, {
      title: 'GRN Number',
      align: 'left',
      val: "grnNumber",
      render: rowData => {
        return <span>{`${rowData?.grnEntry?.grnNumber}`}</span>;
      },
    }, {
      title: 'Item Names',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.poItems?.material?.materialName}</span>;
      },
    }, {
      title: 'UOM',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.poItems?.uomDetails?.uomName}</span>;
      },
    },{
      title: 'Received QTY',
      align: 'center',
      render: rowData => (
        <>

<span 
              style={{ cursor: "pointer", color: "blue" }} 
              onClick={showFormHandler(rowData, actions[0])}
            >
              {rowData.receivedQty}
            </span>

         {/*  {(rowData?.poItems?.material?.isQaRequired == 1 && isQc == true) ? (
            <span 
              style={{ cursor: "pointer", color: "blue" }} 
              onClick={showFormHandler(rowData, actions[0])}
            >
              {rowData.receivedQty}
            </span>
          ) : (rowData?.poItems?.material?.isQaRequired == 1 && isQc == false) ? (
            <span>{rowData.receivedQty}</span>
          ) : (rowData?.poItems?.material?.isQaRequired == 0 && isQc == true) ? (
            <span>{rowData.receivedQty}</span>
          ) : (
            <span style={{ cursor: "pointer", color: "blue" }} 
            onClick={showFormHandler(rowData, actions[0])}>{rowData.receivedQty}</span>
          )} */}
        </>
      ),
    },{
      title: 'Accepted Qty',
      align: 'center',
      render: rowData => {
        return <span>{rowData.acceptedQty}</span>;
      },
    }, {
      title: 'Rejected Qty',
      align: 'center',
      render: rowData => {
        return <span>{rowData.rejectedQty}</span>;
      },
    }, {
      title: `Status`,
      align: 'center',
      render: rowData => {
        return <span /* style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData, actions[1])} */>{rowData.grnStatus}</span>;

      },
    }, {
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, actions[2])}></FaIcons.FaEdit>
      },
    }
  ];
};


export default PurchaseGnTable