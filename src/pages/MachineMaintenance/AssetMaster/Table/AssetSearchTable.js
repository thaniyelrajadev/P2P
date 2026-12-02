import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const AssetSearchTable = (showFormHandler,actions) => {
  return [
    {
      title: 'Asset Type',
      align: 'center',
      val:"type",
      render: rowData => {
        return <span>{rowData.type}</span>; 
      },
    },
    {
        title: 'Name',
        align: 'center',
        val:"name",
        render: rowData => {
          return <span>{rowData.name}</span>; 
        },
      },
    {
        title: 'Location',
        align: 'center',
        val:"location",
        render: rowData => {
          return <span>{rowData.location}</span>; 
        },
      },
      
     
    {
      title: 'Sub Location',
      align: 'center',
      val:"subloc",
      render: rowData => {
        return <span>{rowData.subloc}</span>; 
      },
    },
    {
        title: 'Asset Schedule Category',
        align: 'center',
        val:"assetschedule",
        render: rowData => {
          return <span>{rowData.assetschedule}</span>; 
        },
      },
    
      {
        title: 'Asset Schedule Sub Category',
        align: 'center',
        val:"assetsub",
        render: rowData => {
          return <span>{rowData.assetsub}</span>; 
        },
      },
      
      {
        title: 'Parent Asset',
        align: 'center',
        val:"parentasset",
        render: rowData => {
          return <span>{rowData.parentasset}</span>; 
        },
      },
      
      {
        title: 'Asset Status',
        align: 'center',
        val:"assetstatus",
        render: rowData => {
          return <span>{rowData.assetstatus}</span>; 
        },
      },
      
      {
        title: 'Service Provider',
        align: 'center',
        val:"provider",
        render: rowData => {
          return <span>{rowData.provider}</span>; 
        },
      },
      

   

     ];
};



export default AssetSearchTable;
