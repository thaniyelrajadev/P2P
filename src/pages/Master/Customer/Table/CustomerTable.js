import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import { MdRefresh, MdCheckCircle } from 'react-icons/md';
import CustomerMenu from '../CustomerMenu';

// This is the table constant/settings which needed to render table elements

export const CustomerTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Type',
      align:'left',
      val:"customerType",
      render: rowData => {
        return <span>{rowData.customerType}</span>;
      
      },
    },
    {
      title: 'Customer Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.customerName}</span>;
      
      },
    }, {
      title: 'Contact No',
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
    {
      title: 'Customer Category',
      align:'center',
      render: rowData => {
        return <span>{rowData.customerCategory}</span>;
      },
    },{
      title: 'Customer Segment',
      align:'center',
      render: rowData => {
        return <span>{rowData.customerSegment}</span>;
      },
    },{
      title: 'Customer Status',
      align:'center',
      render: rowData => {
        return <span>{rowData.custStatus}</span>;
      },
    }
      /* {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaEdit>
        },
      }, {
        title: 'Resent OTP',
        align:'center',
        render: rowData => {
          return <MdRefresh style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2])}></MdRefresh>
        },
      },{
        title: 'OTP Verify',
        align:'center',
        render: rowData => {
          return <MdCheckCircle style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[3])}></MdCheckCircle>
        },
      } */,{
        title: 'Action',
        align: 'center',
        render: rowData => <CustomerMenu rowData={rowData} showFormHandler={(data,type)=>showFormHandler(data,type)} />,
      }
  ];
};


export default CustomerTable

