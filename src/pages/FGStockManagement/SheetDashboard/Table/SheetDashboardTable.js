import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { Button } from 'react-bootstrap';


export const SheetDashboardTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Product',
      align:'left',
      render: rowData => {
        return <span onClick={showFormHandler(rowData,actions[0])} style={{ color: 'blue',cursor:"pointer" }}>{rowData.productMaster?.quality}</span>;
      },
    },
    {
      title: 'Bundles',
      align:'center',
      render: rowData => {
        return <span /* onClick={showFormHandler(rowData,actions[0])} style={{ color: 'blue',cursor:"pointer" }} */>{rowData.balanceBundles}</span>;
      },
      renderTotal: (data) => {
        const balanceBundles = data.reduce((total, item) => total + item.balanceBundles, 0);
        return <span>{balanceBundles}</span>;
      },
    },
    {
      title: 'Reams',
      align:'center',
      render: rowData => {
        return <span /* onClick={showFormHandler(rowData,actions[0])} style={{ color: 'blue',cursor:"pointer" }} */>{rowData.balanceReams}</span>;
      },
      renderTotal: (data) => {
        const balanceReams = data.reduce((total, item) => total + item.balanceReams, 0);
        return <span>{balanceReams}</span>;
      },
    },
    {
      title: 'Weight (KG)',
      align:'center',
      render: rowData => {
        return <span onClick={showFormHandler(rowData,actions[0])} style={{ color: 'blue',cursor:"pointer" }}>{rowData.totalWeight} </span>;
      },
      renderTotal: (data) => {
        const totalWeight = data.reduce((total, item) => {
          const weight = parseFloat(item.totalWeight) || 0;
          return total + weight;
        }, 0).toFixed(2);
        return <span>{totalWeight}</span>;
      },
    },
    ];
  };
  
  export default SheetDashboardTable;
  