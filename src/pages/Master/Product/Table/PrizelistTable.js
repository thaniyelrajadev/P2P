import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const PrizelistTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Product Quality',
      align:'center',
      render: rowData => {
        return <span>{rowData.quality}</span>;
      
      },
    },  {
      title: 'GSM',
      align:'center',
      render: rowData => {
        return <span>{rowData.gsm}</span>;
      },
    },
    {
      title: 'Region 1',
      align:'center',
      render: rowData => {
        return <span>{rowData.gstPer}</span>;
      },
    },{
        title: 'Region 2',
      align:'center',
      render: rowData => {
        return <span>{rowData.segment}</span>;
      },
    },
    {
        title: 'Region 3',
        align:'center',
        render: rowData => {
          return <span>{rowData.gstPer}</span>;
        },
      },{
          title: 'Region 4',
        align:'center',
        render: rowData => {
          return <span>{rowData.segment}</span>;
        },
      },
      
   
  ];
};


export default PrizelistTable

