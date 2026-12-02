import React from "react";
import classes from "./DynamicPriceTables.module.css";

const DynamicPriceTables = ({ data, handlePriceChange, showFormHandler, isApproval, isView }) => {
  return (
    <div>
      {data.map((group, gIndex) => {
        const gsmList = Object.keys(group.products[0]?.prices || {});

        return (
          <div key={gIndex} className={classes.tableWrapper}>
            <div className={classes.tableHeader}>
              {/* Price List For {group.groupName || "Group " + gIndex} */}
              Price List For {"Group " + Number(gIndex + 1)}
            </div>

            <div className={classes.tableContainer}>
              <table className={classes.table}>
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Product</th>
                    {/* {gsmList.map((gsm, i) => (
                      <th key={i}>{gsm}</th>
                    ))} */}
                    {gsmList.map((gsm, i) => {
                      const [min, max] = gsm.split("-");
                      return (
                        <th key={i}>
                          {max === "1000" ? `${min} - Above` : `${gsm}`}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {group.products.map((product, pIndex) => (
                    <tr key={product.productId}>
                      <td>{pIndex + 1}</td>
                      <td style={{ textAlign: "left" }}>{isView ? (
                        <span style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler({ productId: product.productId }, "veiwList")} >
                          {product.productName}
                        </span>
                      ) : (
                        <span>{product.productName}</span>
                      )}</td>
                      {gsmList.map((gsm, i) => {
                        const current = product.prices[gsm];
                        const old = product.oldPrices ? product.oldPrices[gsm] : null;
                        const oldDetail = product.oldPriceDetails ? product.oldPriceDetails[gsm] : null;
                        return (
                          <td key={i}>
                            {isView ? (
                              // VIEW ONLY MODE: show only current price
                              <span>{current}</span>
                            ) : isApproval ? (
                              // APPROVAL MODE: show strikethrough old price if different
                              <div>
                                {((old && old !== current) || old == 0) ? (
                                  <span
                                    style={{
                                      color: "red",
                                      textDecoration: "line-through",
                                      marginRight: 5,
                                      cursor: "pointer"
                                    }}
                                    onClick={showFormHandler({
                                      productName: product.productName,
                                      gsmRange: gsm,
                                      itemId: oldDetail ? oldDetail.priceItemId : null
                                    }, "showHistory")}
                                  >
                                     {old} 
                                   </span> 
                                ) : null}
                                <span>{current}</span>
                              </div>
                            ) : (
                              // EDIT MODE: show input box
                              <input
                                type="text"
                                className={classes.inputBox}
                                value={current ?? ""}
                                onChange={(e) => {
                                  const newValue = e.target.value;
                                  if (/^\d*$/.test(newValue)) {
                                    handlePriceChange(group.groupId, product.productId, gsm, newValue);
                                  }
                                }}
                              />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DynamicPriceTables;
