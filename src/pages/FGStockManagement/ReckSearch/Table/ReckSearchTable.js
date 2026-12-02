import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { Button } from 'react-bootstrap';


export const ReckSearchTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unit}</span>;
      },
    },
    {
      title: 'Location',
      align:'left',
      render: rowData => {
        return <span>{rowData.location}</span>;
      },
    },
    {
      title: 'Rack',
      align:'left',
      render: rowData => {
        return <span>{rowData.recknumber}</span>;
      },
    },
    {
      title: 'Grade',
      align:'left',
      render: rowData => {
        return <span>{rowData.grade}</span>;
      },
    },
    {
      title: 'GSM',
      align:'left',
      render: rowData => {
        return <span>{rowData.gsm}</span>;
      },
    },
    {
      title: 'Size A',
      align:'left',
      render: rowData => {
        return <span>{rowData.sizea}</span>;
      },
    },
    {
      title: 'Size B',
      align:'left',
      render: rowData => {
        return <span>{rowData.sizeb}</span>;
      },
    },

    {
        title: 'Pallet',
        align:'center',
       
        render: rowData => { 
          return (
            <> {["Empty"].includes(`${rowData.palletnumber}`) ? <span style={{color:"red"}}>{rowData.palletnumber}</span> :<span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,actions[10])}>{rowData.palletnumber}</span>}
            </>)
       } }, 
       {
        title: 'No.Days',
        align:'left',
        render: rowData => {
          return <span>{rowData.days}</span>;
        },
      },
       {
        title: 'Check Out',
        align:'center',
        render: rowData => {
          return (
            <> {["--"].includes(`${rowData.checkout}`) ? <span >{rowData.checkout}</span> :<Button style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0])}>Check Out</Button>}
            </>)

        },
      },
      
      
    
   
   
      
    ];
  };
  
  export default ReckSearchTable;
  