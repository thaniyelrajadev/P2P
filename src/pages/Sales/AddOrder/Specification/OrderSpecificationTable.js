import { Form } from "react-bootstrap";

export const OrderSpecificationTable = (showFormHandler, handleEdit) => {

    return [
        {
            title: 'Unit Name',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.unit}</span>;
            }
        },
        {
              title: 'Grain',
              align: 'left',
              //val:"productQuantity",
              render: rowData => {
                return <span>{rowData.grain}</span>;
              },
            },
        {
            title: 'Mode Of Packing',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.modeOfPacking}</span>;
            }
        },
        {
            title: (
                <span style={{
                    whiteSpace: 'nowrap',
                    display: 'inline-block'
                }}>
                    PCK Type
                </span>
            ),
            align: 'center',
            render: rowData => {
                if (rowData?.modeOfPacking == "Sheet") {
                    let nameRow = `pckType${rowData.uniqueId}`
                    return (
                        <span><Form.Group key={nameRow}>
                            <Form.Select
                                id={nameRow}
                                defaultValue={rowData?.pckType}
                                onChange={(e) => handleEdit("pckType", e.target.value, rowData)}
                                style={{ minWidth: '65px' }}
                            >
                                {[{ value: "Bundle", label: "Bundle" }, { value: "Pallet", label: "Pallet" }, { value: "Bulk Pallet", label: "Bulk Pallet" }].map(({ value, label }, index) => (
                                    <option value={value}>{label}</option>
                                ))}
                            </Form.Select>
                        </Form.Group></span>
                    )
                } else {
                    return <span>{rowData?.pckType || "N/A"}</span>
                }
            }

        },
        // {
        //     title: 'Color Shade',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{rowData?.sizeA}</span>;
        //     }
        // },
        {
            title: (
                <span style={{
                    whiteSpace: 'nowrap',
                    display: 'inline-block'
                }}>
                    Color Shade
                </span>
            ),
            align: 'center',
            render: rowData => {
                if (rowData?.product?.colorShade?.toLowerCase().trim() === "yes") {
                    let nameRow = `color${rowData.uniqueId}`
                    return (
                        <span><Form.Group key={nameRow}>
                            <Form.Select
                                id={nameRow}
                                defaultValue={rowData?.colorShade}
                                onChange={(e) => handleEdit("colorShade", e.target.value, rowData)}
                                style={{ minWidth: '65px' }}
                            >
                                {[{ value: "", label: "Select" }, { value: "White", label: "White" }, { value: "Golden Yellow", label: "Golden Yellow" }, { value: "Yellow", label: "Yellow" }, { value: "Pink", label: "Pink" }].map(({ value, label }, index) => (
                                    <option value={value}>{label}</option>
                                ))}
                            </Form.Select>
                        </Form.Group></span>
                    )
                } else {
                    return <span>{"N/A"}</span>
                }
            }

        },
        // {
        //     title: 'Grain',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData?.grain}</span>;
        //     }
        // },
        {
            title: 'Sheets',
            align: 'right',
            render: rowData => {
                return <span>{rowData?.noOfSheets}</span>;
            },
        },
        {
            title: 'Ream Weight',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.reamWeight}</span>;
            }
        },
        {
            title: (
                <span style={{
                    whiteSpace: 'nowrap',
                    display: 'inline-block'
                }}>
                    Core ID
                </span>
            ),
            align: 'center',
            render: rowData => {
                if (rowData?.modeOfPacking == "Reel") {
                    let nameRow = `core${rowData.uniqueId}`
                    return (
                        <span><Form.Group key={nameRow}>
                            <Form.Select
                                id={nameRow}
                                defaultValue={rowData?.coreID}
                                onChange={(e) => handleEdit("coreID", e.target.value, rowData)}
                                style={{ minWidth: '65px' }}
                            >
                                {[{ value: "", label: "Select" }, { value: "3", label: "3 inches" }, { value: "6", label: "6 inches" }, { value: "12", label: "12 inches" }].map(({ value, label }, index) => (
                                    <option value={value}>{label}</option>
                                ))}
                            </Form.Select>
                        </Form.Group></span>
                    )
                } else {
                    return <span>{rowData?.coreID || "N/A"}</span>
                }
            }

        },

        {
            title: (
                <span style={{
                    whiteSpace: 'nowrap',
                    display: 'inline-block'
                }}>
                    Reel OD (CM)
                </span>
            ),
            align: 'center',
            render: rowData => {
                if (rowData?.modeOfPacking == "Reel") {
                    let nameRow = `reel${rowData.uniqueId}`
                    return (
                        <span><Form.Group key={nameRow}>
                            <Form.Select
                                id={nameRow}
                                defaultValue={rowData?.reamOD}
                                onChange={(e) => handleEdit("reamOD", e.target.value, rowData)}
                                style={{ minWidth: '65px' }}
                            >
                                {[{ value: "", label: "Select" }, { value: "90", label: "90 cms" }, { value: "95", label: "95 cms" }, { value: "100", label: "100 cms" }, { value: "105", label: "105 cms" }, { value: "110", label: "110 cms" }, { value: "115", label: "115 cms" }, { value: "120", label: "120 cms" }, { value: "125", label: "125 cms" }, { value: "130", label: "130 cms" }].map(({ value, label }, index) => (
                                    <option value={value}>{label}</option>
                                ))}
                            </Form.Select>
                        </Form.Group></span>
                    )
                } else {
                    return <span>{rowData?.reamOD || "N/A"}</span>
                }
            }

        },
    ];
};


export default OrderSpecificationTable

