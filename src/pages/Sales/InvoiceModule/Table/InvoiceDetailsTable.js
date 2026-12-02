import * as FaIcons from 'react-icons/fa'

export const InvoiceDetailsTable = (showFormHandler, showAddIcon = false, showDeleteIcon = false, deleted = "", showSpecs = false,showDiscountPrice=false,showOrderId=true) => {

    return [
        ...(showOrderId ? [{
            title: 'Order Id',
            align: 'center',
            val:"orderId",
            render: rowData => {
                return <span>{rowData.orderId}</span>;

            },
        }]:[]),
        {
            title: 'Product',
            align: 'left',
            render: rowData => {
                return <span style={rowData?.isSaved ? { color: "green" } : {}}>{rowData.productQuality}</span>;
            },
        },

        {
            title: 'GSM',
            align: 'right',
            render: rowData => {
                return <span>{rowData.gsm}</span>;

            },
        },
        {
            title: 'Size A (in cm)',
            align: 'right',
            render: rowData => {
                return <span>{rowData.sizeA}</span>;

            },
        },
        {
            title: 'Size B (in cm)',
            align: 'right',
            render: rowData => {
                return <span>{rowData.sizeB}</span>;

            },
        },
        // {
        //     title: 'MOP',
        //     align: 'left',
        //     render: rowData => {
        //         return (
        //             <span>{rowData.modeOfPacking}</span>
        //         )
        //     },
        // },
        {
            title: 'Quantity (MT)',
            align: 'right',
            render: rowData => {
                return (

                    <span>{rowData.quantity}</span>
                )
            },
            renderTotal: (data) => {
                const grandTotal = data.reduce((total, item) => {
                    const totalAmt = parseFloat(item?.quantity) || 0
                    return total + totalAmt;
                }, 0);
                return <span style={{ display: 'flex', justifyContent: 'flex-end' }}>{grandTotal?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
            },
        },
        {
            title: 'Basic Price',
            align: 'right',
            render: rowData => {
                return (
                    <span>{rowData.stdPrice ? rowData.stdPrice?.toLocaleString("en-IN") : 0}</span>
                )
            },
            renderTotal: (data) => {
                const grandTotal = data.reduce((total, item) => {
                    const totalAmt = parseFloat(item?.stdPrice) || 0
                    return total + totalAmt;
                }, 0);
                return <span style={{ display: 'flex', justifyContent: 'flex-end' }}>{grandTotal?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
            },
        },

        ...(showDiscountPrice ? [{
            title: 'Discount',
            align: 'right',
            render: rowData => {
                return (
                    <span>{rowData.dealerDiscount ? rowData.dealerDiscount?.toLocaleString("en-IN") : 0}</span>
                )
            },
            renderTotal: (data) => {
                const grandTotal = data.reduce((total, item) => {
                    const totalAmt = parseFloat(item?.dealerDiscount) || 0
                    return total + totalAmt;
                }, 0);
                return <span style={{ display: 'flex', justifyContent: 'flex-end' }}>{grandTotal?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
            },
        },
        // {
        //     title: 'GST %',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span>{rowData?.gst || 18}</span>
        //         )
        //     },
        // },
        {
            title: 'Total Amt.',
            align: 'right',
            render: rowData => {
                return (
                    <span>{rowData?.netAmt?.toLocaleString("en-IN", {
                        maximumFractionDigits: 0
                    })}</span>
                )
            },
             renderTotal: (data) => {
                const grandTotal = data.reduce((total, item) => {
                    const totalAmt = parseFloat(item?.netAmt) || 0
                    return total + totalAmt;
                }, 0);
                return <span style={{ display: 'flex', justifyContent: 'flex-end' }}>{grandTotal?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
            },
        }]:[]),
        ...(showSpecs ? [{
            title: 'Specs',
            align: 'center',
            render: rowData => {
                return (
                    <FaIcons.FaInfoCircle onClick={showFormHandler(rowData, "specs")} style={rowData?.specStatus == "Pending" ? { cursor: "pointer",color:"red" } : {cursor:"pointer",color:"green"}} />
                )
            },
        }] : []),
        ...(showAddIcon ? [{
            title: 'Add',
            align: 'center',
            render: rowData => {
                return (
                    rowData?.isSaved ? <FaIcons.FaCheck style={{ color: "green" }} /> : <FaIcons.FaPaperPlane onClick={showFormHandler(rowData, "Add")} style={{ cursor: "pointer" }} />
                )
            },
        }] : []),
        ...(showDeleteIcon ? [{
            title: 'Delete',
            align: 'center',
            render: rowData => {
                return (
                    <FaIcons.FaTrash onClick={showFormHandler(rowData, deleted)} style={{ cursor: "pointer", color: 'red' }} />
                )
            },
        }] : []),
    ];
};

export default InvoiceDetailsTable;
