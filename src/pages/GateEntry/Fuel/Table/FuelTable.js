import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

export const FuelTable= (showFormHandler,actions) => {
  
  return [
    {
      title: 'Unit',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.unit.unitName}</span>;
     } },{
      title: 'Gate No',
      align:'center',
      render: rowData => { 
        return <span>{rowData.gate.gateName}</span>;
     } },

    {
      title: 'Date ',
      align:'center',
      render: rowData => {
        return <span>{rowData.entryDate}</span>;
      },
    }, 

    {
        title: 'Vehicle Number',
        align:'center',
        render: rowData => {
          return <span>{rowData.vechicleNo}</span>;
        },},
        
        {
            title: 'Quantity',
            align:'center',
            render: rowData => {
              return <span>{rowData.qty}</span>;
            },},

            {
                title: 'Amount',
                align:'center',
                render: rowData => {
                  return <span>{rowData.amount}</span>;
                },},

                {
                  title: 'Type',
                  align:'center',
                  render: rowData => {
                    return <span>{rowData.fuelType.categoryName}</span>;
                  },},
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[4])}></FaIcons.FaEdit>
        },
      },
      {
        title: 'Delete',
        align:'center',
        render: rowData => {
            return  <FaIcons.FaTrashAlt  onClick={showFormHandler(rowData,actions[2])} style={{ marginLeft: '5px',cursor:"pointer"}}>
            </FaIcons.FaTrashAlt>
        },
      },
  ];
};


export default FuelTable;

