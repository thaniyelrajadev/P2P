import React from 'react';
import * as FaIcons from 'react-icons/fa'
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import PersonIcon from '@mui/icons-material/Person';

export const BudgetMasterTable = (showFormHandler) => {

    return [
        {
            title: 'Unit Name',
            align: 'left',
            val:"unit",
            render: rowData => {
                return <span>{rowData?.unit}</span>;
            }
        },
        {
            title: 'Budget Name',
            align: 'left',
            val:"budgetName",
            render: rowData => {
                return <span>{rowData?.budgetName}</span>;
            }
        },
        {
            title: 'Description',
            align: 'left',
            val:"description",
            render: rowData => {
                return <span>{rowData?.description}</span>;
            }
        },
        {
            title: 'Department',
            align: 'center',
            render: rowData => {
                return <GroupAddIcon onClick={showFormHandler(rowData,"Department")} style={{cursor:"pointer",color:"blue"}}/>;
            }
        },
        {
            title: 'Users',
            align: 'center',
            render: rowData => {
                return <PersonIcon onClick={showFormHandler(rowData,"User")} style={{cursor:"pointer",color:"blue"}}/>;
            }
        },
        {
            title: 'Status',
            align: 'center',
            render: rowData => {
                return <span style={{color:"blue"}}>{rowData?.isActive=="Yes"?"Active":"In Active"}</span>;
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


export default BudgetMasterTable

