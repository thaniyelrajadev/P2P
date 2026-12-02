import * as FaIcons from 'react-icons/fa'

export const PriceRevisionTable = (showFormHandler) => {

    const getColor = (item) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // ignore time part
        const validTo = new Date(item?.validTo);
        validTo.setHours(0, 0, 0, 0); // ignore time part

        const diffInTime = validTo - today; // difference in milliseconds
        const diffInDays = diffInTime / (1000 * 60 * 60 * 24); // convert ms ? days
        if (diffInDays < 0) {
            return "red"; // expired
        } else if (diffInDays <= 7) {
            return "#B8860B"; // expiring soon (within 7 days)
        } else {
            return "blue"; // still valid
        }
    };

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
            title: 'Revision',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaSyncAlt style={{ color: getColor(rowData), cursor: "pointer" }} onClick={showFormHandler(rowData, "revision")} />;

            },
        },

    ];
};


export default PriceRevisionTable

