import React from "react";
import classes from "./ApproveTable.module.css";

const ApproveTable = ({ data = [], cols = [] }) => {
  return (
    <div className={classes.tableWrapper}>
      <table className={classes.approveTable}>

        <thead>
          <tr>
            {cols.map((col, index) => (
              <th
                key={index}
                style={{ textAlign: col.align || "left" }}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>

          {data.length === 0 && (
            <tr>
              <td colSpan={cols.length} className={classes.noData}>
                No Data Available
              </td>
            </tr>
          )}

          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className={classes.row}>
              {cols.map((col, colIndex) => (
                <td
                  key={colIndex}
                  style={{ textAlign: col.align || "left" }}
                >
                  {col.render
                    ? col.render(row)
                    : row[col.field] || "-"}
                </td>
              ))}
            </tr>
          ))}

        </tbody>

      </table>
    </div>
  );
};

export default ApproveTable;