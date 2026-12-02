import React, { useState, useRef, useMemo } from "react";
import PropTypes from "prop-types";
import * as FaIcons from "react-icons/fa";
import classes from "./NTable.module.css";

// Utility: read a (possibly dotted) path off an object
const getNestedValue = (obj, path) =>
  path.split(".").reduce((val, key) => (val && val[key] !== undefined ? val[key] : null), obj);

// Utility: flatten every primitive value on an object/array for a "search everything" match
const extractValues = (obj) => {
  let values = [];
  for (const key in obj) {
    const value = obj[key];
    if (value && typeof value === "object") {
      values = values.concat(extractValues(value));
    } else {
      values.push(value);
    }
  }
  return values;
};

const NTable = ({
  title,
  cols,
  data,
  rows,
  includeCheck,
  checkBoxEvent,
  hideSNo,
  searchFields,
  filters,
  setFilters,
  onApplyFilter,
  showFilter,
  onReset,
  showExcelIcon,
  onExcelClick,
  showPrintIcon,
  onPrintClick,
  showAddIcon,
  onAddClick,
  className,
}) => {
  const [fullscreen, setFullscreen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(rows || 5);
  const rowsOptions = useMemo(
    () => (rows && rows < 10 ? [5, 10, 25, 50] : [10, 25, 50, 100]),
    [rows]
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [colSearchQuery, setColSearchQuery] = useState({});
  const [searchBoxVisibility, setSearchBoxVisibility] = useState({});
  const [sortConfig, setSortConfig] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const [selectAll, setSelectAll] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleSearchBox = (colVal) =>
    setSearchBoxVisibility((prev) => ({ ...prev, [colVal]: !prev[colVal] }));

  const requestSort = (key) => {
    if (!key) return;
    let direction = "ascending";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const handleColSearch = (query, colVal) =>
    setColSearchQuery((prev) => ({ ...prev, [colVal]: query }));

  const sortedData = useMemo(() => {
    const copy = [...(data || [])];
    if (!sortConfig) return copy;
    copy.sort((a, b) => {
      const av = getNestedValue(a, sortConfig.key);
      const bv = getNestedValue(b, sortConfig.key);
      if (av < bv) return sortConfig.direction === "ascending" ? -1 : 1;
      if (av > bv) return sortConfig.direction === "ascending" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [data, sortConfig]);

  const filteredData = useMemo(() => {
    let current = sortedData;
    const query = searchQuery.trim().toLowerCase();
    const hasColQuery = Object.values(colSearchQuery).some((q) => q);

    if (!query && !hasColQuery) return current;

    return current.filter((item) => {
      let globalFound = true;
      if (query) {
        globalFound = extractValues(item).some(
          (v) => v !== null && v !== undefined && v.toString().toLowerCase().includes(query)
        );
      }

      let columnFound = true;
      if (hasColQuery) {
        columnFound = Object.entries(colSearchQuery).every(([colVal, colQuery]) => {
          if (!colQuery) return true;
          const raw = getNestedValue(item, colVal);
          return raw !== null && raw !== undefined
            ? raw.toString().toLowerCase().includes(colQuery.toLowerCase())
            : false;
        });
      }

      return globalFound && columnFound;
    });
  }, [sortedData, searchQuery, colSearchQuery]);

  const totalElements = filteredData.length;
  const pageCount = Math.max(1, Math.ceil(totalElements / rowsPerPage));
  const pagedData = filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const showTotalsRow = cols.some((col) => col.renderTotal);

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(+e.target.value);
    setPage(0);
  };

  const goToPage = (next) => setPage(Math.min(Math.max(next, 0), pageCount - 1));

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    setSelectedItems(checked ? data : []);
    (data || []).forEach((item) => checkBoxEvent?.(item, checked));
  };

  const handleCheckboxChange = (item, isChecked) => {
    setSelectedItems((prev) => {
      const idx = prev.indexOf(item);
      const next = [...prev];
      if (isChecked && idx === -1) next.push(item);
      if (!isChecked && idx !== -1) next.splice(idx, 1);
      return next;
    });
    checkBoxEvent?.(item, isChecked);
  };

  const handleApply = () => {
    onApplyFilter?.();
    setFilterOpen(false);
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
      return;
    }
    const reset = {};
    searchFields?.forEach((f) => (reset[f.name] = ""));
    setFilters?.(reset);
  };

  return (
    <div className={`${classes.wrapper} ${fullscreen ? classes.fullscreen : ""} ${className || ""}`}>
      <div className={classes.card}>
        {/* Toolbar */}
        <div className={classes.toolbar}>
          <div className={classes.toolbarLeft}>
            <button
              type="button"
              className={classes.iconButton}
              onClick={() => setFullscreen((v) => !v)}
              title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              {fullscreen ? <FaIcons.FaCompress color="blue" /> : <FaIcons.FaExpand color="blue" />}
            </button>

            <div className={classes.searchBox}>
              <FaIcons.FaSearch color="blue" className={classes.searchIcon} />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(0);
                }}
              />
            </div>
          </div>

          <h4 className={classes.title}>{title || ""}</h4>

          <div className={classes.toolbarRight}>
            {showAddIcon && (
              <FaIcons.FaPlusCircle
                className={classes.iconAdd}
                title="Add"
                onClick={onAddClick || (() => { })}
              />
            )}
            {showExcelIcon && (
              <FaIcons.FaFileExcel
                className={classes.iconExcel}
                title="Export to Excel"
                onClick={onExcelClick || (() => { })}
              />
            )}
            {showPrintIcon && (
              <FaIcons.FaPrint
                className={classes.iconPrint}
                title="Print"
                onClick={onPrintClick || (() => { })}
              />
            )}
            {showFilter && (
              <div className={classes.filterAnchor}>
                <FaIcons.FaFilter
                  className={classes.iconFilter}
                  title="Filter"
                  onClick={() => setFilterOpen((v) => !v)}
                />
                {filterOpen && (
                  <div className={classes.filterPanel}>
                    {searchFields
                      ?.filter((f) => f.type !== "hidden")
                      .map((field) => (
                        <label key={field.name} className={classes.filterField}>
                          <span>{field.label}</span>
                          {field.type === "select" ? (
                            <select
                              name={field.name}
                              value={filters?.[field.name] || ""}
                              onChange={(e) =>
                                setFilters?.((prev) => ({ ...prev, [field.name]: e.target.value }))
                              }
                            >
                              <option value="">--</option>
                              {field.options?.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.type || "text"}
                              name={field.name}
                              value={filters?.[field.name] || ""}
                              onChange={(e) =>
                                setFilters?.((prev) => ({ ...prev, [field.name]: e.target.value }))
                              }
                            />
                          )}
                        </label>
                      ))}
                    <div className={classes.filterActions}>
                      <button type="button" className={classes.applyBtn} onClick={handleApply}>
                        Apply
                      </button>
                      <button type="button" className={classes.resetBtn} onClick={handleReset}>
                        <FaIcons.FaUndo /> Reset
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className={classes.tableScroll}>
          <table className={classes.table}>
            <colgroup>
              {includeCheck && <col style={{ width: "40px" }} />}
              {!hideSNo && <col style={{ width: "48px" }} />}
              {cols.map((col, i) => (
                <col key={i} style={{ width: col.width || "auto" }} />
              ))}
            </colgroup>
            <thead>
              <tr>
                {includeCheck && (
                  <th className={classes.checkCol}>
                    <input type="checkbox" checked={selectAll} onChange={handleSelectAll} />
                  </th>
                )}
                {!hideSNo && <th className={classes.snoCol}>S.No</th>}
                {cols.map((col, i) => (
                  <th key={i} style={{ textAlign: col.align || "center" }}>
                    <span className={classes.headLabel} onClick={() => requestSort(col.val)}>
                      {col.title}
                    </span>
                    {sortConfig?.key === col.val && col.val && (
                      <span className={classes.sortIcon}>
                        {sortConfig.direction === "ascending" ? (
                          <FaIcons.FaSortUp />
                        ) : (
                          <FaIcons.FaSortDown />
                        )}
                      </span>
                    )}
                    {col.val && (
                      <FaIcons.FaSearch
                        className={classes.colSearchIcon}
                        onClick={() => toggleSearchBox(col.val)}
                      />
                    )}
                    {searchBoxVisibility[col.val] && (
                      <input
                        className={classes.colSearchInput}
                        type="text"
                        placeholder={`Search ${col.title}...`}
                        onChange={(e) => handleColSearch(e.target.value, col.val)}
                      />
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pagedData.map((item, index) => (
                <tr key={index} className={classes.row}>
                  {includeCheck && (
                    <td className={classes.checkCol}>
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item)}
                        onChange={(e) => handleCheckboxChange(item, e.target.checked)}
                      />
                    </td>
                  )}
                  {!hideSNo && (
                    <td className={classes.snoCol}>{page * rowsPerPage + index + 1}</td>
                  )}
                  {cols.map((col, key) => (
                    <td key={key} style={{ textAlign: col.align || "center" }}>
                      {col.render(item)}
                    </td>
                  ))}
                </tr>
              ))}

              {pagedData.length === 0 && (
                <tr>
                  <td
                    colSpan={cols.length + (includeCheck ? 1 : 0) + (!hideSNo ? 1 : 0)}
                    className={classes.emptyState}
                  >
                    No matching records
                  </td>
                </tr>
              )}

              {showTotalsRow && (
                <tr className={classes.totalsRow}>
                  {includeCheck && <td />}
                  {!hideSNo && <td className={classes.snoCol}>Total</td>}
                  {cols.map((col, key) => (
                    <td key={key} style={{ textAlign: col.align || "center" }}>
                      {col.renderTotal ? col.renderTotal(filteredData) : ""}
                    </td>
                  ))}
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {rows && (
          <div className={classes.pagination}>
            <span className={classes.rowsPerPageLabel}>Rows per page</span>
            <select value={rowsPerPage} onChange={handleChangeRowsPerPage}>
              {rowsOptions.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>

            <span className={classes.pageRange}>
              {totalElements === 0 ? 0 : page * rowsPerPage + 1}
              {"\u2013"}
              {Math.min((page + 1) * rowsPerPage, totalElements)} of {totalElements}
            </span>

            <button
              type="button"
              className={classes.pageBtn}
              disabled={page === 0}
              onClick={() => goToPage(page - 1)}
            >
              <FaIcons.FaChevronLeft color="blue" />
            </button>
            <button
              type="button"
              className={classes.pageBtn}
              disabled={page >= pageCount - 1}
              onClick={() => goToPage(page + 1)}
            >
              <FaIcons.FaChevronRight color="blue" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

NTable.propTypes = {
  cols: PropTypes.array.isRequired,
  data: PropTypes.array.isRequired,
  title: PropTypes.string,
  rows: PropTypes.number,
  includeCheck: PropTypes.bool,
  hideSNo: PropTypes.bool,
};

export default NTable;
