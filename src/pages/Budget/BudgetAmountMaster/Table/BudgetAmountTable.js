import React from 'react';
import * as FaIcons from 'react-icons/fa'
import AddBoxIcon from '@mui/icons-material/AddBox';

export const BudgetAmountTable = (showFormHandler, activityId) => {

    const checkCurrentMonth = (entry) => {
        const monthNames = ["January", "February", "March", "April", "May", "June","July", "August", "September", "October", "November", "December"];
        const entryMonth = monthNames.findIndex(m => m.toLowerCase() === entry.budgetMonth.toLowerCase()) + 1;
        const [startYearShort] = entry.financialYear.split("/");
        const startYear = 2000 + parseInt(startYearShort);
        const entryYear = (entryMonth >= 4) ? startYear : startYear + 1;
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth() + 1;
        const currentYear = currentDate.getFullYear();
    
        return (entryYear > currentYear) ||
               (entryYear === currentYear && entryMonth >= currentMonth);
    };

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
            val: "budgetMaster.budgetName",
            render: rowData => {
                return <span>{rowData?.budgetMaster?.budgetName}</span>;
            }
        },
        {
            title: 'Month',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.budgetMonth}</span>;
            }
        },
        {
            title: 'Amount',
            align: 'right',
            render: rowData => {
                return <span>{rowData?.budgetAmount?rowData?.budgetAmount?.toLocaleString("en-IN"):0}</span>;
            }
        },{
            title: 'Carry Forward',
            align: 'center',
            render: rowData => {
                return <span style={{ cursor: "pointer",color: "blue", align : "center" }} onClick={showFormHandler(rowData, "carryForward")}>{rowData?.carryForward}</span>;
            }
        },
        {
            title: 'Balance',
            align: 'right',
            render: rowData => {
                return <span>{rowData?.balanceAmount?rowData?.balanceAmount?.toLocaleString("en-IN"):0}</span>;
            }
        },
        {
            title: 'Utilized',
            align: 'right',
            render: rowData => {
                return <span onClick={showFormHandler(rowData, "Utilized")} style={{color:"green",cursor:"pointer"}}>{rowData?.utilized?rowData?.utilized?.toLocaleString("en-IN"):0}</span>;
            }
        },{
            title: 'Pipe Line',
            align: 'right',
            render: rowData => {
                return <span onClick={showFormHandler(rowData, "ViewPipe")} style={{color:"green",cursor:"pointer"}}>{rowData?.totalPrice?rowData?.totalPrice?.toLocaleString("en-IN"):0}</span>;
            }
        },
       ...( [103].includes(activityId) ?[ {
            title: 'Amendment',
            align: 'center',
            render: rowData => {
                return <AddBoxIcon onClick={showFormHandler(rowData, "Ammendment")} style={{ cursor: "pointer", color: "blue" }} />;
            }
        },]:[]),
        {
            title: 'View PR',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEye style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "ViewPr")}></FaIcons.FaEye>
            },
        },
        ...( [103].includes(activityId) ?[ {
            title: 'Status',
            align: 'center',
            val:"status",
            render: rowData => {
                const edit = checkCurrentMonth(rowData)
                return rowData?.status!="Closed" && edit? <span onClick={showFormHandler(rowData, "Status")} style={{ cursor: "pointer", color: "blue" }}>{rowData?.status ? rowData?.status : "Created"}</span>:rowData?.status=="Closed" ? <span style={{  color: "red" }}>{rowData?.status}</span>:<span style={{  color: "blue" }}>{rowData?.status}</span>;
            }
        },
        {
            title: 'Edit',
            align: 'center',
            render: rowData => {
                const edit = checkCurrentMonth(rowData)
                return rowData?.status!="Closed" && edit?<FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>:<span style={{color:"grey"}}>Cannot Edit</span>
            },
        },]:[]),
    ];
};


export default BudgetAmountTable

