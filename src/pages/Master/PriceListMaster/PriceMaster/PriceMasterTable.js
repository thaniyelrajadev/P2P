import * as FaIcons from 'react-icons/fa'
import PriceMenu from './PriceMenu';

const userType = localStorage.userType;
export const PriceMasterTable = (showFormHandler) => {
    return [
        // {
        //     title: 'Request Name',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{rowData?.requestName}</span>;

        //     },
        // },
        {
            title: 'Product Category',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.productGroup?.groupName}</span>;

            },
        }, {
            title: 'Region',
            align: 'left',
            render: rowData => {
                return <span>{rowData.regionName}</span>;

            },
        },
        // {
        //     title: 'Revised On',
        //     align: 'center',
        //     render: rowData => {
        //         return <span>{rowData?.revisedOn ? new Date(rowData?.revisedOn)?.toLocaleDateString("en-GB") : ""}</span>;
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
        {
            title: 'Status',
            align: 'center',
            render: rowData => {
                return userType === "ClientUser" ? <span style={rowData?.priceStatus === "Acknowledged" ? {color:"green"} : {color:"red"}}>{rowData?.priceStatus !== "Acknowledged" ? "Pending" : "Acknowledged"}</span>
                    : <span style={rowData?.status === "Approved" ? { color: "green" } : rowData?.status === "Reject" ? { color: "red" } : { color: "blue" }}>{rowData?.priceStatus || "Pending"}</span>;

            },
        },
        // {
        //     title: 'Edit',
        //     align: 'center',
        //     render: rowData => {
        //         return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
        //     },
        // },
        // {
        //     title: 'Copy Price',
        //     align: 'center',
        //     render: rowData => {
        //         return <FaIcons.FaCopy style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Req")}/>
        //     },
        // },
        // {
        //    title : "History",
        //    align:"center",
        //    render : rowData => {
        //     return <FaIcons.FaHistory style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "History")}/>
        //    }
        // }
        //     {
        //   title: 'Action',
        //   align: 'center',
        //   render: rowData => (
        //     <div style={{ height: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        //       <PriceMenu rowData={rowData} showFormHandler={showFormHandler}/>
        //     </div>
        //   ),
        // }
        ...(userType !== "ClientUser" ? [{
            title: 'Action',
            align: 'center',
            render: rowData => (
                <div style={{ height: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <PriceMenu rowData={rowData} showFormHandler={showFormHandler} />
                </div>
            ),
        }] : [
            {
                title: 'View Price',
                align: 'center',
                render: rowData => {
                    return <FaIcons.FaEye style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "view")} />
                },
            },
        ])
    ];
};


export default PriceMasterTable

