import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileAlt, faFingerprint, faMoneyBill, faPrint } from '@fortawesome/free-solid-svg-icons'; // Import the specific icons you want to use
import {FiEdit, FiEdit2, FiTrash2} from 'react-icons/fi';
import * as FaIcons from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { FcViewDetails } from 'react-icons/fc';
import { FiRotateCcw } from 'react-icons/fi';

// This is the table constant/settings which needed to render table elements
export const ApproveDcItemTable = () => {
  return [
    
    {
      title: 'Description',
      render: (rowData) => {
        return <span>{rowData.prodDesc}</span>;
      },
    },{
      title: 'Weight',
      align:'right',
      render: (rowData) => {
        return <span>{rowData.prodWeight}</span>;
      },
    },
    {
      title: 'HSE/SAC',
      render: (rowData) => {
        return <span>{rowData.hseSacCode}</span>;
      },
    },{
        title: 'Qty',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.prodQty}</span>;
        },
      },{
        title: 'Unit',
        render: (rowData) => {
          return <span>{rowData.prodUnit}</span>;
        },
      },
      {
        title: 'Rate',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.prodRate}</span>;
        },
      },{
        title: 'Tax Vaue',
        align:'right',
        render: (rowData) => {
          return <span>{rowData.taxValue}</span>;
        },
      },
      {
        title: 'Purpose',
        render: (rowData) => {
          return <span>{rowData.prodPurpose}</span>;
        },
      },
  ];
};

