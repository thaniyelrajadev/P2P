import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'




export const ReelDashboardTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Product',
      align:'left',
      render: rowData => {
        return <span>{rowData.productMaster?.quality}</span>;
      },
    },
    {
      title: 'Weight (Kgs)',
      align:'center',
      render: rowData => {
        return <span onClick={showFormHandler(rowData,actions[0])} style={{ color: 'blue',cursor:"pointer" }}>{rowData.weight}</span>;
      },
    },
    ];
  };
  
  export default ReelDashboardTable;
  