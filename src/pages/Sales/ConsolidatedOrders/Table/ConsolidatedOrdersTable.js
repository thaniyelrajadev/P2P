import { useState } from 'react';
import { Form } from 'react-bootstrap';
import * as FaIcons from 'react-icons/fa'

const userType = localStorage.getItem("userType")
export const ConsolidatedOrdersTable = (showFormHandler) => {

    return [
        {
                title: 'Unit Name',
                align: 'center',
                render: rowData => {
                    return <span>{rowData?.coDetails?.[0]?.unit}</span>;
                }
            },
        {
            title: 'Po Date',
            align: 'center',
            render: rowData => {
                return <span>{`${rowData.purchaseDate?.split("-")[2]}-${rowData.purchaseDate?.split("-")[1]}-${rowData.purchaseDate?.split("-")[0]}`}</span>;
            }
        },
        {
            title: 'Po No',
            align: 'left',
            val: "poNumber",
            render: rowData => {
                return <span >{rowData?.poNumber}</span>;
            }
        },
        ...(userType == "Internal" ? [
            {
                title: 'Dealer Name',
                align: 'left',
                render: rowData => {
                    return <TooltipWrapper text={rowData?.dealers?.customerName} />;
                }
            },
        ] : []),
        {
            title: 'Customer Name',
            align: 'left',
            render: rowData => {
                return <TooltipWrapper text={rowData?.customers?.customerName} />;
            }
        },
        {
            title: 'Order Id',
            align: 'center',
            val:"orderId",
            render: rowData => {
                return <span>{rowData.orderId}</span>;
            }
        },
        {
            title: 'Bill To',
            align: 'left',
            render: rowData => {
                return <span>{rowData.billTo}</span>;
            }
        },
        {
            title: 'Insurance',
            align: 'left',
            render: rowData => {
                return <span>{rowData.insurance}</span>;
            }
        },
        {
            title: 'Transport By',
            align: 'left',
            render: rowData => {
                return <span>{rowData.transportBy}</span>;
            }
        },

        {
            title: "Billing Add.",
            align: "left",
            render: rowData => <TooltipWrapper text={rowData?.deliveryAddress} />
        },
        {
            title: 'Status',
            align: 'center',
            render: rowData => {
                return rowData?.orderStatusId === 7 ? <span style={{ color: "blue" }} >{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 6 ? <span style={{ color: "blue" }} >{rowData?.statusMaster?.statusName}</span> : (rowData?.orderStatusId === 1 && rowData?.reviewedBy) ? <span  style={{ color: "green" }}>Re-Created</span> : (rowData?.orderStatusId === 2 && rowData?.approvedBy) ? <span  style={{ color: "green"}}>Re-Reviewed</span> : (rowData?.orderStatusId === 3 && rowData?.confirmedBy) ? <span style={{ color: "green" }}>Re-Approved</span> :
                    rowData?.orderStatusId === 0 ? <span  style={userType !== "ClientUser" ? {  color: "blue" } : { color: "blue" }}>{userType === "ClientUser" ? "Draft" : "Sent For Review"}</span>
                        : rowData?.orderStatusId == 5 ? <span  style={{ color: "red", cursor: "pointer" }} onClick={showFormHandler(rowData,"cancel")}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 4 ? <span style={{ color: "blue" }}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 1 ? <span  style={{ color: "blue" }}>{(rowData?.statusMaster?.statusName === "Created" && userType === "ClientUser") ? "Booked" : rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 2 ? <span style={{ color: "blue" }}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 3 ? <span  style={{ color: "blue"}}>{rowData?.statusMaster?.statusName}</span> : <span style={userType !== "ClientUser" ? { color: "blue" } : { color: "blue" }}>{rowData?.statusMaster?.statusName === "Created" ? "Booked" : rowData?.statusMaster?.statusName}</span>;

            },
        },
        // {
        //     title: 'Send Mail',
        //     align: 'center',
        //     render: rowData => {
        //         return (rowData?.orderStatusId == 4 || rowData?.orderStatusId == 7) ? <FaIcons.FaPaperPlane style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "email")}></FaIcons.FaPaperPlane> : <FaIcons.FaPaperPlane style={{ color: "grey" }}></FaIcons.FaPaperPlane>
        //     },
        // },
        {
            title: 'View',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEye style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "View")}></FaIcons.FaEye>
            },
        },
    ];
};

const TooltipWrapper = ({ text }) => {
    const [showTooltip, setShowTooltip] = useState(false);
    const MAX_LENGTH = 25; // ?? max visible length and tooltip line length

    // Function to split text into chunks of MAX_LENGTH characters
    const splitTextIntoLines = (str, maxLength) => {
        const regex = new RegExp(`.{1,${maxLength}}`, 'g');
        return str.match(regex) || [];
    };

    return (
        <div
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            style={{ position: 'relative', display: 'inline-block' }}
        >
            {/* Preview only 30 characters */}
            <span>{text && text.length > MAX_LENGTH ? `${text.substring(0, MAX_LENGTH)}...` : text}</span>

            {/* Full text tooltip in lines of 30 chars */}
            {showTooltip && text && (
                <div style={tooltipStyle}>
                    {splitTextIntoLines(text, MAX_LENGTH).map((line, index) => (
                        <div key={index}>{line}</div>
                    ))}
                </div>
            )}
        </div>
    );
};

// Tooltip style
const tooltipStyle = {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#333',
    color: '#fff',
    padding: '5px',
    borderRadius: '4px',
    whiteSpace: 'nowrap',
    zIndex: 1000,
};

export default ConsolidatedOrdersTable;

