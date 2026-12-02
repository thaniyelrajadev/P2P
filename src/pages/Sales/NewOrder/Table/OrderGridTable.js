import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import { AiOutlinePullRequest, AiOutlineReconciliation } from 'react-icons/ai'
import { FaDailymotion } from 'react-icons/fa'
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ActionMenu from './ActionMenu';
import { time } from 'framer-motion';
import { render } from '@testing-library/react';
import { Form } from 'react-bootstrap';
// This is the table constant/settings which needed to render table elements

export const OrderGridTable = (showFormHandler, disabledSave = false, defaultValues = {},showCRDate=true) => {

  return [

    {
      title: 'Product',
      align: 'left',
      //val:"productQuantity",
      render: rowData => {
        return <span>{rowData.productQuality}</span>;
      },
    },

    {
      title: 'GSM',
      align: 'right',
      //val:"gsm",
      render: rowData => {
        return <span>{rowData.gsm}</span>;

      },
    },
     {
      title: 'UOM',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.uom}</span>;

      },
    },
    {
      title: 'Size A',
      align: 'right',
      //val:"gsm",
      render: rowData => {
        return <span>{rowData.sizeA}</span>;

      },
    },
    {
      title: 'Size B',
      align: 'right',
      //val:"gsm",
      render: rowData => {
        return <span>{rowData.sizeB}</span>;

      },
    },
    {
      title: 'MOP',
      align: 'left',
      //val:"quantity",
      render: rowData => {
        return (

          <span>{rowData.modeOfPacking}</span>
        )
      },
    },
    {
      title: 'Quantity (MT)',
      align: 'right',
      //val:"quantity",
      render: rowData => {
        return (

          <span>{rowData.quantity}</span>
        )
      },
      renderTotal: (data) => {
        const grandTotal = data.reduce((total, item) => {
          const totalAmt = parseFloat(item?.quantity) || 0
          return total + totalAmt;
        }, 0);
        return <span style={{ display: 'flex', justifyContent: 'flex-end' }}>{grandTotal?.toLocaleString("en-IN")}</span>;
      },
    },
    ...(showCRDate ? [{
      title: "CRDD",
      align: "center",
      render: rowData => {
        return <span>{rowData?.crDate ? new Date(rowData?.crDate).toLocaleDateString('en-GB') : ""}</span>;
      }
    }]:[]),
    ...((defaultValues && defaultValues?.productCategoryId == 4) ? [
      {
        title: 'Amount',
        align: 'right',
        render: rowData => {
          return (
            <span>{rowData?.incentiveAmount ? rowData?.incentiveAmount?.toLocaleString("en-IN") : 0}</span>
          )
        },
      },
    ] : []),

    ...(showCRDate ? [{
      title: "Specs",
      align: "center",
      render: rowData => {
        return <FaIcons.FaInfoCircle onClick={showFormHandler(rowData, "specs", "Update")} style={{ cursor: "pointer", fontSize: "16px", color: (rowData?.specStatus && rowData?.specStatus === "Completed") ? "green" : "red" }} />
      }
    }]:[]),
    ...(!disabledSave ? [
      {
        title: 'Action',
        align: 'center',
        render: rowData => (
          <div style={{ height: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ActionMenu rowData={rowData} showFormHandler={showFormHandler} disabledSave={disabledSave} />
          </div>
        ),
      }
    ] : []),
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
