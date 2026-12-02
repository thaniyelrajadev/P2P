import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { Button } from 'react-bootstrap';


export const AgingreelDashboardTable = (showFormHandler,actions) => {
 
  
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
  
  export default AgingreelDashboardTable;
  