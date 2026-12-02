import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { Button } from 'react-bootstrap';


export const Table2 = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'GSM',
      align:'center',
      render: rowData => {
        return <span>{rowData.gsm}</span>;
      },
    },
    {
        title: 'Weight (Kgs)',
        align:'center',
        render: rowData => {
          return <span onClick={showFormHandler(rowData,actions[1])} style={{ color: 'blue',cursor:"pointer" }}>{rowData.weight}</span>;
        },
      },
   
    ];
  };
  
  export default Table2;
  