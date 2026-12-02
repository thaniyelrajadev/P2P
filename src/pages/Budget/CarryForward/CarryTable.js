import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const CarryTable = () => {
  return [
      {
      title: 'Budget Name',
      align:'center',
      render: rowData => {
        return <span>{rowData?.currentBudget?.budgetMaster?.budgetName}</span>;
      
      },
    },{
      title: 'Budget Month',
      align:'center',
      render: rowData => {
        return <span>{rowData?.currentBudget?.budgetMonth}</span>;
      
      },
    },  {
        title: 'Carry Forward',
        align:'center',
        render: rowData => {
          return <span>{rowData?.carryForwardBudget?.budgetMaster?.budgetName}</span>;
        
        },
      }, {
        title: 'Carry Budget Month',
        align:'center',
        render: rowData => {
          return <span>{rowData?.carryForwardBudget?.budgetMonth}</span>;
        
        },
      },
       {
      title: 'Carry Frward Amount',
      align:'center',
      render: rowData => {
        return <span>{rowData.carryForwardAmount}</span>;
      },
    }
  ];
};


export default CarryTable