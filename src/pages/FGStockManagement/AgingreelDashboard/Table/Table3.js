
import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { Button } from 'react-bootstrap';


export const Table3 = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Product',
      align:'left',
      render: rowData => {
        return <span>{rowData.productMaster?.quality}</span>;
      },
    },
   
      {
      title: 'Mfg. Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.mafDate}</span>;
      },
    },
   
    {
      title: 'Size a',
      align:'center',
      render: rowData => {
        return <span>{rowData.sizeA}</span>;
      },
    },
  
   {
      title: 'Weight',
      align:'center',
      render: rowData => {
        return <span>{rowData.weight}</span>;
      },
    },
   
    ];
  };
  
  export default Table3;
  