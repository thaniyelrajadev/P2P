import React from 'react';
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const CatSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Category Name',
      align:'center',
      val:"categoryName",
      render: rowData => {
        return <span>{rowData.categoryName}</span>;
      },
    },{
        title: 'Category Type',
        align:'center',
        val:"categoryType",
        render: rowData => {
          return <span>{rowData.categoryType}</span>;
        },
      },{
        title: 'Order Number',
        align:'center',
        val:"orderNo",
        render: rowData => {
          return <span>{rowData.orderNo}</span>;
        },
      },{
        title: 'Edit',
        align:'center',
        render: rowData => {
          return (
          <>{<FaIcons.FaEdit style={{cursor:"pointer"}} 
            onClick={showFormHandler(rowData,actions[0])}></FaIcons.FaEdit>
          }</>)
        },
      },
]
};


export default CatSearchTable