import { useState } from 'react';
import * as FaIcons from 'react-icons/fa'

const userType = localStorage.userType;
export const DiscountHistoryTable = () => {
    return [

        {
      title: 'Field',
      align: 'left',
      render: rowData => <span>{rowData.field}</span>,
    },
    {
      title: 'Old Value',
      align: 'left',
      render: rowData => {
        const field = rowData?.field;

        if (field === "GSM Ranges" || field === "Quality") {
          // If backend sends "All GSM" or "All Products", show directly
          if (typeof rowData?.oldValue === "string") {
            return <span style={{ whiteSpace: "nowrap" }}>{rowData.oldValue}</span>;
          }

          const items = rowData?.oldValue || [];
          return (
            <span>
              {items.map((item, index) => (
                <span key={index} style={{ whiteSpace: "nowrap" }}>
                  {item.label || item}
                  {index < items.length - 1 && ","}
                  <br />
                </span>
              ))}
            </span>
          );
        }

        if (field === "Slab Entries") {
          const items = rowData?.oldValue || [];
          return (
            items.length > 0 ? (
              <span>
                {items.map((item, index) => (
                  <span key={index} style={{ whiteSpace: "nowrap" }}>
                    {item}
                    {index < items.length - 1 && ","}
                    <br />
                  </span>
                ))}
              </span>
            ) : <span></span>
          );
        }

        return <span>{rowData.oldValue}</span>;
      },
    },
    {
      title: 'New Value',
      align: 'left',
      render: rowData => {
        const field = rowData?.field;

        if (field === "GSM Ranges" || field === "Quality") {
          if (typeof rowData?.newValue === "string") {
            return <span style={{ whiteSpace: "nowrap" }}>{rowData.newValue}</span>;
          }

          const items = rowData?.newValue || [];
          return (
            <span>
              {items.map((item, index) => (
                <span key={index} style={{ whiteSpace: "nowrap" }}>
                  {item.label || item}
                  {index < items.length - 1 && ","}
                  <br />
                </span>
              ))}
            </span>
          );
        }

        if (field === "Slab Entries") {
          const items = rowData?.newValue || [];
          return (
            items.length > 0 ? (
              <span>
                {items.map((item, index) => (
                  <span key={index} style={{ whiteSpace: "nowrap" }}>
                    {item}
                    {index < items.length - 1 && ","}
                    <br />
                  </span>
                ))}
              </span>
            ) : <span></span>
          );
        }

        return <span>{rowData.newValue}</span>;
      },
    },
    {
      title: 'Changed On',
      align: 'center',
      render: rowData => <span>{rowData.changedOn}</span>,
    },
    {
      title: 'Changed Time',
      align: 'center',
      render: rowData => <span>{rowData.changedTime}</span>,
    },
    ...(userType !== "ClientUser" ?[{
      title: 'Modified By',
      align: 'left',
      render: rowData => <span>{rowData.modifiedBy}</span>,
    }]:[]),
        // // {
        // //     title: "Form No",
        // //     align: "center",
        // //     render: rowData => {
        // //         return <span>{rowData?.formNo}</span>
        // //     }
        // // },
        // // {
        // //     title: 'Dealer',
        // //     align: 'left',
        // //     val: "dealers?.customerName",
        // //     render: rowData => {
        // //         return <span>{rowData?.dealers?.customerName}</span>;
        // //     },
        // // },
        // // {
        // //     title: 'Customer',
        // //     align: 'left',
        // //     val: "customers?.customerName",
        // //     render: rowData => {
        // //         return <span>{rowData?.customers?.customerName}</span>;
        // //     },
        // // },
        // // {
        // //     title: 'Product Category',
        // //     align: 'left',
        // //     render: rowData => {
        // //         return <span>{rowData.productCategory}</span>;
        // //     },
        // // },
        // // {
        // //     title: 'Discount Name',
        // //     align: 'left',
        // //     render: rowData => {
        // //         return <span>{rowData.discountName}</span>;
        // //     },
        // // },
        // // {
        // //     title: 'Req. Date',
        // //     align: 'center',
        // //     render: rowData => {
        // //         return <span>{rowData.requestDate ? new Date(rowData.requestDate)?.toLocaleDateString("en-GB") : ""}</span>;
        // //     },
        // // },
        // {
        //     title: 'App. From Date',
        //     align: 'center',
        //     render: rowData => {
        //         return <span>{rowData?.requestDiscountHeaderTransaction?.applicableFromDate ? new Date(rowData?.requestDiscountHeaderTransaction?.applicableFromDate)?.toLocaleDateString("en-GB") : ""}</span>;
        //     },
        // },
        // {
        //     title: 'App. To Date',
        //     align: 'center',
        //     render: rowData => {
        //         return <span>{rowData?.requestDiscountHeaderTransaction?.applicableToDate ? new Date(rowData?.requestDiscountHeaderTransaction?.applicableToDate)?.toLocaleDateString("en-GB") : ""}</span>;
        //     },
        // },
        // {
        //     title: 'Discount Basis',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{rowData?.requestDiscountBasis?.discountBasis}</span>;
        //     }
        // },
        // {
        //     title: 'Discount Type',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{rowData?.discountTypeMaster?.discountType}</span>;
        //     }
        // },
        // {
        //     title: 'Disc. %',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData.discountPercentage || "NA"}</span>;
        //     }
        // },
        // {
        //     title: 'DPMT',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData.discountPerMt || "NA"}</span>;
        //     }
        // },
        // {
        //     title: 'SVL',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData.specificVolumeLimit || "NA"}</span>;
        //     }
        // },
        // {
        //     title: 'Disc. Mode',
        //     align: 'left',
        //     render: rowData => {
        //         return <span style={{ textWrap: "nowrap" }}>{rowData.discountMode}</span>;
        //     }
        // },
        // {
        //     title: 'Product',
        //     align: 'left',
        //     render: (rowData) => {
        //         const items = rowData?.quality || [];
        //         return (
        //             rowData?.includesAllProducts === "Yes" ? <span style={{ textWrap: "nowrap" }}>All Products</span> : <span>
        //                 {items.map((item, index) => (
        //                     <span key={index} style={{ whiteSpace: "nowrap" }}>
        //                         {item.label}
        //                         {index < items.length - 1 && ","} {/* Add comma except last */}
        //                         <br />
        //                     </span>
        //                 ))}
        //             </span>
        //         );
        //     },
        // },
        // {
        //     title: 'GSM Range',
        //     align: 'center',
        //     render: rowData => {
        //         const items = rowData?.gsmRanges || [];
        //         return (
        //             rowData?.includesAllGsm === "Yes" ? <span style={{ textWrap: "nowrap" }}>All GSM</span> : <span>
        //                 {items.map((item, index) => (
        //                     <span key={index} style={{ whiteSpace: "nowrap" }}>
        //                         {item}
        //                         {index < items.length - 1 && ","} {/* Add comma except last */}
        //                         <br />
        //                     </span>
        //                 ))}
        //             </span>
        //         );
        //     },
        // },
        // {
        //     title: 'MMQ',
        //     align: 'right',
        //     render: rowData => {
        //         return <span>{rowData.minimumMonthlyQty || "NA"}</span>;
        //     }
        // },
        // {
        //     title: 'Slab Type',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{rowData?.slabType || "NA"}</span>
        //     },
        // },
        // {
        //     title: 'Slab',
        //     align: 'center',
        //     render: rowData => {
        //         const items = rowData?.slabEntries || [];
        //         return (
        //             items.length > 0 ? <span >
        //                 {items.map((item, index) => (
        //                     <span key={index} style={{ whiteSpace: "nowrap"}}>
        //                         {item}
        //                         {index < items.length - 1 && ","} {/* Add comma except last */}
        //                         <br />
        //                     </span>
        //                 ))}
        //             </span> :  "NA"
        //         );
        //     },
        // },
        // {
        //     title: 'NR Date',
        //     align: 'center',
        //     render: rowData => {
        //         return <span>{rowData?.nextReviewDate ? new Date(rowData?.nextReviewDate)?.toLocaleDateString("en-GB") : ""}</span>;
        //     }
        // },
        ]
};

const TooltipWrapper = ({ text }) => {
    const [showTooltip, setShowTooltip] = useState(false);
    const MAX_LENGTH = 40; // ?? max visible length and tooltip line length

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

export default DiscountHistoryTable

