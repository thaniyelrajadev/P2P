import React from 'react';
import * as FaIcons from 'react-icons/fa'

export const BudgetDepartmentTable = (showFormHandler) => {

    return [
        {
            title: 'Department',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.departmentMaster?.departmentName}</span>;
            }
        },
        {
            title: 'Display Order',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.displayOrder}</span>;
            }
        },
        {
            title: 'Edit',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
            },
        },
    ];
};


export default BudgetDepartmentTable

