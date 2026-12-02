import React from 'react';


// This is the table constant/settings which needed to render table elements

export const ViewPoItemTable = (actions,showFormHandler) => {
  
  return [
    {
      title: 'PO Number',
      align:'center',
      render: rowData => {
        return <span>{rowData?.poMaster?.poNo}</span>;
      
      },
    },{
      title: 'Item Names',
      align:'center',
      render: rowData => {
        return <span>{rowData?.material?.materialName}</span>;
      },
    },{
      title: 'UOM',
      align:'center',
      render: rowData => {
        return <span>{rowData?.uomDetails?.uomName}</span>;
      },
    },{
      title: 'GRN QTY',
      align:'center',
      render: rowData => {
        return <span style={{color:"blue", cursor:"pointer"}} onClick={showFormHandler(rowData, "prDetails")}>{rowData.grnQty}</span>;
      },
    },{
      title: 'Total GRN QTY',
      align:'center',
      render: rowData => {
        return <span /* style={{color:"blue", cursor:"pointer"}} onClick={showFormHandler(rowData, "loadAllPr")} */>{rowData.acceptedQty}</span>;
      },
    },{
        title: `Status`,
        align:'center',
        render: rowData => {
          return <span>{rowData.status}</span>;
           
        },
      },
  ]
};

export default ViewPoItemTable ;
