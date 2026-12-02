import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

export const Personaltable= (showFormHandler,actions) => {
  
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
      title: 'Person Name',
      align:'center',
      render: rowData => {
        return <span>{rowData.personName}</span>;
      },
    }, 

    {
        title: 'Contact Number',
        align:'center',
        render: rowData => {
          return <span>{rowData.contactNo}</span>;
        },},
        
        {
            title: 'Company',
            align:'center',
            render: rowData => {
              return <span>{rowData.companyName}</span>;
            },},

            {
                title: 'Address',
                align:'center',
                render: rowData => {
                  return <span>{rowData.address}</span>;
                },},

                {
                  title: 'Department',
                  align:'center',
                  render: rowData => {
                    return <span>{rowData.department}</span>;
                  },},
                  {
                    title: 'Emp Name',
                    align:'center',
                    render: rowData => {
                      return <span>{rowData.empName}</span>;
                    },},
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[4])}></FaIcons.FaEdit>
        },
      },
      {
        title: 'In Time',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaBusinessTime style={{cursor:"pointer"}}></FaIcons.FaBusinessTime>
          </span> 
       } },

      {
        title: 'Out Time',
        align:'center',
        render: rowData => { 
          return  <span>  <FaIcons.FaOutdent style={{cursor:"pointer"}}></FaIcons.FaOutdent>
          </span> 
       } }, 
  ];
};


export default Personaltable;

