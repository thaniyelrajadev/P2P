import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { MdRefresh, MdCheckCircle } from 'react-icons/md';

// This is the table constant/settings which needed to render table elements

export const CustomerLoginTable = (showFormHandler,actions) => {
  return [
    
    {
      title: 'User Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.userName}</span>;
      
      },
    }, {
      title: 'Client Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.mobileNo}</span>;
      },
    }, {
      title: 'Customer Email',
      align:'left',
      render: rowData => {
        return <span>{rowData.emailId}</span>;
      },
    },
    
  ];
};


export default CustomerLoginTable

