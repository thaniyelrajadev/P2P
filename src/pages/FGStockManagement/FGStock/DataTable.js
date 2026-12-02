

import React, { useMemo, useState } from "react";

export default function DataTable({ cols, data, getRowKey, emptyState, onRowClick }) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");

  const sortableCols = useMemo(() => cols.filter((c) => c.sortable !== false), [cols]);

  const sorted = useMemo(() => {
    if (!sortKey) return data;
    const col = cols.find((c) => c.key === sortKey);
    if (!col || !col.getValue) return data;
    const out = [...data].sort((a, b) => {
      const va = col.getValue(a);
      const vb = col.getValue(b);
      if (va < vb) return -1;
      if (va > vb) return 1;
      return 0;
    });
    if (sortDir === "desc") out.reverse();
    return out;
  }, [data, sortKey, sortDir, cols]);

  const handleSort = (col) => {
    if (col.sortable === false) return;
    if (sortKey === col.key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(col.key);
      setSortDir("asc");
    }
  };

  const hasTotals = cols.some((c) => typeof c.renderTotal === "function");

  if (!data || data.length === 0) {
    return (
      <div className="dtbl-wrap">
        <style>{DATATABLE_CSS}</style>
        <div className="dtbl-empty">{emptyState || "No data."}</div>
      </div>
    );
  }

  return (
    <div className="dtbl-wrap">
      <style>{DATATABLE_CSS}</style>
      <div className="dtbl-scroll">
        <table className="dtbl-table">
          <thead>
            <tr>
              {cols.map((col) => (
                <th
                  key={col.key}
                  className={`dtbl-th ${col.align === "right" ? "dtbl-right" : ""} ${
                    col.sortable === false ? "" : "dtbl-sortable"
                  }`}
                  onClick={() => handleSort(col)}
                >
                  <span className="dtbl-thlabel">
                    {col.title}
                    {sortKey === col.key && (
                      <span className="dtbl-sortarrow">{sortDir === "asc" ? " ?" : " ?"}</span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr
                key={getRowKey(row)}
                className="dtbl-row"
                onClick={(e) => {
                  if (e.target.closest("[data-stop-row-click]")) return;
                  onRowClick && onRowClick(row);
                }}
              >
                {cols.map((col) => (
                  <td
                    key={col.key}
                    className={`dtbl-td ${col.align === "right" ? "dtbl-right" : ""}`}
                    data-stop-row-click={col.stopRowClick ? "true" : undefined}
                  >
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          {hasTotals && (
            <tfoot>
              <tr className="dtbl-totalsrow">
                {cols.map((col) => (
                  <td key={col.key} className={`dtbl-td dtbl-total ${col.align === "right" ? "dtbl-right" : ""}`}>
                    {col.renderTotal ? col.renderTotal(sorted) : null}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}

const DATATABLE_CSS = `
.dtbl-wrap {
  border: 1px solid #E3E1DC;
  border-radius: 10px;
  background: #FFFFFF;
  overflow: hidden;
}
.dtbl-scroll {
  overflow-x: auto;
}
.dtbl-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
  font-family: "Inter", system-ui, -apple-system, sans-serif;
}
.dtbl-th {
  text-align: left;
  padding: 11px 14px;
  background: #F7F6F3;
  color: #6B6A66;
  font-weight: 600;
  font-size: 11.5px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border-bottom: 1px solid #E3E1DC;
  white-space: nowrap;
  user-select: none;
}
.dtbl-sortable { cursor: pointer; }
.dtbl-sortable:hover { color: #2E2C28; }
.dtbl-sortarrow { color: #C9862B; font-size: 10px; }
.dtbl-right { text-align: right; }
.dtbl-row {
  border-bottom: 1px solid #EFEEEA;
  transition: background 0.12s ease;
}
.dtbl-row:hover { background: #FAF9F6; }
.dtbl-row:last-child { border-bottom: none; }
.dtbl-td {
  padding: 12px 14px;
  color: #2E2C28;
  vertical-align: middle;
}
.dtbl-totalsrow {
  background: #F7F6F3;
  border-top: 2px solid #E3E1DC;
  font-weight: 600;
}
.dtbl-total { color: #2E2C28; }
.dtbl-empty {
  padding: 56px 24px;
  text-align: center;
  color: #8A8880;
  font-family: "Inter", system-ui, -apple-system, sans-serif;
}
`;
