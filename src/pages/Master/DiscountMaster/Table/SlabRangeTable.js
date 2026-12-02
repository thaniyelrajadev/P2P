import * as FaIcons from 'react-icons/fa'

export const SlabRangeTable = (showFormHandler) => {
    return [
        // {
        //     title: 'Product',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{rowData?.productMaster?.productQuality}</span>;
        //     },
        // },
        // {
        //     title: 'Gsm From',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData.gsmFrom}</span>;
        //     },
        // },
        // {
        //     title: 'Gsm To',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData.gsmTo}</span>;
        //     },
        // },
        {
            title: 'Slab From',
            align: 'right',
            render: rowData => {
                return <span>{rowData.slabFrom}</span>;
            },
        },
        {
            title: 'Slab To',
            align: 'right',
            render: rowData => {
                return <span>{rowData.slabTo}</span>;
            },
        },
        {
            title: 'Rate Per MT',
            align: 'right',
            render: rowData => {
                return <span>{`Rs.${rowData.ratePerMt}`}</span>;
            },
        },
        {
            title: 'Edit',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
            },
        }
    ];
};


export default SlabRangeTable
