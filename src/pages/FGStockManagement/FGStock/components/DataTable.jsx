// components/DataTable.jsx
import React, { useMemo, useState } from "react";
import Icon from "./icons";
import styles from "./DataTable.module.css";

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50, 100];
const DEFAULT_COL_WIDTH = 150;

export default function DataTable({
  cols,
  data,
  getRowKey,
  onRowClick,
  emptyState,
  showTotals = true,
  stickyColCount = 0,
}) {
  const [globalSearch, setGlobalSearch] = useState("");
  const [colSearch, setColSearch] = useState({});
  const [openColSearch, setOpenColSearch] = useState(null);
  const [sort, setSort] = useState({ key: null, dir: null }); // dir: 'asc' | 'desc'
  const [fullscreen, setFullscreen] = useState(false);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(ROWS_PER_PAGE_OPTIONS[0]);

  const searchableCols = useMemo(() => cols.filter((c) => c.searchable !== false && c.getValue), [cols]);

  // Width used for each column  enforced on both <th> and <td> so the
  // sticky-column left offsets below are always correct, and so the table
  // actually overflows horizontally (enabling the scrollbar) when needed.
  const colWidth = (c) => c.width || DEFAULT_COL_WIDTH;

  // Cumulative left offset for each column, used to pin the first
  // `stickyColCount` columns in place while the rest of the table scrolls
  // horizontally underneath them.
  const leftOffsets = useMemo(() => {
    const offsets = [];
    let running = 0;
    cols.forEach((c) => {
      offsets.push(running);
      running += colWidth(c);
    });
    return offsets;
  }, [cols]);

  const filtered = useMemo(() => {
    let out = data;

    if (globalSearch.trim()) {
      const q = globalSearch.trim().toLowerCase();
      out = out.filter((r) =>
        searchableCols.some((c) => String(c.getValue(r) ?? "").toLowerCase().includes(q))
      );
    }

    Object.entries(colSearch).forEach(([key, val]) => {
      if (!val || !val.trim()) return;
      const col = cols.find((c) => c.key === key);
      if (!col || !col.getValue) return;
      const q = val.trim().toLowerCase();
      out = out.filter((r) => String(col.getValue(r) ?? "").toLowerCase().includes(q));
    });

    return out;
  }, [data, globalSearch, colSearch, searchableCols, cols]);

  const sorted = useMemo(() => {
    if (!sort.key || !sort.dir) return filtered;
    const col = cols.find((c) => c.key === sort.key);
    if (!col || !col.getValue) return filtered;
    const list = [...filtered];
    list.sort((a, b) => {
      const va = col.getValue(a);
      const vb = col.getValue(b);
      if (typeof va === "number" && typeof vb === "number") return va - vb;
      return String(va ?? "").localeCompare(String(vb ?? ""));
    });
    if (sort.dir === "desc") list.reverse();
    return list;
  }, [filtered, sort, cols]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / rowsPerPage));
  const safePage = Math.min(page, totalPages);
  const pageRows = useMemo(
    () => sorted.slice((safePage - 1) * rowsPerPage, safePage * rowsPerPage),
    [sorted, safePage, rowsPerPage]
  );

  const toggleSort = (key) => {
    setSort((s) => {
      if (s.key !== key) return { key, dir: "asc" };
      if (s.dir === "asc") return { key, dir: "desc" };
      return { key: null, dir: null };
    });
  };

  const toggleColSearch = (key) => {
    setOpenColSearch((k) => (k === key ? null : key));
  };

  if (!data.length) {
    return <div className={styles.tableScroll}>{emptyState}</div>;
  }

  // Returns the inline style needed to pin a cell as a frozen column.
  // `isHeader` bumps z-index above body cells and above the plain sticky
  // header so the frozen header corner always wins layering, and paints a
  // divider shadow on the last frozen column so it's visually obvious where
  // the frozen region ends and the scrollable region begins.
  const stickyColStyle = (index, isHeader, isTotalsRow) => {
    if (index >= stickyColCount) return {};
    const isLastSticky = index === stickyColCount - 1;
    return {
      position: "sticky",
      left: leftOffsets[index],
      zIndex: isHeader ? 5 : 2,
      background: isHeader ? "#1b3a5c" : isTotalsRow ? "#f3f1e9" : "#ffffff",
      boxShadow: isLastSticky ? "2px 0 4px rgba(0,0,0,0.12)" : undefined,
    };
  };

  // The outer wrapper is now the single vertical scroll container. Both the
  // <thead> cells and the pagination bar are position:sticky relative to
  // THIS element, so the header stays pinned to the top and the pagination
  // bar stays pinned to the bottom while the rows in between scroll.
  return (
    <div
      className={`dtScrollOuter ${fullscreen ? styles.dtFullscreen : ""}`}
      style={{
        maxHeight: fullscreen ? "100vh" : "65vh",
        overflowY: "scroll",
        overflowX: "hidden",
        position: "relative",
        scrollbarWidth: "auto",
        scrollbarColor: "#b9b2a0 #f1efe6",
      }}
    >
      <style>{`
        .dtScrollOuter::-webkit-scrollbar { width: 12px; height: 12px; }
        .dtScrollOuter::-webkit-scrollbar-track { background: #f1efe6; }
        .dtScrollOuter::-webkit-scrollbar-thumb { background: #b9b2a0; border-radius: 6px; border: 2px solid #f1efe6; }
        .dtScrollOuter::-webkit-scrollbar-thumb:hover { background: #9a927c; }
        .dtTableScrollInner::-webkit-scrollbar { width: 12px; height: 12px; }
        .dtTableScrollInner::-webkit-scrollbar-track { background: #f1efe6; }
        .dtTableScrollInner::-webkit-scrollbar-thumb { background: #b9b2a0; border-radius: 6px; border: 2px solid #f1efe6; }
        .dtTableScrollInner::-webkit-scrollbar-thumb:hover { background: #9a927c; }
      `}</style>

      <div
        className={`${styles.tableScroll} dtTableScrollInner`}
        style={{
          overflowX: "scroll",
          scrollbarWidth: "auto",
          scrollbarColor: "#b9b2a0 #f1efe6",
        }}
      >
        <table style={{ borderCollapse: "separate", borderSpacing: 0, width: "100%", tableLayout: "fixed" }}>
          <colgroup>
            {cols.map((c) => (
              <col key={c.key} style={{ width: colWidth(c), minWidth: colWidth(c) }} />
            ))}
          </colgroup>
          <thead
            style={{
              position: "sticky",
              top: 0,
              zIndex: 3,
              boxShadow: "0 1px 0 rgba(0,0,0,0.08)",
            }}
          >
            <tr>
              {cols.map((c, i) => {
                const sortable = c.sortable !== false && !!c.getValue;
                const searchable = c.searchable !== false && !!c.getValue;
                const isSorted = sort.key === c.key;
                const isSearchOpen = openColSearch === c.key;
                return (
                  <th
                    key={c.key}
                    className={c.align === "right" ? styles.numCol : ""}
                    style={{
                      ...c.headerStyle,
                      background: "#1b3a5c",
                      color: "#fff",
                      width: colWidth(c),
                      minWidth: colWidth(c),
                      ...stickyColStyle(i, true, false),
                    }}
                  >
                    <div className={`${styles.dtThInner} ${c.align !== "right" ? styles.dtThLeft : ""}`}>
                      {sortable ? (
                        <button type="button" className={styles.dtSortBtn} onClick={() => toggleSort(c.key)}>
                          <span>{c.title}</span>
                          <span className={`${styles.dtSortArrow} ${isSorted ? styles.active : ""}`}>
                            {Icon.sortArrows}
                          </span>
                        </button>
                      ) : (
                        <span>{c.title}</span>
                      )}
                      {searchable && (
                        <button
                          type="button"
                          className={`${styles.dtColSearchBtn} ${isSearchOpen ? styles.active : ""}`}
                          title={`Search ${c.title}`}
                          onClick={() => toggleColSearch(c.key)}
                        >
                          {Icon.colSearch}
                        </button>
                      )}
                    </div>
                    {searchable && isSearchOpen && (
                      <input
                        className={styles.dtColSearchInput}
                        placeholder={`Filter ${c.title}`}
                        value={colSearch[c.key] || ""}
                        onChange={(e) => {
                          setColSearch((s) => ({ ...s, [c.key]: e.target.value }));
                          setPage(1);
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((r, i) => (
              <tr
                key={getRowKey(r, i)}
                className={onRowClick ? styles.clickable : ""}
                onClick={onRowClick ? () => onRowClick(r) : undefined}
              >
                {cols.map((c, ci) => (
                  <td
                    key={c.key}
                    className={c.align === "right" ? styles.numCol : ""}
                    style={{
                      width: colWidth(c),
                      minWidth: colWidth(c),
                      ...stickyColStyle(ci, false, false),
                    }}
                    onClick={c.stopRowClick ? (e) => e.stopPropagation() : undefined}
                  >
                    {c.render ? c.render(r) : c.getValue ? c.getValue(r) : null}
                  </td>
                ))}
              </tr>
            ))}
            {showTotals && cols.some((c) => c.renderTotal) && (
              <tr className={styles.dtTotalRow}>
                {cols.map((c, ci) => (
                  <td
                    key={c.key}
                    className={c.align === "right" ? styles.numCol : ""}
                    style={{
                      width: colWidth(c),
                      minWidth: colWidth(c),
                      ...stickyColStyle(ci, false, true),
                    }}
                  >
                    {c.renderTotal ? c.renderTotal(sorted) : c.key === cols[0].key ? "Total" : null}
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div
        className={styles.dtPagination}
        style={{
          position: "sticky",
          bottom: 0,
          zIndex: 4,
          background: "#fff",
          boxShadow: "0 -1px 0 rgba(0,0,0,0.08)",
        }}
      >
        <div className={styles.dtRpp}>
          <span>Rows per page</span>
          <select
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setPage(1);
            }}
          >
            {ROWS_PER_PAGE_OPTIONS.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <span className={styles.dtRange}>
          {(safePage - 1) * rowsPerPage + 1}-{Math.min(safePage * rowsPerPage, sorted.length)} of {sorted.length}
        </span>
        <div className={styles.dtNav}>
          <button
            type="button"
            className={styles.dtPageBtn}
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            {Icon.chevLeft}
          </button>
          <button
            type="button"
            className={styles.dtPageBtn}
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            {Icon.chevRight}
          </button>
        </div>
      </div>
    </div>
  );
}