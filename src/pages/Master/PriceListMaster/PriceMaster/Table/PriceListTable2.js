import { Form } from "react-bootstrap";

export const PriceListTable2 = (handleEditForReview,disable=false) => {
    return [
        {
            title: 'Product',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.product}</span>;

            },
        },
        {
            title: '180 - 199',
            align: 'right',
            render: rowData => {
                return (
                    <span >
                        {
                            <Form.Group key="Range1">
                                <Form.Control
                                    type="number"
                                    id={`Range1-${rowData.rowId}`}
                                    name={`range1`}
                                    required
                                    min={1}
                                    step={1}
                                    disabled={disable}
                                    // value={rowData.range1 || 0}
                                    placeholder="0"
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                                            handleEditForReview("range1", value, rowData);
                                        }
                                    }}
                                ></Form.Control>
                            </Form.Group>
                        }
                    </span>
                )
            },
        },
        {
            title: '200 - 229',
            align: 'right',
            render: rowData => {
                return (
                    <span >
                        {
                            <Form.Group key="Range2">
                                <Form.Control
                                    type="number"
                                    id={`Range2-${rowData.rowId}`}
                                    name={`range2`}
                                    required
                                    min={1}
                                    step={1}
                                    disabled={disable}
                                    // value={rowData.range2 || 0}
                                    placeholder="0"
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                                            handleEditForReview("range2", value, rowData);
                                        }
                                    }}
                                ></Form.Control>
                            </Form.Group>
                        }
                    </span>
                )
            },
        },
        {
            title: '230 - 249',
            align: 'right',
            render: rowData => {
                return (
                    <span >
                        {
                            <Form.Group key="Range3">
                                <Form.Control
                                    type="number"
                                    id={`Range3-${rowData.rowId}`}
                                    name={`range3`}
                                    required
                                    min={1}
                                    step={1}
                                    disabled={disable}
                                    // value={rowData.range3 || 0}
                                    placeholder="0"
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                                            handleEditForReview("range3", value, rowData);
                                        }
                                    }}
                                ></Form.Control>
                            </Form.Group>
                        }
                    </span>
                )
            },
        },
        {
            title: '250 - 279',
            align: 'right',
            render: rowData => {
                return (
                    <span >
                        {
                            <Form.Group key="Range4">
                                <Form.Control
                                    type="number"
                                    id={`Range4-${rowData.rowId}`}
                                    name={`range4`}
                                    required
                                    min={1}
                                    step={1}
                                    placeholder="0"
                                    disabled={disable}
                                    // value={rowData.range4 || 0}
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                                            handleEditForReview("range4", value, rowData);
                                        }
                                    }}
                                ></Form.Control>
                            </Form.Group>
                        }
                    </span>
                )
            },
        },
        {
            title: '280 - 319',
            align: 'right',
            render: rowData => {
                return (
                    <span >
                        {
                            <Form.Group key="Range5">
                                <Form.Control
                                    type="number"
                                    id={`Range5-${rowData.rowId}`}
                                    name={`Range5`}
                                    required
                                    min={1}
                                    step={1}
                                    disabled={disable}
                                    // value={rowData.range2 || 0}
                                    placeholder="0"
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                                            handleEditForReview("Range5", value, rowData);
                                        }
                                    }}
                                ></Form.Control>
                            </Form.Group>
                        }
                    </span>
                )
            },
        },
        {
            title: '320 - 400',
            align: 'right',
            render: rowData => {
                return (
                    <span >
                        {
                            <Form.Group key="Range6">
                                <Form.Control
                                    type="number"
                                    id={`Range6-${rowData.rowId}`}
                                    name={`Range6`}
                                    required
                                    min={1}
                                    step={1}
                                    disabled={disable}
                                    // value={rowData.range3 || 0}
                                    placeholder="0"
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                                            handleEditForReview("Range6", value, rowData);
                                        }
                                    }}
                                ></Form.Control>
                            </Form.Group>
                        }
                    </span>
                )
            },
        },
        {
            title: '401 - 450',
            align: 'right',
            render: rowData => {
                return (
                    <span >
                        {
                            <Form.Group key="Range7">
                                <Form.Control
                                    type="number"
                                    id={`Range7-${rowData.rowId}`}
                                    name={`Range7`}
                                    required
                                    min={1}
                                    step={1}
                                    placeholder="0"
                                    disabled={disable}
                                    // value={rowData.range4 || 0}
                                    onChange={(e) => {
                                        let value = e.target.value;
                                        if (/^\d*\.?\d{0,2}$/.test(value)) {
                                            handleEditForReview("Range7", value, rowData);
                                        }
                                    }}
                                ></Form.Control>
                            </Form.Group>
                        }
                    </span>
                )
            },
        },
    ];
};


export default PriceListTable2

