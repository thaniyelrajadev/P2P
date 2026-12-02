import React from 'react';
import GroupAddIcon from '@mui/icons-material/GroupAdd';

export const DashboardTable = (showFormHandler) => {

    return [
        {
            title: 'Financial Year',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.financialYear}</span>;
            }
        },
        {
            title: 'Unit',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.unit}</span>;
            }
        },
        {
            title: 'Budget Name',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.budgetName}</span>;
            }
        },
        {
            title: 'Budget Amount',
            align: 'right',
            render: rowData => {
                return <span>{rowData?.totalBudgetAmount?rowData?.totalBudgetAmount?.toLocaleString("en-IN"):0}</span>;
            }
        },
        {
            title: 'Utilized Amount',
            align: 'right',
            render: rowData => {
                return <span style={{color:'green',cursor:"pointer"}} onClick={showFormHandler(rowData,"Utilized")}>{rowData?.totalUtilized?rowData?.totalUtilized?.toLocaleString("en-IN"):0}</span>;
            }
        },
        {
            title: 'Balance Amount',
            align: 'right',
            render: rowData => {
                return <span>{rowData?.totalBalanceAmount?rowData?.totalBalanceAmount?.toLocaleString("en-IN"):0}</span>;
            }
        },
        {
            title: 'Department',
            align: 'center',
            render: rowData => {
                return <GroupAddIcon onClick={showFormHandler(rowData,"Department")} style={{cursor:"pointer",color:"blue"}}/>;
            }
        },
    ];
};


export default DashboardTable

