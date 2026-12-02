import React from 'react';

export const BudgetMonthDepartmentMappingTable = (showFormHandler) => {

    return [
        {
            title: 'Budget Name ',
            align: 'left',
            render: rowData => {
                return <span>{`${rowData?.budgetAmount?.budgetMaster?.budgetName}`}</span>;
            }
        },
        {
            title: 'Month',
            align: 'left',
            render: rowData => {
                return <span>{`${rowData?.budgetAmount?.budgetMonth}`}</span>;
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
                return <span style={{color:'green',cursor:"pointer"}} onClick={showFormHandler(rowData,"UtilizedIndentCal")}>{rowData?.utilized?rowData?.utilized?.toLocaleString("en-IN"):"0"}</span>;
            }
        },
    ];
};


export default BudgetMonthDepartmentMappingTable
