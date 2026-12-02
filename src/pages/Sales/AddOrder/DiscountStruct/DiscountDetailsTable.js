import { useState } from 'react';

const userType = localStorage.getItem("userType")
export const DiscountDetailsTable = (data) => {


    return [
        {
            title: 'Discount Name',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.requestDiscountHeader ? (rowData?.requestDiscountHeader?.discountName === "Others" ? rowData?.requestDiscountHeader?.discountName1 : rowData?.requestDiscountHeader?.discountName) : rowData?.discountName}</span>;
            },
        },
        ...(data.length > 0 ? [{
            title: 'Discount Basis',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.requestDiscountBasis?.discountBasis}</span>;
            }
        },
        {
            title: 'Discount Type',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.discountTypeMaster?.discountType}</span>;
            }
        },
        ...((data[0]?.requestDiscountBasis?.discountBasis === "Percentage Based Discount" && ["Standard Discount", "Qty Based Discount"].includes(data[0]?.discountTypeMaster?.discountType)) ? [{
            title: 'Disc. %',
            align: 'right',
            render: rowData => {
                return <span>{rowData.discountPercentage}</span>;
            }
        }] : []),
        ...((data[0]?.requestDiscountBasis?.discountBasis === "Per MT Based Discount" && ["Standard Discount", "Qty Based Discount"].includes(data[0]?.discountTypeMaster?.discountType)) ? [{
            title: 'DPMT',
            align: 'right',
            render: rowData => {
                return <span>{rowData.discountPerMt}</span>;
            }
        }] : []),
        ...((["Standard Discount", "Qty Based Discount"].includes(data[0]?.discountTypeMaster?.discountType)) ? [{
            title: 'SVL',
            align: 'right',
            render: rowData => {
                return <span>{rowData.specificVolumeLimit}</span>;
            }
        }] : []),
        {
            title: 'Disc. Mode',
            align: 'left',
            render: rowData => {
                return <span style={{ textWrap: "nowrap" }}>{rowData.discountMode}</span>;
            }
        },
        {
            title: 'Product',
            align: 'left',
            render: (rowData) => {
                const items = rowData?.quality || [];
                return (
                    rowData?.includesAllProducts === "Yes" ? <span style={{ textWrap: "nowrap" }}>All Products</span> : <span>
                        {items.map((item, index) => (
                            <span key={index} style={{ whiteSpace: "nowrap" }}>
                                {item.label}
                                {index < items.length - 1 && ","} {/* Add comma except last */}
                                <br />
                            </span>
                        ))}
                    </span>
                );
            },
        },
        {
            title: 'GSM Range',
            align: 'center',
            render: rowData => {
                const items = rowData?.gsmRanges || [];
                return (
                    rowData?.includesAllGsm === "Yes" ? <span style={{ textWrap: "nowrap" }}>All GSM</span> : <span>
                        {items.map((item, index) => (
                            <span key={index} style={{ whiteSpace: "nowrap" }}>
                                {item}
                                {index < items.length - 1 && ","} {/* Add comma except last */}
                                <br />
                            </span>
                        ))}
                    </span>
                );
            },
        },
        ...((["Slab Based Discount", "Qty Based Discount"].includes(data[0]?.discountTypeMaster?.discountType)) ? [{
            title: 'MMQ',
            align: 'right',
            render: rowData => {
                return <span>{rowData.minimumMonthlyQty}</span>;
            }
        },
        ] : []),
        ...((data[0]?.discountTypeMaster?.discountType === "Slab Based Discount") ? [{
            title: 'Slab Type',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.slabType}</span>
            },
        },
        {
            title: 'Slab',
            align: 'center',
            render: rowData => {
                const items = rowData?.slabEntries || [];
                return (
                    items.length > 0 ? <span
                    >
                        {items.map((item, index) => (
                            <span key={index} style={{
                                whiteSpace: "nowrap"
                            }}>
                                {item}
                                {index < items.length - 1 && ","} {/* Add comma except last */}
                                <br />
                            </span>
                        ))}
                    </span> : <span></span>
                );
            },
        },
        ] : []),
        {
            title: <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Remarks&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>,
            align: 'left',
            render: rowData => {
                return <span>{rowData?.remarks}</span>
            }
        }
            // ])
            , {
            title: 'Next Review Date',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.nextReviewDate ? new Date(rowData?.nextReviewDate)?.toLocaleDateString("en-GB") : ""}</span>;
            }
        },

        ]
            :

            [
                {
                    title: 'Discount Name',
                    align: 'left',
                    render: rowData => {
                        return <span>{rowData?.requestDiscountHeader ? (rowData?.requestDiscountHeader?.discountName === "Others" ? rowData?.requestDiscountHeader?.discountName1 : rowData?.requestDiscountHeader?.discountName) : rowData?.discountName}</span>;
                    },
                },
                {
                    title: 'Discount Basis',
                    align: 'left',
                    render: rowData => {
                        return <span>{rowData?.requestDiscountBasis?.discountBasis}</span>;
                    }
                },
                {
                    title: 'Discount Type',
                    align: 'left',
                    render: rowData => {
                        return <span>{rowData?.discountTypeMaster?.discountType}</span>;
                    }
                },
                {
                    title: 'Disc. Mode',
                    align: 'left',
                    render: rowData => {
                        return <span style={{ textWrap: "nowrap" }}>{rowData?.discountMode}</span>;
                    }
                },
                {
                    title: 'Product',
                    align: 'left',
                    render: (rowData) => {
                        const items = rowData?.quality || [];
                        return (
                            rowData?.includesAllProducts === "Yes" ? <span style={{ textWrap: "nowrap" }}>All Products</span> : <span>
                                {items.map((item, index) => (
                                    <span key={index} style={{ whiteSpace: "nowrap" }}>
                                        {item.label}
                                        {index < items.length - 1 && ","} {/* Add comma except last */}
                                        <br />
                                    </span>
                                ))}
                            </span>
                        );
                    },
                },
                {
                    title: 'GSM Range',
                    align: 'center',
                    render: rowData => {
                        const items = rowData?.gsmValues || [];
                        return (
                            rowData?.includesAllGsm === "Yes" ? <span style={{ textWrap: "nowrap" }}>All GSM</span> : <span>
                                {items.map((item, index) => (
                                    <span key={index} style={{ whiteSpace: "nowrap" }}>
                                        {item}
                                        {index < items.length - 1 && ","} {/* Add comma except last */}
                                        <br />
                                    </span>
                                ))}
                            </span>
                        );
                    },
                },
                ...(userType !== "ClientUser" ? [{
                    title: 'Remarks',
                    align: 'left',
                    render: rowData => {
                        return <TooltipWrapper text={rowData?.remarks} />;
                    }
                }] : [
                    {
                        title: 'Remarks',
                        align: 'left',
                        render: rowData => {
                            return <span>{rowData?.remarks}</span>
                        }
                    }]),
                {
                    title: 'Next Review Date',
                    align: 'center',
                    render: rowData => {
                        return <span>{rowData?.nextReviewDate ? new Date(rowData?.nextReviewDate)?.toLocaleDateString("en-GB") : ""}</span>;
                    }
                },
            ]),
    ];
};


const TooltipWrapper = ({ text }) => {

    const [showTooltip, setShowTooltip] = useState(false);
    const MAX_LENGTH = 30; // ?? max visible length and tooltip line length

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

export default DiscountDetailsTable;