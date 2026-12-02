import { useState } from 'react';
import { Form } from 'react-bootstrap';
import * as FaIcons from 'react-icons/fa'

const userType = localStorage.getItem("userType")
const role = localStorage.getItem("roleId")
export const CoHdrTable = (showFormHandler, enableEdit = true, showSoNo = false, handleEditForOrderNo, handleUpdateForOrderNo) => {

    return [
        ...(showSoNo ? [
            {
                title: 'Unit Name',
                align: 'center',
                render: rowData => {
                    return <TooltipWrapper text={rowData?.soDetails?.[0]?.unit} />;
                }
            },
            {
                title: 'So No',
                align: 'center',
                val: "soNo",
                render: rowData => {
                    return <span>{rowData?.soNo}</span>
                },
            }] : [
            {
                title: 'Unit Name',
                align: 'center',
                render: rowData => {
                    return <TooltipWrapper text={rowData?.coDetails?.[0]?.unit} />;
                }
            },
        ]),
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
                return <span style={(rowData.orderStatusId && rowData.orderStatusId >= 7 && rowData?.orderStatusId !== 5) ? { cursor: "pointer", color: "blue" } : {}} onClick={(rowData.orderStatusId && rowData.orderStatusId >= 7 && rowData?.orderStatusId !== 5) ? showFormHandler(rowData, "orderItem") : undefined}>{rowData?.poNumber}</span>;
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
            val: "orderId",
            render: rowData => {
                return <span>{rowData.orderId}</span>;
            }
        },
        // {
        //     title: `Order Id`,
        //     align: 'center',
        //     render: rowData => {
        //         return (
        //             rowData?.orderStatusId == 0 ? <span>
        //                 {
        //                     <Form.Group key="orderId">
        //                         <Form.Control
        //                             type="text"
        //                             id={`orderId-${rowData.rowId}`}
        //                             name={`orderId`}
        //                             required
        //                             value={rowData?.orderId}
        //                             onChange={(e) => {
        //                                 let value = e.target.value;
        //                                 handleEditForOrderNo("orderId", value, rowData);
        //                             }}
        //                             onBlur={(e)=>handleUpdateForOrderNo(rowData)}
        //                         ></Form.Control>
        //                     </Form.Group>
        //                 }
        //             </span> : <span >
        //                 {rowData.orderId}
        //             </span>
        //         )
        //     },
        // },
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
        ...(enableEdit
            ? [
                {
                    title: 'Status',
                    align: 'center',
                    render: rowData => {
                        return rowData?.orderStatusId === 7 ? <span style={role == 1 ? { color: "blue",cursor:"pointer" } : {}} onClick={role == 1 ?showFormHandler(rowData,"cancel") : ()=>{}}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 6 ? <span style={{ color: "blue", cursor: "pointer" }} onClick={userType !== "ClientUser" ? showFormHandler(rowData, "status") : null}>{rowData?.statusMaster?.statusName}</span> : (rowData?.orderStatusId === 1 && rowData?.reviewedBy) ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "green", cursor: "pointer" }}>Re-Created</span> : (rowData?.orderStatusId === 2 && rowData?.approvedBy) ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "green", cursor: "pointer" }}>Re-Reviewed</span> : (rowData?.orderStatusId === 3 && rowData?.confirmedBy) ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "green", cursor: "pointer" }}>Re-Approved</span> :
                            rowData?.orderStatusId === 0 ? <span onClick={userType !== "ClientUser" ? showFormHandler(rowData, "updateStatus") : null} style={userType !== "ClientUser" ? { cursor: "pointer", color: "blue" } : { color: "blue" }}>{userType === "ClientUser" ? "Draft" : "Send For Review"}</span>
                                : rowData?.orderStatusId == 5 ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "red", cursor: "pointer" }}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 4 ? <span onClick={userType === "ClientUser" ? showFormHandler(rowData, "cancel") : showFormHandler(rowData, "status")} style={{ color: "blue", cursor: "pointer" }}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 1 ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "blue", cursor: "pointer" }}>{(rowData?.statusMaster?.statusName === "Created" && userType === "ClientUser") ? "Booked" : rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 2 ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "blue", cursor: "pointer" }}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 3 ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "blue", cursor: "pointer" }}>{rowData?.statusMaster?.statusName}</span> : <span onClick={userType !== "ClientUser" ? showFormHandler(rowData, "cancel") : null} style={userType !== "ClientUser" ? { color: "blue", cursor: "pointer" } : { color: "blue" }}>{rowData?.statusMaster?.statusName === "Created" ? "Booked" : rowData?.statusMaster?.statusName}</span>;

                    },
                },
            ]
            : [
                {
                    title: 'Status',
                    align: 'center',
                    render: rowData => {
                        return rowData?.orderStatusId === 7 ? <span style={role == 1 ? { color: "blue",cursor:"pointer" } : {}} onClick={role == 1 ?showFormHandler(rowData,"cancel") : ()=>{}}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 6 ? <span style={{ color: "blue", cursor: "pointer" }} onClick={userType !== "ClientUser" ? showFormHandler(rowData, "status") : null}>{rowData?.statusMaster?.statusName}</span> : (rowData?.orderStatusId === 1 && rowData?.reviewedBy) ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "green", cursor: "pointer" }}>Re-Created</span> : (rowData?.orderStatusId === 2 && rowData?.approvedBy) ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "green", cursor: "pointer" }}>Re-Reviewed</span> : (rowData?.orderStatusId === 3 && rowData?.confirmedBy) ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "green", cursor: "pointer" }}>Re-Approved</span> : rowData?.orderStatusId === 0 ? <span onClick={userType !== "ClientUser" ? showFormHandler(rowData, "updateStatus") : null} style={userType !== "ClientUser" ? { cursor: "pointer", color: "blue" } : { color: "blue" }}>{userType === "ClientUser" ? "Draft" : "Send For Review"}</span>
                            : rowData?.orderStatusId == 5 ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "red", cursor: "pointer" }}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 4 ? <span onClick={userType === "ClientUser" ? showFormHandler(rowData, "cancel") : showFormHandler(rowData, "status")} style={{ color: "blue", cursor: "pointer" }}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 1 ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "blue", cursor: "pointer" }}>{rowData?.statusMaster?.statusName === "Created" ? "Booked" : rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 2 ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "blue", cursor: "pointer" }}>{rowData?.statusMaster?.statusName}</span> : rowData?.orderStatusId === 3 ? <span onClick={showFormHandler(rowData, "cancel")} style={{ color: "blue", cursor: "pointer" }}>{rowData?.statusMaster?.statusName}</span> : <span onClick={userType !== "ClientUser" ? showFormHandler(rowData, "cancel") : null} style={userType !== "ClientUser" ? { color: "blue", cursor: "pointer" } : { color: "blue" }}>{(rowData?.statusMaster?.statusName === "Created" && userType === "ClientUser") ? "Booked" : rowData?.statusMaster?.statusName}</span>;

                    },
                },
            ]),

        ...(enableEdit ? [
            {
                title: 'Edit',
                align: 'center',
                render: rowData => {
                    return rowData?.orderStatusId == 5 ? <span style={{ color: "grey" }}>Cannot Edit</span> : <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
                },
            },
        ] : [
            {
                title: 'View',
                align: 'center',
                render: rowData => {
                    return <FaIcons.FaEye style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "View")}></FaIcons.FaEye>
                },
            },
        ]),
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

export default CoHdrTable;

