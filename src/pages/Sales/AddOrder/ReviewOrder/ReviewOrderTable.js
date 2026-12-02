import { useState } from 'react';
import { Form } from 'react-bootstrap';
import * as FaIcons from 'react-icons/fa'
import styles from "../Preview.module.css"

export const ReviewOrderTable = (showFormHandler, handleEditForReview, discountError, setDiscountError, defaultValues, conversionPoint = [], disable = false) => {

    return [
        {
            title: (
                <span style={{
                    whiteSpace: 'nowrap',
                    display: 'inline-block'
                }}>
                    &nbsp;&nbsp; Unit Name &nbsp;&nbsp;
                </span>
            ),
            align: 'center',
            render: rowData => {
                let nameRow = `unit${rowData.uniqueId}`;
                const machineName = rowData?.product?.machineName;
                const machineName2 = rowData?.product?.machineName2;

                const machineOptions2 = machineName2
                    ? machineName2.split(",").map(name => ({ value: name.trim(), label: name.trim() }))
                    : [];

                const allMachines = [
                    ...(machineName ? [{ value: machineName, label: machineName }] : []),
                    ...machineOptions2
                ];
                return (
                    <span><Form.Group key={nameRow}>
                        <Form.Select
                            id={nameRow}
                            defaultValue={rowData?.unit}
                            onChange={(e) => handleEditForReview("unit", e.target.value, rowData)}
                            style={{ minWidth: '65px' }}
                        >
                            {allMachines.map(({ value, label }, index) => (
                                <option value={value}>{label}</option>
                            ))}
                        </Form.Select>
                    </Form.Group></span>
                )
            },
        },
        {
            title: 'Product',
            align: 'left',
            //val:"productQuantity",
            render: rowData => {
                return <span>{rowData.productQuality}</span>;
            },
        },
        {
            title: 'GSM',
            align: 'right',
            //val:"gsm",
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
            //val:"gsm",
            render: rowData => {
                return <span>{rowData.sizeA}</span>;

            },
        },
        {
            title: 'Size B',
            align: 'right',
            //val:"gsm",
            render: rowData => {
                return <span>{rowData.sizeB}</span>;

            },
        },
        {
            title: 'Quantity (MT)',
            align: 'right',
            //val:"quantity",
            render: rowData => {
                return (

                    <span>{rowData.quantity}</span>
                )
            },
        },

        {
            title: 'CRDD',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.crDate ? new Date(rowData?.crDate).toLocaleDateString('en-GB') : ""}</span>;
            }
        },
        {
            title: 'CC Date (EST.)',
            align: 'center',
            render: rowData => {
                return (
                    <Form.Group key={`ccDate-${Math.random()}`}>
                        <Form.Control
                            type="date"
                            id={`ccDate-${Math.random()}`} // unique id if possible
                            name="ccDate"
                            value={rowData.ccDate}
                            required
                            min={new Date(rowData?.crDate).toISOString().split('T')[0]}
                            onChange={(e) => {
                                const value = e.target.value; // in YYYY-MM-DD format
                                handleEditForReview("ccDate", value, rowData);
                            }}
                        />
                    </Form.Group>
                );
            },
        },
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
        ...(disable ? [
            {
                title: (
                    <span>
                        Conversion Point
                    </span>
                ),
                align: 'center',
                render: rowData => {
                    let nameRow = `conversionPoint${Math.random()}`;
                    return (
                        <span><Form.Group key={nameRow}>
                            <Form.Select
                                id={nameRow}
                                required
                                defaultValue={rowData?.conversionPoint}
                                onChange={(e) => handleEditForReview("conversionPoint", e.target.value, rowData)}
                                style={{ minWidth: '65px' }}
                            >
                                {conversionPoint.map(({ value, label }, index) => (
                                    <option value={value}>{label}</option>
                                ))}
                            </Form.Select>
                        </Form.Group></span>
                    )
                },
            }
        ] : []),
        // {
        //     title: "Specs",
        //     align: "center",
        //     render: rowData => {
        //         return <FaIcons.FaClipboardList onClick={showFormHandler(rowData, "specs", true)} style={{ cursor: "pointer", fontSize: "16px" }} />
        //     }
        // },
        {
            title: "Specs",
            align: "center",
            render: rowData => {
                return <FaIcons.FaInfoCircle onClick={showFormHandler(rowData, "specs", "Verify")} style={{ cursor: "pointer", fontSize: "16px", color: (rowData?.specStatus && rowData?.specStatus === "Completed") ? "green" : "red" }} />
            }
        },
        {
            title: 'Basic Price (INR/MT)',
            align: 'right',
            render: rowData => {
                return (
                    <span>{rowData?.stdPrice?.toLocaleString("en-IN")}</span>
                )
            },
        },
        // {
        //     title: `Basic Price (INR/MT)`,
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span >
        //                 {
        //                     <Form.Group key="stdPrice">
        //                         <Form.Control
        //                             type="number"
        //                             id={`stdPrice-${rowData.rowId}`}
        //                             name={`stdPrice`}
        //                             required
        //                              min={1}
        //                             step={1}
        //                             placeholder='0'
        //                             value={rowData?.stdPrice}
        //                             // onChange={(e) => handleChange("qty", e.target.value, rowData)}
        //                             onChange={(e) => {
        //                                 let value = e.target.value;

        //                                 // Allow only numbers with up to 2 decimal places
        //                                 if (/^\d*\.?\d{0,2}$/.test(value)) {
        //                                     // const updatedValue = parseFloat(e.target.value).toFixed(2); 
        //                                     handleEditForReview("stdPrice", value, rowData);
        //                                 }
        //                             }}
        //                         ></Form.Control>
        //                     </Form.Group>
        //                 }
        //             </span>
        //         )
        //     },

        // },
        // {
        //     title: 'Freight Rebate',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span>
        //                 {
        //                     <Form.Group key="freightRebate">
        //                         <Form.Control
        //                             type="text"
        //                             id={`freightRebate-${rowData.rowId}`}
        //                             name={`freightRebate`}
        //                             value={rowData.freightRebate || 0}
        //                             onChange={(e) => {
        //                                 let value = e.target.value;
        //                                 if (/^\d*\.?\d{0,2}$/.test(value)) {
        //                                     // handleEditForReview("freightRebate", value, rowData);
        //                                     // const basicPrice = parseFloat(rowData.stdPrice) || 0;
        //                                     // const freightRebate = parseFloat(value || 0);
        //                                     // const reelRebate = parseFloat(rowData.reelRebate || 0);
        //                                     // const dealerDiscount = parseFloat(rowData.dealerDiscount || 0);
        //                                     // const addDiscount = parseFloat(rowData.addDiscount || 0);

        //                                     // const totalDiscount = freightRebate + reelRebate + dealerDiscount + addDiscount;

        //                                     // if (totalDiscount < basicPrice) {
        //                                     // setDiscountError(prev => ({ ...prev, [rowData.rowId]: "" }));
        //                                     handleEditForReview("freightRebate", value, rowData);
        //                                     // }
        //                                     //  else {
        //                                     //     setDiscountError(prev => ({
        //                                     //         ...prev,
        //                                     //         [rowData.rowId]: "Total discounts cannot exceed Basic Price."
        //                                     //     }));
        //                                     // }
        //                                 }
        //                             }}
        //                         ></Form.Control>
        //                         {/* {discountError[rowData.rowId] && (
        //                             <Form.Text className="text-danger text-center d-block">
        //                                 {discountError[rowData.rowId]}
        //                             </Form.Text>
        //                         )} */}
        //                     </Form.Group>
        //                 }
        //             </span >
        //         )
        //     },

        // },
        // {
        //     title: 'Reel Rebate',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span>
        //                 {
        //                     <Form.Group key="reelRebate">
        //                         <Form.Control
        //                             type="text"
        //                             id={`reelRebate-${rowData.rowId}`}
        //                             name={`reelRebate`}
        //                             value={rowData.reelRebate || 0}
        //                             disabled={rowData?.modeOfPacking === "Sheet"}
        //                             onChange={(e) => {
        //                                 let value = e.target.value;
        //                                 if (/^\d*\.?\d{0,2}$/.test(value)) {
        //                                     // const basicPrice = parseFloat(rowData.stdPrice) || 0;
        //                                     // const freightRebate = parseFloat(rowData.freightRebate || 0);
        //                                     // const reelRebate = parseFloat(value || 0);
        //                                     // const dealerDiscount = parseFloat(rowData.dealerDiscount || 0);
        //                                     // const addDiscount = parseFloat(rowData.addDiscount || 0);

        //                                     // const totalDiscount = freightRebate + reelRebate + dealerDiscount + addDiscount;

        //                                     // if (totalDiscount < basicPrice) {
        //                                     // setDiscountError(prev => ({ ...prev, [rowData.rowId]: "" }));
        //                                     handleEditForReview("reelRebate", value, rowData);
        //                                     // } else {
        //                                     //     setDiscountError(prev => ({
        //                                     //         ...prev,
        //                                     //         [rowData.rowId]: "Total discounts cannot exceed Basic Price."
        //                                     //     }));
        //                                     // }
        //                                 }
        //                             }}
        //                         ></Form.Control>
        //                         {/* {discountError[rowData.rowId] && (
        //                             <Form.Text className="text-danger text-center d-block">
        //                                 {discountError[rowData.rowId]}
        //                             </Form.Text>
        //                         )} */}
        //                     </Form.Group>
        //                 }
        //             </span>
        //         )
        //     },
        // },
        // {
        //     title: 'Dealer Disc.',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span>
        //                 {
        //                     <Form.Group key="dealerDiscount">
        //                         <Form.Control
        //                             type="text"
        //                             id={`dealerDiscount-${rowData.rowId}`}
        //                             name={`dealerDiscount`}
        //                             value={rowData.dealerDiscount || 0}
        //                             onChange={(e) => {
        //                                 let value = e.target.value;
        //                                 if (/^\d*\.?\d{0,2}$/.test(value)) {
        //                                     // const basicPrice = parseFloat(rowData.stdPrice) || 0;
        //                                     // const freightRebate = parseFloat(rowData.freightRebate || 0);
        //                                     // const reelRebate = parseFloat(rowData.reelRebate || 0);
        //                                     // const dealerDiscount = parseFloat(value || 0);
        //                                     // const addDiscount = parseFloat(rowData.addDiscount || 0);

        //                                     // const totalDiscount = freightRebate + reelRebate + dealerDiscount + addDiscount;

        //                                     // if (totalDiscount < basicPrice) {
        //                                     //     setDiscountError(prev => ({ ...prev, [rowData.rowId]: "" }));
        //                                     handleEditForReview("dealerDiscount", value, rowData);
        //                                     // } else {
        //                                     //     setDiscountError(prev => ({
        //                                     //         ...prev,
        //                                     //         [rowData.rowId]: "Total discounts cannot exceed Basic Price."
        //                                     //     }));
        //                                     // }
        //                                 }
        //                             }}
        //                         ></Form.Control>
        //                         {/* {discountError[rowData.rowId] && (
        //                             <Form.Text className="text-danger text-center d-block">
        //                                 {discountError[rowData.rowId]}
        //                             </Form.Text>
        //                         )} */}
        //                     </Form.Group>
        //                 }
        //             </span>
        //         )
        //     },
        // },
        // {
        //     title: 'Add. Disc.',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span>
        //                 {
        //                     <Form.Group key="addDiscount">
        //                         <Form.Control
        //                             type="text"
        //                             id={`addDiscount-${rowData.rowId}`}
        //                             name={`addDiscount`}
        //                             value={rowData.addDiscount || 0}
        //                             onChange={(e) => {
        //                                 let value = e.target.value;
        //                                 if (/^\d*\.?\d{0,2}$/.test(value)) {
        //                                     // const basicPrice = parseFloat(rowData.stdPrice) || 0;
        //                                     // const freightRebate = parseFloat(rowData.freightRebate || 0);
        //                                     // const reelRebate = parseFloat(rowData.reelRebate || 0);
        //                                     // const dealerDiscount = parseFloat(rowData.dealerDiscount || 0);
        //                                     // const addDiscount = parseFloat(value || 0);

        //                                     // const totalDiscount = freightRebate + reelRebate + dealerDiscount + addDiscount;

        //                                     // if (totalDiscount < basicPrice) {
        //                                     //     setDiscountError(prev => ({ ...prev, [rowData.rowId]: "" }));
        //                                     handleEditForReview("addDiscount", value, rowData);
        //                                     // } else {
        //                                     //     setDiscountError(prev => ({
        //                                     //         ...prev,
        //                                     //         [rowData.rowId]: "Total discounts cannot exceed Basic Price."
        //                                     //     }));
        //                                     // }
        //                                 }
        //                             }}
        //                         ></Form.Control>
        //                         {/* {discountError[rowData.rowId] && (
        //                             <Form.Text className="text-danger text-center d-block">
        //                                 {discountError[rowData.rowId]}
        //                             </Form.Text>
        //                         )} */}
        //                     </Form.Group>
        //                 }
        //             </span>
        //         )
        //     },
        // },
        // {
        //     title: '\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0Amount\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span >
        //                 {
        //                     <Form.Group key="orderPrice">
        //                         <Form.Control
        //                             type="number"
        //                             id={`orderPrice-${rowData.rowId}`}
        //                             name={`orderPrice`}
        //                              required
        //                             value={rowData?.orderPrice || 0}
        //                             min={1}
        //                              className={styles.noSpinner}
        //                             step={0.01}
        //                             // readOnly
        //                         ></Form.Control>
        //                     </Form.Group>
        //                 }
        //             </span>
        //         )
        //     },
        // },
        {
            title: 'GST %',
            align: 'right',
            render: rowData => {
                return (
                    <span >
                        {rowData?.product?.gstPercentage}
                    </span>
                )
            },

        },
        // {
        //     title: 'Net Amount',
        //     align: 'right',
        //     render: rowData => (
        //         <Form.Group key={`netAmt-${rowData.rowId}`}>
        //             <Form.Control
        //                 type="number"
        //                 id={`netAmt-${rowData.rowId}`}
        //                 name="netAmt"
        //                 value={
        //                     rowData.netAmt != null
        //                         ? Number(rowData.netAmt).toFixed(2)
        //                         : ''
        //                 }
        //                 min={1}
        //                 step="0.01"
        //                 readOnly
        //                 onKeyDown={(e) => {
        //                     if (['e', 'E', '+', '-'].includes(e.key)) {
        //                         e.preventDefault(); // ? Disallow exponential & signs
        //                     }
        //                 }}
        //                 isInvalid={rowData.netAmt <= 0} // optional visual invalid state
        //             />
        //             {/* Optional feedback */}
        //             {rowData.netAmt <= 0 && (
        //                 <Form.Control.Feedback type="invalid">
        //                     Net Amount must be greater than zero.
        //                 </Form.Control.Feedback>
        //             )}
        //         </Form.Group>
        //     ),
        // }
        // {
        //     title: 'Net Amount',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             <span >
        //                 {
        //                     <Form.Group key="netAmt">
        //                         <Form.Control
        //                             type="number"
        //                             id={`netAmt-${rowData.rowId}`}
        //                             name={`netAmt`}
        //                             required
        //                             value={rowData.netAmt || 0}
        //                             min={1}
        //                             step={0.01}
        //                             // readOnly
        //                         ></Form.Control>
        //                     </Form.Group>
        //                 }
        //             </span>
        //         )
        //     },
        // },
    ];
};


export default ReviewOrderTable

