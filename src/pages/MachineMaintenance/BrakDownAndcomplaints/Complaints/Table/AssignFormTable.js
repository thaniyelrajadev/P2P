import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const AssignFormTable = (showFormHandler, actions) => {
  return [
    {
      title: 'Sub Task',
      align: 'center',
      val: "subTask",
      render: rowData => {
        return <span>{rowData.subTask}</span>;
      },
    },
    {
      title: 'Assign Date Time',
      align: 'center',
      val: "AssignDateTime",
      render: rowData => {
        return <span>{rowData.AssignDateTime}</span>;
      },
    },

    {
      title: 'Assign Person',
      align: 'center',
      val: "AssignedPerson",
      render: rowData => {
        return <span>{rowData.AssignedPerson}</span>;
      },
    },
   

  ];
};



export default AssignFormTable;
