import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { Button } from 'react-bootstrap';


export const Table4 = (showFormHandler,actions) => {
  const getRowStyle = (rowData) => {
    const noOfDays = differenceInDays(new Date(), new Date(rowData.mafDate));
    let backgroundColor = '';
    if (noOfDays <= 15) {
      backgroundColor = 'green';
    } else {
      backgroundColor = 'red';
    }
    return {
      backgroundColor: backgroundColor,
      padding: "5px",
      display: "block",
      color: "white"
    };
  };
  
  
  return [
    /* {
        title: 'Pallet Number',
        align:'center',
         render: rowData => {
          return <span>{rowData.palletMaster?.palletNumber}</span>;
        },
      }, */
    {
      title: 'Mfg. Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.mafDate}</span>;
      },
    },
   
    
     
      {
        title: 'Rack No',
        align:'center',
        render: rowData => {
          return <span>{rowData.rackMaster?.rackNumber}</span>;
        },
      },
      {
        title: 'No.Bundle / Reams (KG)',
        align:'center',
        render: rowData => {
          return <span>{rowData.balanceBundles} / {rowData.balanceReams} {rowData.totalWeight}</span>;
        },
      },
      {
        title: 'No of Days',
        align: 'center',
        render: (rowData) => {
          const currentDate = new Date();
          const expecDate = new Date(rowData.mafDate);
          const noOfDays = differenceInDays(currentDate, expecDate);
          return <span style={getRowStyle(rowData)}>{noOfDays}</span>;
        },
      },
   
    ];
  };
  
  export default Table4;
  