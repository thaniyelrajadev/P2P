import React from 'react';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import * as FaIcons from 'react-icons/fa'

export const MonthDepartIndentMapTable = (showFormHandler) => {

    return [
        {
            title: 'Budget Name',
            align:'center',
            render: rowData => {
              return <span>{rowData?.budgetMaster?.budgetName}</span>;
            
            },
          }, 
          {
            title: 'User Name',
            align:'left',
            val:"user.userName",
            render: rowData => {
              return <span>{rowData?.user?.userName}</span>;
            
            },
          },
          {
            title: 'Request No',
            align: 'center',
            render: rowData => {
              return (
                <>
                  {rowData.amendVersion > 0 
                    ? <span style={{cursor:"pointer", color:"blue"}} onClick={showFormHandler(rowData,"listAmend")}>{rowData.requestNo}</span> 
                    : <span>{rowData.requestNo}</span>}
                </>
              );
            },
          },
          {
            title: 'Unit',
            align:'center',
            render: rowData => {
              return <span>{rowData.unit}</span>;
            },
          }, {
            title: `Request Date`,
            align:'center',
            render: rowData => {
              return <span>{rowData?.requestDate.split("-")[2]+"-"+rowData?.requestDate.split("-")[1]+"-"+rowData?.requestDate.split("-")[0]}</span>;
            },
          }, 
          {
            title: 'Department',
            align:'center',
            render: rowData => {
              return <span>{rowData?.reqDepartment?.departmentName}</span>;
            },
          },{
            title: 'Amount',
            align: 'center',
            render: rowData => {
              return <span>{Number(rowData?.totalPrice).toFixed(2)}</span>;
            },
            renderTotal: (data) => {
              const totalPrice = data.reduce((total, item) => total + item.totalPrice, 0);
              return <span>{totalPrice.toFixed(2)}</span>;
            },
          }
          ,{
            title: 'Print PR',
            align:'center',
            render: rowData => {
              return (
              <>{
              <FaIcons.FaPrint style={{cursor:"pointer"}} 
              onClick={showFormHandler(rowData,"viewPr")}></FaIcons.FaPrint>
              }</>)
            },
          }
    ];
};


export default MonthDepartIndentMapTable

