import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const GrnInvoiceMapSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Invoice No',
      align:'left',
      render: rowData => {
        return <span>{rowData.invoiceNo}</span>;
      },
    }, {
      title: 'Invoice Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.invoiceDate}</span>;
      },
    },{
        title: 'Supplier Name',
        align:'left',
        render: rowData => {
          return <span>{rowData?.supplier?.supplierName}</span>;
        
        },
      },
    {
      title: 'Supplier Address',
      align:'left',
      render: rowData => {
        return <span>{rowData?.supplier?.supplierAddress}</span>;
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
      title: 'Invoice',
      align:'center',
      render: rowData => {
        
        return (
        <>{<FaIcons.FaFile style={{cursor:"pointer"}} 
          onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaFile>
        }</>)
      },
    },{
        title: 'Status',
        align:'left',
        render: rowData => {
          return <span /* style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[1])} */>{rowData?.statusMaster?.statusName}</span>;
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


export default GrnInvoiceMapSearchTable
