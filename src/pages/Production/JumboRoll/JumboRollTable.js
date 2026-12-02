import React from 'react';
import * as FaIcons from 'react-icons/fa'
import { ImCross } from "react-icons/im"
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const JumboRollTable = () => {
  return [
    {
        title: 'date',
        align:'center',
        val:"createdDate",
        render: rowData => {
          return <span>{rowData?.createdDate}</span>;
        },
      },
    {
      title: 'Jumbo Roll Number',
      align:'center',
      val:"jumboRollNumber",
      render: rowData => {
        return <span>{rowData?.jumboRollNumber}</span>;
      },
    }
    
  ];
};


export default JumboRollTable
