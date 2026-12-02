import React from "react";
import classes from "./DynamicPriceTables.module.css";

const PriceHistoryTable = ({ data }) => {
  if (!data || data.length === 0) return <div>No history found</div>;

  const allGsm = Array.from(
    new Set(data.flatMap(d => Object.keys(d.prices)))
  );

  return (
    <div className={classes.tableContainer}>
      <table className={classes.table}>
        <thead>
          <tr>
            <th>Valid From</th>
            <th>Valid To</th>
            <th>Product Name</th>
            {allGsm.map((gsm, i) => (
              <th key={i}>{gsm}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td>{row.validFrom}</td>
              <td>{row.validTo}</td>
              <td>{row.productName}</td>
              {allGsm.map((gsm, i) => (
                <td key={i}>{row.prices[gsm] ?? 0}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PriceHistoryTable;
