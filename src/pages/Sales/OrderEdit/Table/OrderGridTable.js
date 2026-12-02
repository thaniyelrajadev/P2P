import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa'
import ActionMenu from '../../NewOrder/Table/ActionMenu';
// This is the table constant/settings which needed to render table elements

export const OrderGridTable = (showFormHandler,actions) => {
  
  return [

    {
      title: 'Product Quality',
      align:'left',
      //val:"productQuantity",
      render: rowData => {
        return <span>{rowData.productQuality}</span>;
      },
    },
    {
      title: 'Grain',
      align:'left',
      //val:"productQuantity",
      render: rowData => {
        return <span>{rowData.grain}</span>;
      },
    },
   {
      title: 'GSM',
      align:'right',
      //val:"gsm",
      render: rowData => {
        return <span>{rowData.gsm }</span>;
      
      },
    },
    {
      title: 'Size A',
      align:'right',
      //val:"gsm",
      render: rowData => {
        return <span>{rowData.sizeA}</span>;
      
      },
    },
    {
      title: 'SizeB',
      align:'right',
      //val:"gsm",
      render: rowData => {
        return <span>{rowData.sizeB}</span>;
      
      },
    },
    {
      title: 'MOP',
      align:'left',
      //val:"quantity",
      render: rowData => {
        return (
        
        <span>{rowData.modeOfPacking}</span>
        )
      },
    },
      {
        title: 'Quantity',
        align:'right',
        //val:"quantity",
        render: rowData => {
          return (
          
          <span>{rowData.quantity}</span>
          )
        },
      },
     
      {
        title: 'CRD',
        align: 'center',
        //val:"ccd",
        render: (rowData) => {
          return <span >{rowData.crDate}</span>;
        },
      },
      {
      title: 'Action',
      align: 'center',
      render: rowData => <ActionMenu rowData={rowData} showFormHandler={(data,type)=>showFormHandler(data,type)} />,
    },
      // {
      //   title: 'Office Use',
      //   align:'center',
      //   render: rowData => {
      //     return <FaIcons.FaLayerGroup style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Office")}></FaIcons.FaLayerGroup>
      //   },
      // } ,
      // {
      //   title: 'Delete',
      //   align:'center',
      //   render: rowData => {
      //     return <FaIcons.FaTrashAlt style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Delete")}></FaIcons.FaTrashAlt>
      //   },
      // } ,
      // {
      //   title: 'Edit',
      //   align:'center',
      //   render: rowData => {
      //     return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
      //   },
      // } 
    ];
  };
  
  export default OrderGridTable;
  