import { Form } from "react-bootstrap";

export const PriceListTable1 = (handleEditForReview,disable=false) => {
    return [
        {
            title: 'Product',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.product}</span>;

            },
        },
        {
            title: '220 - 229',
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
            title: '230 - 259',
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
            title: '260 - 319',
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
            title: '320 - 400',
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
                                    disabled={disable}
                                    placeholder="0"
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
    ];
};


export default PriceListTable1

