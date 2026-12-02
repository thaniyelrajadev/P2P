import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import { AiOutlinePullRequest, AiOutlineReconciliation } from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const ProductTable = (showFormHandler, actions) => {
  return [
     {
      title: 'Product Category',
      align: 'left',
      val :"productGroup.groupName",
      render: rowData => {
        return <span>{rowData?.productGroup?.groupName}</span>;

      },
    },
    {
      title: 'Unit',
      align: 'center',
      render: rowData => {
        return <span>{rowData.machineName}</span>;

      },
    },
    {
      title: 'Product Code',
      align: 'left',
      render: rowData => {
        return <span>{rowData.productCode}</span>;

      },
    }, {
      title: 'Quality',
      align: 'left',
       val :"quality",
      render: rowData => {
        return <span>{rowData.quality}</span>;
      },
    },
    {
      title: 'GST %',
      align: 'right',
      render: rowData => {
        return <span>{rowData.gstPercentage}</span>;
      },
    }, {
      title: 'HSN Code',
      align: 'center',
      render: rowData => {
        return <span>{rowData.hsnCode}</span>;
      },
    },

    /*    {
          title: 'Region Rate',
          align:'center',
  
            render: rowData => {
              return <FaIcons.FaRegAddressCard style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaRegAddressCard>
            }, 
               }, */
    // {
    //   title: 'RMS',
    //   align: 'center',

    //   render: rowData => {
    //     return <FaIcons.FaAdjust style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, actions[5])}></FaIcons.FaAdjust>
    //   },
    // },

    /*      {
            title: 'Assign Product',
            align:'center',
    
              render: rowData => {
                return <FaIcons.FaProductHunt style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2])}></FaIcons.FaProductHunt>
              },      }, */
    // {
    //   title: 'View',
    //   align: 'center',
    //   render: rowData => {
    //     return <FaIcons.FaEye style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, actions[4])}></FaIcons.FaEye>
    //   },
    // },
    {
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, actions[3])}></FaIcons.FaEdit>
      },
    }
  ];
};


export default ProductTable

