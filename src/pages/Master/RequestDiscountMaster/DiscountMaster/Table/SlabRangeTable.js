import * as FaIcons from 'react-icons/fa'

export const SlabRangeTable = (showFormHandler,step) => {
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
                return <span>{rowData?.slabTo == 10000 ? "& Above" : rowData.slabTo}</span>;
            },
        },
        {
            title: 'Rate Per MT',
            align: 'right',
            render: rowData => {
                return <><span style={{fontWeight:"bold"}}>Rs. </span><span>{rowData.ratePerMt}</span></>;
            },
        },
        ...(step!=1 ? [{
            title: 'Edit',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
            },
        },
        {
            title: 'Delete',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaTrash style={{ cursor: "pointer",color:"red" }} onClick={showFormHandler(rowData, "Delete")}></FaIcons.FaTrash>
            },
        }
    ]:[])
    ];
};


export default SlabRangeTable
