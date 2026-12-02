import { Form } from "react-bootstrap";

export const OrderDetailsTable = (handleEditForReview, conversionPoints, disable = false) => {

    return [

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
            title: 'MOP',
            align: 'left',
            //val:"quantity",
            render: rowData => {
                return (

                    <span>{rowData.modeOfPacking}</span>
                )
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
            //   renderTotal: (data) => {
            //     const grandTotal = data.reduce((total, item) => {
            //       const totalAmt = parseFloat(item?.quantity) || 0
            //       return total + totalAmt;
            //     }, 0);
            //     return <span style={{ display: 'flex', justifyContent: 'flex-end' }}>{grandTotal?.toLocaleString("en-IN")}</span>;
            //   },
        },
        {
            title: "CRDD",
            align: "center",
            render: rowData => {
                return <span>{rowData?.crDate ? new Date(rowData?.crDate).toLocaleDateString('en-GB') : ""}</span>;
            }
        },
        // {
        //   title: 'CC Date',
        //   align: 'right',
        //   render: rowData => {
        //     return (
        //       <Form.Group key="ccDate">
        //         <Form.Control
        //           type="date"
        //           id={`ccDate-${rowData.rowId || rowData.id}`} // unique id if possible
        //           name="ccDate"
        //           value={rowData.ccDate || new Date().toISOString().split('T')[0]}
        //           onChange={(e) => {
        //             const value = e.target.value; // in YYYY-MM-DD format
        //             handleEditForOrder("ccDate", value, rowData);
        //           }}
        //         />
        //       </Form.Group>
        //     );
        //   },
        // },


        // {
        //   title: "Specs",
        //   align: "center",
        //   render: rowData => {
        //     return <FaIcons.FaInfoCircle onClick={showFormHandler(rowData, "specs","")} style={{ cursor: "pointer", fontSize: "16px",color:(rowData?.specStatus && rowData?.specStatus === "Completed") ? "green":"red"}} />
        //   }
        // },
        //   {
        //     title: 'Conversion Point',
        //     align: 'center',
        //     render: rowData => (
        //       <div style={{ height: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        //         <ActionMenu rowData={rowData} showFormHandler={showFormHandler} disabledSave={disabledSave} />
        //       </div>
        //     ),
        //   }
        ...(disable ? [
            {
                title: 'Conversion Point',
                align: 'center',
                render: rowData => (
                    <span>{rowData?.conversionPoint}</span>
                ),
            }
        ] : [{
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
                            defaultValue={rowData?.conversionPoint}
                            onChange={(e) => handleEditForReview("conversionPoint", e.target.value, rowData)}
                            style={{ minWidth: '65px' }}
                        >
                            {conversionPoints.map(({ value, label }, index) => (
                                <option value={value}>{label}</option>
                            ))}
                        </Form.Select>
                    </Form.Group></span>
                )
            },
        }]),
        // {
        //   title: 'Office Use',
        //   align:'center',
        //   render: rowData => {
        //     return <FaIcons.FaLayerGroup style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Office")}></FaIcons.FaLayerGroup>
        //   },
        // } ,
        // {
        //   title: 'Delete',
        //   align:'center',
        //   render: rowData => {
        //     return <FaIcons.FaTrashAlt style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Delete")}></FaIcons.FaTrashAlt>
        //   },
        // } ,
        // {
        //   title: 'Edit',
        //   align:'center',
        //   render: rowData => {
        //     return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
        //   },
        // } 
    ];
};

export default OrderDetailsTable;
