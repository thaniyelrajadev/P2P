
import React from "react";
import classes from "./DataTable.module.css";

const DataTable = ({
  columns = [],
  data = [],
  rowKey = (row) => row.id,
  onRowClick,
  rowClassName,
  emptyMessage = "No data found.",
  compact = false,
  rowProgress,
}) => {
  // Apply one continuous progress background across the complete row.
  const getProgressStyle = (row, index) => {
    if (!rowProgress) return undefined;

    const progress = rowProgress(row, index);

    if (
      !progress ||
      !Number.isFinite(Number(progress.percent))
    ) {
      return undefined;
    }

    const percentage = Math.min(
      Math.max(Number(progress.percent), 0),
      100
    );

    const fillColor = progress.overAllocated
      ? "rgba(239, 68, 68, 0.38)"
      : "rgba(16, 185, 129, 0.38)";

    return {
      backgroundImage: `linear-gradient(
        to right,
        ${fillColor} 0%,
        ${fillColor} ${percentage}%,
        transparent ${percentage}%,
        transparent 100%
      )`,
    };
  };

  return (
    <div className={classes["table-responsive"]}>
      <table
        className={`${classes["dt-table"]} ${
          compact ? classes["dt-table-compact"] : ""
        }`}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  width: col.width || undefined,
                  textAlign: col.align || "left",
                  whiteSpace: col.nowrap ? "nowrap" : undefined,
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className={classes["no-data"]}
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr
                key={rowKey(row, index)}
                className={`
                  ${onRowClick ? classes["dt-row"] : ""}
                  ${rowProgress ? classes["dt-progress-row"] : ""}
                  ${rowClassName ? rowClassName(row) || "" : ""}
                `}
                style={getProgressStyle(row, index)}
                onClick={
                  onRowClick
                    ? (e) => onRowClick(row, e)
                    : undefined
                }
              >
                {/* No extra progress TD here.
                    The gradient is applied directly to TR. */}

                {columns.map((col) => (
                  <td
                    key={col.key}
                    style={{
                      textAlign: col.align || "left",
                      backgroundColor: rowProgress
                        ? "transparent"
                        : undefined,
                    }}
                  >
                    {col.render
                      ? col.render(row)
                      : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
