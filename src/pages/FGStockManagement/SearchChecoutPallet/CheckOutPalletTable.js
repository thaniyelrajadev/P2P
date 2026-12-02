import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const CheckOutPalletTable = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unitName}</span>;
      },
    },
    {
        title: 'Loading Date',
        align:'left',
        render: rowData => {
          return <span>{rowData.loadingDate ?? ''}</span>;
        },
      },
  /*   {
      title: 'Pallet Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.palletMaster?.palletNumber ?? ''}</span>;
      },
    }, */
    {
      title: 'Type',
      align:'left',
      render: rowData => {
        return <span>{rowData.type}</span>;
      },
    },
    {
      title: 'Grade',
      align:'left',
      render: rowData => {
        return <span>{rowData.productMaster?.quality ?? ''}</span>;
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
        return <span>{rowData.sizeA}</span>;
      },
    },
    {
      title: 'Size B',
      align:'left',
      render: rowData => {
        return <span>{rowData.sizeB}</span>;
      },
    },
    {
      title: 'No.Bundles',
      align:'left',
      render: rowData => {
        return <span>{rowData.noBundles}</span>;
      },
    },
    
    {
      title: 'Weight',
      align:'left',
      render: rowData => {
        return <span>{rowData.weight}</span>;
      },
    },
    {
      title: 'Rack Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.rackMaster?.rackNumber ?? ''}</span>;
      },
    },
     
      
      
    
   
   
      
    ];
  };
  
  export default CheckOutPalletTable;
  