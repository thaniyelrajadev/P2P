import * as FaIcons from 'react-icons/fa'

export const PriceApprovalTable = (showFormHandler) => {
    return [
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
                return <span style={{color:"blue"}}>{rowData?.priceStatus}</span>;

            },
        },
        {
            title: 'Approval',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaUser style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"approval")}/>;

            },
        },
    
    ];
};


export default PriceApprovalTable

