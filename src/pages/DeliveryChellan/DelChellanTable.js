import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileAlt, faFingerprint, faMoneyBill, faPrint } from '@fortawesome/free-solid-svg-icons'; // Import the specific icons you want to use
import {FiEdit, FiEdit2, FiTrash2} from 'react-icons/fi';
import * as FaIcons from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { FcViewDetails } from 'react-icons/fc';
import { FiRotateCcw } from 'react-icons/fi';

// This is the table constant/settings which needed to render table elements
export const DelChellanTable = (showFormHandler,isReturn) => {
  return [
    
    {
      title: 'Description',
      render: (rowData) => {
        return <span>{rowData.prodDesc}</span>;
      },
    },/* {
      title: 'Weight',
      align:'right',
      render: (rowData) => {
        return <span>{rowData.prodWeight}</span>;
      },
    }, */
    {
      title: 'HSE/SAC',
      render: (rowData) => {
        return <span>{rowData.hseSacCode}</span>;
      },
    },{
        title: 'Qty',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.prodQty}</span>;
        },
      },/* {
        title: 'Unit',
        render: (rowData) => {
          return <span>{rowData.prodUnit}</span>;
        },
      }, */
      {
        title: 'Rate',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.prodRate}</span>;
        },
      },{
        title: 'Tax Vaue',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.taxValue}</span>;
        },
      },
     /*  {
        title: 'Purpose',
        render: (rowData) => {
          return <span>{rowData.prodPurpose}</span>;
        },
      }, */...( isReturn ? [{
        title: 'Total Rec Qty',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.returnDcReceivedQty}</span>;
        },
      },{
        title: 'Requested Qty',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.totalReqQty}</span>;
        },
      },{
        title: 'Ret. Qty',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.receivedQty}</span>;
        },
      },{
        title: 'Return',
        align:'center',
        render: rowData => {
          const remainingQty =
          (rowData.prodQty || 0) -
          (rowData.returnDcReceivedQty || 0) -
          (rowData.totalReqQty || 0);
    
        const isAllowed = remainingQty > 0;

           return ( <FiRotateCcw  style={{
            cursor: isAllowed ? "pointer" : "not-allowed",
            color: isAllowed ? "blue" : "grey",
            opacity: isAllowed ? 1 : 0.5
          }}   onClick={
            isAllowed
              ? showFormHandler(rowData, "returnQty")
              : undefined
          }></FiRotateCcw>
           );
          },
        }] : [ {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FiEdit2 style={{cursor:"pointer"}} onClick={showFormHandler(rowData, "edit")}></FiEdit2>
        },
      },{
        title: 'Remove',
        align:'center',
        render: rowData => {
          return <FiTrash2 style={{cursor:"pointer"}} onClick={showFormHandler(rowData, "remove")}></FiTrash2>
        },
      } ]),
  ];
};
