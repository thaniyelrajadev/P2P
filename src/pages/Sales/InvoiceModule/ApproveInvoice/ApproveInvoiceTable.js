import * as FaIcons from 'react-icons/fa'

export const ApproveInvoiceTable = (showFormHandler) => {

    return [
        {
            title: 'Company Name',
            align: 'left',
            render: rowData => {
                return <span>{rowData.company.companyName}</span>;
            },
        },

        {
            title: 'Company Loc.',
            align: 'left',
            render: rowData => {
                return <span>{rowData.companyLocation}</span>;

            },
        },
        {
            title: 'Invoice No',
            align: 'center',
            render: rowData => {
                return <span>{rowData.invoiceNo}</span>;

            },
        },
        {
            title: 'Invoice Date',
            align: 'center',
            render: rowData => {
                return <span>{new Date(rowData.invoiceDate)?.toLocaleDateString("en-GB")}</span>;

            },
        },
        {
            title: 'Dealer Name',
            align: 'left',
            render: rowData => {
                return (
                    <span>{rowData.dealers.customerName}</span>
                )
            },
        },
        {
            title: 'Customer Name',
            align: 'left',
            render: rowData => {
                return (
                    <span>{rowData.customers.customerName}</span>
                )
            },
        },
        {
            title: 'Delivery Addr.',
            align: 'left',
            render: rowData => {
                return (
                    <span>{rowData.deliveryAddress1 === "Others" ? rowData.deliveryAddress : rowData.deliveryAddress1}</span>
                )
            },
        },
        // {
        //     title: 'Total Amt.',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span>{rowData?.netAmount?.toLocaleString("en-IN", {
        //                 maximumFractionDigits: 0
        //             })}</span>
        //         )
        //     },
        // },
        {
            title: 'Status',
            align: 'left',
            render: rowData => {
                return (
                    <span style={{ color: "blue" }}>{rowData.invoiceStatusMaster.statusName}</span>
                )
            },
        },
        {
            title: 'Approve',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaUser style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "approve")} />
            }
        }
    ];
};

export default ApproveInvoiceTable;
