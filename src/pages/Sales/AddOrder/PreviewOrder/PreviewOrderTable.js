import { Form } from 'react-bootstrap';
import * as FaIcons from 'react-icons/fa'

const userType = localStorage.getItem("userType")
export const PreviewOrderTable = (showFormHandler, defaultValues = {}) => {

    return [
        ...(userType === "ClientUser" ? [] : [{
            title: "Unit Name",
            align: 'center',
            render: rowData => {
                return <span>{rowData?.unit}</span>
            }
        }]),
        {
            title: 'Product',
            align: 'left',
            render: rowData => {
                return <span>{rowData.productQuality}</span>;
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
            title: 'UOM',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.product?.uom}</span>;

            },
        },
        {
            title: 'Size A',
            align: 'right',
            render: rowData => {
                return <span>{rowData.sizeA}</span>;
            },
        },
        {
            title: 'Size B',
            align: 'right',
            render: rowData => {
                return <span>{rowData.sizeB}</span>;
            },
        },
        {
            title: 'Quantity (MT)',
            align: 'right',
            render: rowData => {
                return <span>{rowData.quantity}</span>
            },
        },
        {
            title: 'CRDD',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.crDate ? new Date(rowData?.crDate).toLocaleDateString('en-GB') : ""}</span>;
            }
        },
        ...(userType === "ClientUser" ? [] : [{
            title: 'CC Date (EST.)',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.ccDate ? new Date(rowData?.ccDate)?.toLocaleDateString("en-GB") : ""}</span>
            },
        }]),
        ...((defaultValues && defaultValues?.productCategoryId == 4) ? [
            {
                title: 'Amount',
                align: 'right',
                render: rowData => {
                    return (
                        <span>{rowData?.incentiveAmount ? rowData?.incentiveAmount?.toLocaleString("en-IN") : 0}</span>
                    )
                },
            },
        ] : []),
        {
            title: 'Remarks',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.specialInstructions || ''}</span>;
            },
        },
        {
            title: 'Basic Price (INR/MT)',
            align: 'right',
            render: rowData => {
                return <span>{rowData.stdPrice?.toLocaleString("en-IN") || 0}</span>
            },
        },
        // {
        //     title: 'Freight Rebate',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.freightRebate || 0}</span>
        //     },
        // },
        // {
        //    title: 'Reel Rebate',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.reelRebate || 0}</span>
        //     },
        // },
        // {
        //      title: 'Dealer Disc.',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.dealerDiscount || 0}</span>
        //     },
        // },
        // {
        //     title: 'Add. Disc.',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.addDiscount || 0}</span>
        //     },
        // },
        // {
        //      title: 'Order Price',
        //     align: 'right',
        //     render: rowData => {
        //         return  <span>{rowData.orderPrice || 0}</span>
        //     },
        // },
        // {
        //     title: 'GST %',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData?.product?.gst || 12} </span>
        //     },
        // },
        // {
        //      title: 'Net Amount',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData.netAmt || 0}</span>
        //     },
        //     renderTotal : rowData =>{
        //         const grandTotal = rowData?.reduce((acc,cur)=>{
        //           return acc + (Number(cur?.netAmt) || 0)
        //         },0)
        //         return <span style={{display:'flex',justifyContent:'flex-end'}}>{grandTotal?.toLocaleString("en-IN")}</span>
        //     }
        // },
    ];
};


export default PreviewOrderTable

