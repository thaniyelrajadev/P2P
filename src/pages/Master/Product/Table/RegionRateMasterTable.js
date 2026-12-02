import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  // InputGroup,
  // FormControl
} from "react-bootstrap"
// This is the table constant/settings which needed to render table elements

export const RegionRateMasterTable = (showFormHandler, actions) => {
  return [
    {
        title: 'Region Name',
        align: 'center',
        render: rowData => {
          return <span>{rowData.regionName}</span>;
        },
      },
   
    ,
    {
      title: "GSM From",
      align: "center",
      render: rowData => {
        return <span>{rowData.gsmFrom}</span>;
      },
    },
    {
      title: "GSM To",
      align: "center",
      render: rowData => {
        return <span>{rowData.gsmTo}</span>;
      },
    },
    {
      title: "Sheet Price",
      align: "center",
      render: rowData => {
        return <span>{rowData.price}</span>;
      },
    },
    {
      title: "Reel Price",
      align: "center",
      render: rowData => {
        return <span>{rowData.reelPrice}</span>;
      },
    },
    
{
      title: "Export Price",
      align: "left",
      render: rowData => {
        return <span>{rowData.exportPrice}</span>;
      },
    }, 

{
  title: "Discount",
  align: "left",
  render: rowData => {
    return <span>{rowData.discountPrice}</span>;
  },
}, 
{
  title: 'Edit',
  align:'center',
  render: rowData => {
    return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
  },
}
  ];
};


export default RegionRateMasterTable

