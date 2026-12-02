import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

export const OfficevehicleTable= (showFormHandler,actions) => {
 
  return [
    {
      title: 'Unit',
      align:'center',
      render: rowData => { 
        return      <span>{rowData.unit.unitName}</span>;
     } },
     {
      title: 'Gate No',
      align:'center',
      render: rowData => { 
        return <span>{rowData.gate.gateName}</span>;
     } }, 
    {
      title: 'Date ',
      align:'center',
      render: rowData => {
        return <span>{rowData.passDate}</span>;
      },
    }, 
    {
        title: 'Vehicle Number',
        align:'center',
        render: rowData => {
          return <span>{rowData.passType.categoryName==="Internal" || rowData.passType.categoryName==="Call Driver" ? 
          `${rowData.officeVechicle.vechileNo}(${rowData.officeVechicle.vechileAliasName})`: rowData.vechicleNo
            }</span>;
        },},

        {
            title: 'Driver Name',
            align:'center',
            render: rowData => {
              return <span>{rowData.passType.categoryName==="Internal" ? 
              `${rowData.officeVechicle.driverName}`: rowData.driverName
                }</span>;
            },},

            {
                title: 'To Location',
                align:'center',
                render: rowData => {
                  return <span>{rowData.destination}</span>;
                },},

                {
                  title: 'Type',
                  align:'center',
                  render: rowData => {
                    return <span>{rowData.tripType.categoryName}</span>;
                  },},

                {
                  title: 'Start KM',
                  align:'center',
                  render: rowData => {
                    return <span>{rowData.kmStart}</span>;
                  },},

                  {
                    title: 'End KM',
                    align:'center',
                    render: rowData => {
                      return <span>{rowData.kmEnd}</span>;
                    },},

                    {
                      title: 'Total KM',
                      align:'center',
                      render: rowData => {
                        return <span>{rowData.totalKm}</span>;
                      },},
     
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[4])}></FaIcons.FaEdit>
        },
      },
      {
        title: 'Out Time',
        align:'center',
        render: rowData => {
            return  <FaIcons.FaOutdent  onClick={showFormHandler(rowData,actions[1])} style={{ marginLeft: '5px',cursor:"pointer"}}>
            </FaIcons.FaOutdent>
        },
      },
  ];
};


export default OfficevehicleTable;

