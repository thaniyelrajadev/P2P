import * as FaIcons from 'react-icons/fa'

export const PriceHistoryTable = (showFormHandler) => {
    return [
        // {
        //     title: 'Product Category',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{rowData?.productGroupMaster?.groupName}</span>;

        //     },
        // },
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
            title: 'Remarks',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.priceListRemarks}</span>;

            },
        },
        // {
        //     title: 'Status',
        //     align: 'center',
        //     render: rowData => {
        //         return <span style={rowData?.priceStatus === "Approved" ? {color:"green"} : rowData?.priceStatus === "Reject" ? {color:"red"} : {color:"blue"}}>{rowData?.priceStatus || "Pending"}</span>;

        //     },
        // },
        {
            title: 'Price List',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEye style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Price")}/>
            },
        },
        //  {
        //     title: 'Edit',
        //     align: 'center',
        //     render: rowData => {
        //         return (rowData?.priceStatus === "Approved" || rowData?.priceStatus === "Rejected") ? <FaIcons.FaLock style={{ color:"grey" }}/> : <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}/>
        //     },
        // },
    ];
};


export default PriceHistoryTable

