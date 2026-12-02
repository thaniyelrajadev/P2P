import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const ComplaintSearchTable = (showFormHandler, actions) => {
  return [
    {
      title: 'Complaint No',
      align: 'center',
      val: "complaintNo",
      render: rowData => {
        return <span>{rowData.complaintNo}</span>;
      },
    },
    {
      title: 'Date',
      align: 'center',
      val: "complaintdate",
      render: rowData => {
        return <span>{rowData.complaintdate}</span>;
      },
    },

    {
      title: 'Machine',
      align: 'center',
      val: "machine",
      render: rowData => {
        return <span>{rowData.machine}</span>;
      },
    },
    {
      title: 'Department',
      align: 'center',
      val: "department",
      render: rowData => {
        return <span>{rowData.department}</span>;
      },
    },
    {
      title: 'Assign',
      align: 'center',
      val: "assign",
      render: rowData => {
        return <FaIcons.FaPersonBooth style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "assign")}></FaIcons.FaPersonBooth>
      },

    },

    {
      title: 'resolve',
      align: 'center',
      val: "resolve",
      render: rowData => {
        return <FaIcons.FaResolving style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "resolve")}></FaIcons.FaResolving>
      },
    },
    {
      title: 'Categories',
      align: 'center',
      val: "categories",
      render: rowData => {
        return <FaIcons.FaList style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "categories")}></FaIcons.FaList>
      },
    },
    {
      title: 'Lessons',
      align: 'center',
      val: "lessons",
      render: rowData => {
        return <FaIcons.FaIcons style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "lessons")}></FaIcons.FaIcons>
      },
    },

    {
      title: 'Images',
      align: 'center',
      val: "images",
      render: rowData => {
        return <FaIcons.FaImages style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "images")}></FaIcons.FaImages>
      },
    },
    {
      title: 'Status',
      align:'center',
      render: rowData => {
        return (
          <> {["Closed"].includes(`${rowData.status}`) ? <span style={{ cursor: "pointer" }}>{rowData.status}</span> :<span style={{cursor:"pointer",color:"blue"}} onClick={showFormHandler(rowData,"status")}>{rowData.status}</span>}
           </>)
        
      },
    },



  ];
};



export default ComplaintSearchTable;
