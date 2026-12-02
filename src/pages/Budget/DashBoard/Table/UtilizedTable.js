import React from 'react';

export const UtilizedTable = (showFormHandler) => {

    return [
        // {
        //     title: 'Budget Name ',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{`${rowData?.budgetAmount?.budgetMaster?.budgetName}`}</span>;
        //     }
        // },
        {
            title: 'Month',
            align: 'left',
            render: rowData => {
                return <span>{`${rowData?.budgetMonth}`}</span>;
            }
        },
        // {
        //     title: 'Department Name ',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{`${rowData?.departmentMaster?.departmentName}`}</span>;
        //     }
        // },
        {
            title: 'Amount',
            align: 'right',
            render: rowData => {
                return <span style={{color:'green',cursor:"pointer"}} onClick={showFormHandler(rowData,"UtilizedCal")}>{rowData?.utilized?rowData?.utilized?.toLocaleString("en-IN"):0}</span>;
            }
        },
    ];
};


export default UtilizedTable
