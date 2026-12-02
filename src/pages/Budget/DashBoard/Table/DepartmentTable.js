import React from 'react';

export const DepartmentTable = () => {

    return [
        // {
        //     title: 'Budget Name ',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{`${rowData?.budgetAmount?.budgetMaster?.budgetName}`}</span>;
        //     }
        // },
        // {
        //     title: 'Month',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{`${rowData?.budgetAmount?.budgetMonth}`}</span>;
        //     }
        // },
        {
            title: 'Department Name ',
            align: 'left',
            render: rowData => {
                return <span>{`${rowData?.departmentMaster?.departmentName}`}</span>;
            }
        },
        {
            title: 'Amount',
            align: 'right',
            render: rowData => {
                return <span>{rowData?.utilized?rowData?.utilized?.toLocaleString("en-IN"):0}</span>;
            }
        },
    ];
};


export default DepartmentTable
