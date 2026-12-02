import * as FaIcons from 'react-icons/fa'

export const PriceMasterTable = (showFormHandler) => {
    return [
        {
            title: 'Request Name',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.requestName}</span>;

            },
        },
        {
            title: 'Product Category',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.productGroupMaster?.groupName}</span>;

            },
        },
        {
            title: 'Revised On',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.revisedOn ? new Date(rowData?.revisedOn)?.toLocaleDateString("en-GB") : ""}</span>;

            },
        },
        {
            title: 'Valid From',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.validFrom ? new Date(rowData?.validFrom)?.toLocaleDateString("en-GB") : ""}</span>;

            },
        },
        {
            title: 'Valid To',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.validTo ? new Date(rowData?.validTo)?.toLocaleDateString("en-GB") : ""}</span>;

            },
        },
        {
            title: 'Edit',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
            },
        },
        {
            title: 'Create New Price',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaMoneyBill style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Add")}></FaIcons.FaMoneyBill>
            },
        }
    ];
};


export default PriceMasterTable

