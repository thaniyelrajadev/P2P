import React from 'react';

export const DepartmentWiseUtilizedAmountTable = () => {

    return [
        {
            title: 'Budget Name ',
            align: 'left',
            render: rowData => {
                return <span>{`${rowData?.budgetMaster?.budgetName}`}</span>;
            }
        },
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
                return <span>{rowData?.utilized?rowData?.utilized?.toLocaleString("en-IN"):"0"}</span>;
            }
        },
    ];
};


export default DepartmentWiseUtilizedAmountTable
