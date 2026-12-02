import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import { AiOutlinePullRequest, AiOutlineReconciliation } from 'react-icons/ai'
import { FaDailymotion } from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const CountrySearchTable = (showFormHandler, actions) => {



  return [

    {
      title: 'Country Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData.countryName}</span>;
      },
    }, {
      title: 'Currency Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.currency?.currencyName}</span>;
      },
    }, {
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, actions[1])}></FaIcons.FaEdit>
      },
    },
    {
      title: 'Delete',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaTrash style={{ cursor: "pointer",color:"red" }} onClick={showFormHandler(rowData, actions[2])}></FaIcons.FaTrash>
      },
    }
  ];
};

export default CountrySearchTable;
