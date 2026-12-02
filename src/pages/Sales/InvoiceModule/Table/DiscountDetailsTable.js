import { Form } from 'react-bootstrap';

export const DiscountDetailsTable = (handleEdit) => {

    return [
        // {
        //     title: 'Disc. Basis',
        //     align: 'left',
        //     render: rowData => {
        //         return <span>{rowData?.requestDiscountBasis?.discountBasis}</span>;

        //     },
        // },
        // {
        //     title: 'Disc. Type',
        //     align: 'left',
        //     render: rowData => {
        //         return (
        //             <span>{rowData?.discountTypeMaster?.discountType}</span>
        //         )
        //     },
        // },
        {
            title: 'Discount Name',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.requestDiscountHeader ? (rowData?.requestDiscountHeader?.discountName === "Others" ? rowData?.requestDiscountHeader?.discountName1 : rowData?.requestDiscountHeader?.discountName) : rowData?.discountName}</span>;
            },
        },
        // {
        //     title: 'Disc. %',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             (rowData?.requestDiscountBasis?.discountBasis === "Percentage Based Discount" && ["Standard Discount", "Qty Based Discount"].includes(rowData?.discountTypeMaster?.discountType)) ? <span></span> :
        //                 <span>{rowData.discountPercentage}</span>
        //         )
        //     },
        // },
        // {
        //     title: 'Disc. Per MT',
        //     align: 'right',
        //     render: rowData => {
        //         return (
        //             (rowData?.requestDiscountBasis?.discountBasis === "Per MT Based Discount" && ["Standard Discount", "Qty Based Discount"].includes(rowData?.discountTypeMaster?.discountType)) ? <span></span> :
        //                 <span>{rowData.discountPerMt}</span>
        //         )
        //     },
        // },
        {
            title: 'Disc. %',
            align: 'right',
            render: (rowData) => {
                const isEditable =
                    rowData?.discountPercentage ? true : false
                // rowData?.requestDiscountBasis?  (rowData?.requestDiscountBasis?.discountBasis === "Percentage Based Discount" &&
                // ["Standard Discount", "Qty Based Discount"].includes(rowData?.discountTypeMaster?.discountType) ):false ;

                return (
                    isEditable ? (
                        <Form.Control
                            type="text"
                            defaultValue={rowData.discountPercentage}
                            onChange={(e) => handleEdit("discountPercentage", e.target.value, rowData)}
                            // onBlur={(e) => handleEdit("discountPercentageBlur", e.target.value, rowData)}
                            style={{ width: "100px", textAlign: "right" }}
                        />
                    ) : (
                        <span>{rowData.discountPercentage}</span>
                    )
                );
            },
        },
        {
            title: 'Disc. Per MT',
            align: 'right',
            render: (rowData) => {
                const isEditable =
                    rowData?.discountPerMt ? true : false;

                return (
                    isEditable ? (
                        <Form.Control
                            type="text"
                            defaultValue={rowData.discountPerMt}
                            onChange={(e) => handleEdit("discountPerMt", e.target.value, rowData)}
                            // onBlur={(e) => handleEditSave("discountPerMtBlur", e.target.value, rowData)}
                            style={{ width: "100px", textAlign: "right" }}
                        />
                    ) : (
                        <span>{rowData.discountPerMt}</span>
                    )
                );
            },
        }
        ,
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
        //     title: 'Slab',
        //     align: 'center',
        //     render: rowData => {
        //         const items = rowData?.slabEntries || [];
        //         return (
        //             items.length > 0 ? <span
        //             >
        //                 {items.map((item, index) => (
        //                     <span key={index} style={{
        //                         whiteSpace: "nowrap"
        //                     }}>
        //                         {item}
        //                         {index < items.length - 1 && ","} {/* Add comma except last */}
        //                         <br />
        //                     </span>
        //                 ))}
        //             </span> : <span></span>
        //         );
        //     },
        // },
        {
            title: "IsApplicable",
            align: 'center',
            render: rowData => {
                return (
                    <span><Form.Group key={rowData?.requestDiscountDetailId}>
                        <Form.Select
                            id={rowData?.requestDiscountDetailId}
                            defaultValue={rowData?.isApplicable || "No"}
                            onChange={(e) => handleEdit("isApplicable", e.target.value, rowData)}
                        >
                            {[{ value: "No", label: "No" }, { value: "Yes", label: "Yes" }].map(({ value, label }, index) => (
                                <option value={value}>{label}</option>
                            ))}
                        </Form.Select>
                    </Form.Group></span>
                )
            },
        },
    ];
};

export default DiscountDetailsTable;