import React from 'react';
import * as FaIcons from 'react-icons/fa'

export const BudgetUserTable = (showFormHandler) => {

    return [
        {
            title: 'User Name',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.user?.personName}</span>;
            }
        },
        {
            title: 'Delete',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaTrash style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Delete")}></FaIcons.FaTrash>
            },
        },
    ];
};


export default BudgetUserTable

