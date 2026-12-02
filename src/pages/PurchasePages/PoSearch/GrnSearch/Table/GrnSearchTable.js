import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const GrnSearchTable = (showFormHandler,actions) => {
  return [
    {
        title: 'Unit',
        align:'left',
        render: rowData => {
          return <span>{rowData?.poMaster?.unit}</span>;
        
        },
      },
    {
      title: 'GRN No',
      align:'left',
      render: rowData => {
        return <span>{rowData.grnNumber}</span>;
      
      },
    }, {
      title: 'PO No',
      align:'left',
      render: rowData => {
        return <span>{rowData?.poMaster?.poNo}</span>;
      
      },
    },{
      title: 'Invoice No',
      align:'left',
      render: rowData => {
        return <span>{rowData.invoiceNo}</span>;
      },
    }, {
      title: 'GRN Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.receivedDate}</span>;
      },
    },{
        title: 'Supplier Name',
        align:'left',
        render: rowData => {
          return <span>{rowData?.poMaster?.supplier?.supplierName}</span>;
        
        },
      },
    {
      title: 'Supplier Address',
      align:'left',
      render: rowData => {
        return <span>{rowData?.poMaster?.supplier?.supplierAddress}</span>;
      },
    },{
      title: 'View Items',
      align:'center',
      render: rowData => {
        return (
          <> 
          <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"viewGrn")}></FaIcons.FaEye>
    
           </>)
      },
    },{
        title: 'Status',
        align:'left',
        render: rowData => {
          return <span /* style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[1])} */>{rowData.grnStatus}</span>;
        },
      }, /* {
        title: 'Inward',
        align:'center',
        render: rowData => {
          return <FaIcons.FaFileImport style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2])}></FaIcons.FaFileImport>
        },
      },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
        },
      } */
  ];
};


export default GrnSearchTable