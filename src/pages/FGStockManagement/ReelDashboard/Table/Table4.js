import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { Button } from 'react-bootstrap';


export const Table4 = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'MFG. Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.mafDate}</span>;
      },
    },
    {
        title: 'Reel No',
        align:'center',
        render: rowData => {
          return <span>{rowData.reelNumber}</span>;
        },
      },
      {
        title: 'Location',
        align:'center',
        render: rowData => {
          return <span>{rowData.locationMaster?.locationName ?? ''}</span>;
        },
      },
      {
        title: 'Zone',
        align:'center',
        render: rowData => {
          return <span>{rowData.zoneMaster?.zoneName ?? ''}</span>;
        },
      },
      {
        title: 'Weight (Kgs)',
        align:'center',
        render: rowData => {
          return <span onClick={showFormHandler(rowData,actions[2])} style={{ color: 'blue',cursor:"pointer" }}>{rowData.weight}</span>;
        },
      },
   
    ];
  };
  
  export default Table4;
  