import React, { useState, useRef, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import "./TableNew.css";

/* -------------------------------------------------------------
   SVG Icons
------------------------------------------------------------- */
const Icon = {
    Search: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
    ),
    Plus: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
    ),
    Excel: () => (
        <svg viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="3" fill="#1d6f42" />
            <text x="5" y="16" fontSize="10" fontWeight="bold" fill="#fff" fontFamily="Arial">XLS</text>
        </svg>
    ),
    SortUp:   () => <svg viewBox="0 0 24 24" fill="currentColor" width="9" height="9"><path d="M12 5l7 7H5z" /></svg>,
    SortDown: () => <svg viewBox="0 0 24 24" fill="currentColor" width="9" height="9"><path d="M12 19l-7-7h14z" /></svg>,
    SortBoth: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="9" height="9">
            <path d="M12 5l4 5H8z" opacity="0.45" /><path d="M12 19l4-5H8z" opacity="0.45" />
        </svg>
    ),
    Expand: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
        </svg>
    ),
    Compress: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
        </svg>
    ),
    Back: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12,19 5,12 12,5" />
        </svg>
    ),
    Close: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
    ),
    ChevronDown: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6,9 12,15 18,9" />
        </svg>
    ),
    Filter: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
    ),
};

/* -------------------------------------------------------------
   Shared form field renderer
------------------------------------------------------------- */
const renderField = (field, value, onChange) => (
    <div key={field.name} className="ntf-field">
        <label className="ntf-label">{field.title}</label>
        {field.contains === "select" ? (
            <select
                className="ntf-input ntf-select"
                value={value}
                onChange={(e) => onChange(field.name, e.target.value)}
            >
                {(field.options || []).map((opt, oi) => (
                    <option key={oi} value={opt.value}>{opt.label}</option>
                ))}
            </select>
        ) : (
            <input
                className="ntf-input"
                type={field.contains === "date" ? "date" : field.type || "text"}
                placeholder={field.placeholder || `Enter ${field.title}`}
                value={value}
                onChange={(e) => onChange(field.name, e.target.value)}
            />
        )}
    </div>
);

/* -------------------------------------------------------------
   Right-side panel content: Search or Filter form
   Rendered INSIDE the side panel  not a popup.
------------------------------------------------------------- */
const SidePanelSearch = ({ template, rowwise = 3, onSubmit, onCancel, buttonName = "Search" }) => {
    const [vals, setVals] = useState(() => {
        const init = {};
        (template?.fields || []).forEach((f) => { init[f.name] = f.defaultValue ?? ""; });
        return init;
    });
    const change = (name, value) => setVals((p) => ({ ...p, [name]: value }));
    const reset  = () => {
        const init = {};
        (template?.fields || []).forEach((f) => { init[f.name] = f.defaultValue ?? ""; });
        setVals(init);
    };

    return (
        <form
            className="nsp-form"
            onSubmit={(e) => { e.preventDefault(); onSubmit?.(vals); }}
        >
            <div className="nsp-grid" style={{ gridTemplateColumns: `repeat(${rowwise}, 1fr)` }}>
                {(template?.fields || []).map((f) => renderField(f, vals[f.name], change))}
            </div>
            <div className="ntf-actions">
                <button type="submit" className="ntf-btn ntf-btn-primary">
                    <span className="ntf-btn-icon"><Icon.Search /></span>
                    {buttonName || "Search"}
                </button>
                <button type="button" className="ntf-btn ntf-btn-secondary" onClick={reset}>Reset</button>
                {onCancel && (
                    <button type="button" className="ntf-btn ntf-btn-ghost" onClick={onCancel}>Cancel</button>
                )}
            </div>
        </form>
    );
};

const SidePanelFilter = ({ filterConfig, onApply, onReset }) => {
    const [vals, setVals] = useState(() => {
        const init = {};
        (filterConfig?.fields || []).forEach((f) => { init[f.name] = f.defaultValue ?? ""; });
        return init;
    });
    const change = (name, value) => setVals((p) => ({ ...p, [name]: value }));
    const reset  = () => {
        const init = {};
        (filterConfig?.fields || []).forEach((f) => { init[f.name] = f.defaultValue ?? ""; });
        setVals(init);
        onReset?.();
    };

    return (
        <div className="nsp-form">
            <div className="nsp-grid" style={{ gridTemplateColumns: `repeat(${filterConfig?.rowwise || 2}, 1fr)` }}>
                {(filterConfig?.fields || []).map((f) => renderField(f, vals[f.name], change))}
            </div>
            <div className="ntf-actions" style={{ marginTop: 12 }}>
                <button type="button" className="ntf-btn ntf-btn-primary" onClick={() => onApply?.(vals)}>
                    <span className="ntf-btn-icon"><Icon.Filter /></span>
                    Apply Filter
                </button>
                <button type="button" className="ntf-btn ntf-btn-secondary" onClick={reset}>Reset</button>
            </div>
        </div>
    );
};

/* -------------------------------------------------------------
   Main TableNew
------------------------------------------------------------- */
const TableNew = ({
    cols = [],
    data = [],
    rows = 25,
    title,
    showBack,
    onBack,
    onRowClick,
    includeCheck,
    checkBoxEvent,
    showPlusCircle,
    handleAddClick,
    showExcelIcon,
    handleExcelIcon,
    template,
    rowwise,
    onSubmit,
    onCancel,
    buttonName,
    dropdownOptions,
    rowStyle,
    filterConfig,
    onFilterApply,
    onFilterReset,
    activeSetLabel,
    activeSetColor,
    activeSetBg,
    activeSetTextColor,
    activeSetBorder,
    onClearSet,
}) => {
    /* -- panel mode: null | "search" | "filter" -- */
    const [panelMode, setPanelMode]           = useState(null);
    const [page, setPage]                     = useState(0);
    const [rowsPerPage, setRowsPerPage]       = useState(rows);
    const [searchQuery, setSearchQuery]       = useState("");
    const [colSearchQuery, setColSearchQuery] = useState({});
    const [sortConfig, setSortConfig]         = useState(null);
    const [colSearchVisible, setColSearchVisible] = useState({});
    const [fullscreen, setFullscreen]         = useState(false);
    const [selectedRows, setSelectedRows]     = useState(new Set());
    const [showDropdown, setShowDropdown]     = useState(false);

    const dropdownRef = useRef(null);
    const ROW_OPTIONS = [10, 25, 50, 100];

    const panelOpen = panelMode !== null;

    /* close dropdown on outside click */
    useEffect(() => {
        const h = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target))
                setShowDropdown(false);
        };
        document.addEventListener("mousedown", h);
        return () => document.removeEventListener("mousedown", h);
    }, []);

    /* -- helpers -- */
    const openPanel  = (mode) => setPanelMode((cur) => (cur === mode ? null : mode));
    const closePanel = () => setPanelMode(null);

    /* -- sort -- */
    const requestSort = (key) => {
        if (!key) return;
        setSortConfig((prev) =>
            prev?.key === key
                ? { key, direction: prev.direction === "ascending" ? "descending" : "ascending" }
                : { key, direction: "ascending" }
        );
        setPage(0);
    };

    const sortedData = [...data].sort((a, b) => {
        if (!sortConfig) return 0;
        const av = a[sortConfig.key] ?? "";
        const bv = b[sortConfig.key] ?? "";
        if (av < bv) return sortConfig.direction === "ascending" ? -1 : 1;
        if (av > bv) return sortConfig.direction === "ascending" ? 1 : -1;
        return 0;
    });

    /* -- client-side filter (global search + column search) -- */
    const getCellText = (col, item) => {
        const r = col?.render?.(item);
        if (typeof r === "string" || typeof r === "number") return String(r);
        if (r?.props?.children !== undefined) {
            const c = r.props.children;
            return Array.isArray(c) ? c.join(" ") : String(c ?? "");
        }
        return "";
    };

    const filteredData = sortedData.filter((item) => {
        const globalOk =
            !searchQuery ||
            cols.some((col) => getCellText(col, item).toLowerCase().includes(searchQuery.toLowerCase()));
        const colOk = Object.entries(colSearchQuery).every(([colVal, q]) => {
            if (!q) return true;
            const col = cols.find((c) => c.val === colVal);
            return col ? getCellText(col, item).toLowerCase().includes(q.toLowerCase()) : true;
        });
        return globalOk && colOk;
    });

    /* -- pagination -- */
    const totalPages = Math.max(1, Math.ceil(filteredData.length / rowsPerPage));
    const safePage   = Math.min(page, totalPages - 1);
    const pageData   = filteredData.slice(safePage * rowsPerPage, (safePage + 1) * rowsPerPage);

    useEffect(() => { setPage(0); }, [searchQuery, colSearchQuery, rowsPerPage]);

    /* -- checkbox -- */
    const allPageSelected =
        pageData.length > 0 &&
        pageData.every((_, i) => selectedRows.has(safePage * rowsPerPage + i));

    const handleSelectAll = (checked) => {
        setSelectedRows((prev) => {
            const next = new Set(prev);
            pageData.forEach((_, i) => {
                const gi = safePage * rowsPerPage + i;
                checked ? next.add(gi) : next.delete(gi);
            });
            return next;
        });
    };

    /* -- page numbers -- */
    const getPages = () => {
        const max = 5;
        let start = Math.max(0, safePage - Math.floor(max / 2));
        let end   = Math.min(totalPages - 1, start + max - 1);
        if (end - start < max - 1) start = Math.max(0, end - max + 1);
        const arr = [];
        for (let i = start; i <= end; i++) arr.push(i);
        return arr;
    };

    /* -- handlers -- */
    const handlePlusClick = () => {
        if (template) {
            openPanel("search");
            setShowDropdown(false);
        } else {
            handleAddClick?.();
        }
    };

    const handleSearchSubmit = useCallback((values) => {
        onSubmit?.(values);
        closePanel(); // auto-close after search
    }, [onSubmit]);

    const handleFilterApplyInner = useCallback((values) => {
        onFilterApply?.(values);
        closePanel(); // auto-close after apply
    }, [onFilterApply]);

    /* -- sort indicator -- */
    const SortIndicator = ({ colVal }) => {
        if (!colVal) return null;
        if (sortConfig?.key !== colVal) return <span className="nt-sort"><Icon.SortBoth /></span>;
        return (
            <span className="nt-sort nt-sort-active">
                {sortConfig.direction === "ascending" ? <Icon.SortUp /> : <Icon.SortDown />}
            </span>
        );
    };

    const getRowInlineStyle = (item) => (rowStyle ? rowStyle(item) || {} : {});

    /* -----------------------------------------------
       RENDER
    ----------------------------------------------- */
    return (
        /* outer shell  flex row so table + panel sit side by side */
        <div className={`nt-shell${fullscreen ? " nt-shell-fs" : ""}`}>

            {/* ------------------ TABLE CARD ------------------ */}
            <div className={`nt-wrapper${panelOpen ? " nt-wrapper-shrunk" : ""}`}>

                {/* -- TOOLBAR -- */}
                <div className="nt-toolbar">

                    {/* Left */}
                    <div className="nt-tb-left">
                        {showBack && (
                            <button className="nt-tb-icon" title="Go back" onClick={onBack}>
                                <Icon.Back />
                            </button>
                        )}
                        <button
                            className="nt-tb-icon"
                            title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
                            onClick={() => setFullscreen((f) => !f)}
                        >
                            {fullscreen ? <Icon.Compress /> : <Icon.Expand />}
                        </button>
                        <div className="nt-search-wrap">
                            <span className="nt-search-ico"><Icon.Search /></span>
                            <input
                                type="text"
                                className="nt-search-input"
                                placeholder="Search all columns"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {searchQuery && (
                                <button className="nt-search-clear" onClick={() => setSearchQuery("")}>
                                    <Icon.Close />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Centre: title + active-set badge */}
                    <div className="nt-title-area">
                        {title && <div className="nt-title">{title}</div>}
                        {activeSetLabel && (
                            <div
                                className="nt-set-badge"
                                style={{ background: activeSetBg, color: activeSetTextColor, borderColor: activeSetBorder }}
                            >
                                <span className="nt-set-dot-sm" style={{ background: activeSetColor }} />
                                <span className="nt-set-badge-label">{activeSetLabel}</span>
                                <button className="nt-set-badge-clear" style={{ color: activeSetTextColor }} onClick={onClearSet} title="Clear set">
                                    <Icon.Close />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Right */}
                    <div className="nt-tb-right">

                        {/* Filter toggle */}
                        {filterConfig && (
                            <button
                                className={`nt-tb-icon nt-icon-filter${panelMode === "filter" ? " active" : ""}`}
                                title="Filter"
                                onClick={() => { openPanel("filter"); setShowDropdown(false); }}
                            >
                                <Icon.Filter />
                            </button>
                        )}

                        {/* Plus/Search + chevron dropdown */}
                        {showPlusCircle && (
                            <div className="nt-plus-group" ref={dropdownRef}>
                                <button
                                    className={`nt-tb-icon nt-icon-add${panelMode === "search" ? " active" : ""}`}
                                    title={template ? "Search / Filter" : "Add new"}
                                    onClick={handlePlusClick}
                                >
                                    <Icon.Plus />
                                </button>

                                {dropdownOptions && dropdownOptions.length > 0 && (
                                    <>
                                        <button
                                            className={`nt-tb-icon nt-icon-chevron${showDropdown ? " active" : ""}`}
                                            title="More options"
                                            onClick={() => { setShowDropdown((v) => !v); closePanel(); }}
                                        >
                                            <Icon.ChevronDown />
                                        </button>
                                        {showDropdown && (
                                            <div className="nt-dropdown">
                                                {dropdownOptions.map((opt, i) =>
                                                    opt.type === "separator" ? (
                                                        <div key={i} className="nt-dd-separator" />
                                                    ) : (
                                                        <button
                                                            key={i}
                                                            className="nt-dropdown-item"
                                                            onClick={() => { opt.onClick?.(); setShowDropdown(false); }}
                                                        >
                                                            {opt.icon && <span className="nt-dd-icon">{opt.icon}</span>}
                                                            {opt.label}
                                                        </button>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        )}

                        {showExcelIcon && (
                            <button className="nt-tb-icon nt-icon-excel" title="Export to Excel" onClick={handleExcelIcon}>
                                <Icon.Excel />
                            </button>
                        )}

                        <div className="nt-rows-wrap">
                            <span className="nt-rows-label">Rows</span>
                            <select
                                className="nt-rows-sel"
                                value={rowsPerPage}
                                onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(0); }}
                            >
                                {ROW_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
                {/* -- END TOOLBAR -- */}

                {/* -- TABLE SCROLL -- */}
                <div className="nt-scroll">
                    <table className="nt-table">
                        <thead>
                            <tr>
                                {includeCheck && (
                                    <th className="nt-th nt-th-chk">
                                        <input type="checkbox" checked={allPageSelected} onChange={(e) => handleSelectAll(e.target.checked)} />
                                    </th>
                                )}
                                <th className="nt-th nt-th-sno">S.No</th>
                                {cols.map((col, i) => (
                                    <th
                                        key={i}
                                        className={`nt-th${i === 0 ? " nt-th-col0" : ""}`}
                                        style={col.width ? { width: col.width, minWidth: col.width } : { minWidth: "100px" }}
                                    >
                                        <div className="nt-th-cell">
                                            <span
                                                className={`nt-th-label${col.val ? " nt-sortable" : ""}`}
                                                onClick={() => requestSort(col.val)}
                                            >
                                                {col.title}
                                                <SortIndicator colVal={col.val} />
                                            </span>
                                            {col.val && (
                                                <button
                                                    className={`nt-col-srch-btn${colSearchVisible[col.val] ? " on" : ""}`}
                                                    title={`Filter ${col.title}`}
                                                    onClick={() => setColSearchVisible((p) => ({ ...p, [col.val]: !p[col.val] }))}
                                                >
                                                    <Icon.Search />
                                                </button>
                                            )}
                                        </div>
                                        {colSearchVisible[col.val] && (
                                            <input
                                                className="nt-col-inp"
                                                type="text"
                                                placeholder="Filter"
                                                value={colSearchQuery[col.val] || ""}
                                                onChange={(e) => { setColSearchQuery((p) => ({ ...p, [col.val]: e.target.value })); setPage(0); }}
                                            />
                                        )}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {pageData.length === 0 ? (
                                <tr>
                                    <td className="nt-empty" colSpan={cols.length + (includeCheck ? 2 : 1)}>
                                        No records found
                                    </td>
                                </tr>
                            ) : (
                                pageData.map((item, idx) => {
                                    const gi          = safePage * rowsPerPage + idx;
                                    const sel         = selectedRows.has(gi);
                                    const customStyle = getRowInlineStyle(item);
                                    const hasCustom   = Object.keys(customStyle).length > 0;
                                    return (
                                        <tr
                                            key={idx}
                                            className={[
                                                "nt-tr",
                                                idx % 2 === 0 ? "even" : "odd",
                                                sel        ? "sel"          : "",
                                                onRowClick ? "clickable"    : "",
                                                hasCustom  ? "nt-tr-custom" : "",
                                            ].filter(Boolean).join(" ")}
                                            style={customStyle}
                                            onClick={() => onRowClick?.(item)}
                                        >
                                            {includeCheck && (
                                                <td className="nt-td nt-td-chk" onClick={(e) => e.stopPropagation()}>
                                                    <input
                                                        type="checkbox"
                                                        checked={sel}
                                                        onChange={(e) => {
                                                            setSelectedRows((prev) => {
                                                                const next = new Set(prev);
                                                                e.target.checked ? next.add(gi) : next.delete(gi);
                                                                return next;
                                                            });
                                                            checkBoxEvent?.(item, e.target.checked);
                                                        }}
                                                    />
                                                </td>
                                            )}
                                            <td className="nt-td nt-td-sno">{gi + 1}</td>
                                            {cols.map((col, ci) => (
                                                <td
                                                    key={ci}
                                                    className={`nt-td${ci === 0 ? " nt-td-col0" : ""}${col.hover ? " hoverable" : ""}`}
                                                    style={{
                                                        textAlign: col.align || "left",
                                                        ...(col.width ? { width: col.width, minWidth: col.width } : { minWidth: "100px" }),
                                                    }}
                                                >
                                                    {col.render(item)}
                                                </td>
                                            ))}
                                        </tr>
                                    );
                                })
                            )}

                            {cols.some((c) => c.renderTotal) && filteredData.length > 0 && (
                                <tr className="nt-total-row">
                                    {includeCheck && <td className="nt-td" />}
                                    <td className="nt-td nt-total-label">Total</td>
                                    {cols.map((col, i) => (
                                        <td key={i} className={`nt-td${col.renderTotal ? " nt-total-val" : ""}`}>
                                            {col.renderTotal?.(filteredData) ?? ""}
                                        </td>
                                    ))}
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* -- FOOTER -- */}
                <div className="nt-footer">
                    <span className="nt-info">
                        {filteredData.length === 0
                            ? "No records"
                            : `Showing ${safePage * rowsPerPage + 1}${Math.min((safePage + 1) * rowsPerPage, filteredData.length)} of ${filteredData.length} records`}
                        {selectedRows.size > 0 && ` · ${selectedRows.size} selected`}
                    </span>
                    <div className="nt-pager">
                        <button className="nt-pg-btn" onClick={() => setPage(0)} disabled={safePage === 0}>«</button>
                        <button className="nt-pg-btn" onClick={() => setPage((p) => p - 1)} disabled={safePage === 0}></button>
                        {getPages().map((p) => (
                            <button key={p} className={`nt-pg-btn${p === safePage ? " cur" : ""}`} onClick={() => setPage(p)}>
                                {p + 1}
                            </button>
                        ))}
                        <button className="nt-pg-btn" onClick={() => setPage((p) => p + 1)} disabled={safePage >= totalPages - 1}></button>
                        <button className="nt-pg-btn" onClick={() => setPage(totalPages - 1)} disabled={safePage >= totalPages - 1}>»</button>
                    </div>
                </div>

            </div>
            {/* -- END TABLE CARD -- */}

            {/* ------------------ RIGHT SIDE PANEL ------------------
                Slides in from the right; table card shrinks to make room.
                The panel is a sibling of the table card inside nt-shell.
            --------------------------------------------------------- */}
            <div className={`nt-side-panel${panelOpen ? " nt-side-panel-open" : ""}`}>
                {panelOpen && (
                    <>
                        {/* Panel header */}
                        <div className="nt-sp-header">
                            <span className="nt-sp-title">
                                {panelMode === "search"
                                    ? (buttonName === "Search" ? "Search / Filter" : "Add New Record")
                                    : "Filter"}
                            </span>
                            <button className="nt-sp-close" onClick={closePanel} title="Close panel">
                                <Icon.Close />
                            </button>
                        </div>

                        {/* Panel body */}
                        <div className="nt-sp-body">
                            {panelMode === "search" && template && (
                                <SidePanelSearch
                                    template={template}
                                    rowwise={1}          /* single column  panel is narrow */
                                    onSubmit={handleSearchSubmit}
                                    onCancel={() => { closePanel(); onCancel?.(); }}
                                    buttonName={buttonName || "Search"}
                                />
                            )}
                            {panelMode === "filter" && filterConfig && (
                                <SidePanelFilter
                                    filterConfig={{ ...filterConfig, rowwise: 1 }}
                                    onApply={handleFilterApplyInner}
                                    onReset={onFilterReset}
                                />
                            )}
                        </div>
                    </>
                )}
            </div>

        </div>
        /* -- END SHELL -- */
    );
};

TableNew.propTypes = {
    cols:               PropTypes.array.isRequired,
    data:               PropTypes.array.isRequired,
    rows:               PropTypes.number,
    title:              PropTypes.string,
    showBack:           PropTypes.bool,
    onBack:             PropTypes.func,
    onRowClick:         PropTypes.func,
    includeCheck:       PropTypes.bool,
    checkBoxEvent:      PropTypes.func,
    showPlusCircle:     PropTypes.bool,
    handleAddClick:     PropTypes.func,
    showExcelIcon:      PropTypes.bool,
    handleExcelIcon:    PropTypes.func,
    template:           PropTypes.object,
    rowwise:            PropTypes.number,
    onSubmit:           PropTypes.func,
    onCancel:           PropTypes.func,
    buttonName:         PropTypes.string,
    dropdownOptions:    PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string.isRequired, onClick: PropTypes.func, icon: PropTypes.node, type: PropTypes.string })),
    rowStyle:           PropTypes.func,
    filterConfig:       PropTypes.shape({ fields: PropTypes.array, rowwise: PropTypes.number }),
    onFilterApply:      PropTypes.func,
    onFilterReset:      PropTypes.func,
    activeSetLabel:     PropTypes.string,
    activeSetColor:     PropTypes.string,
    activeSetBg:        PropTypes.string,
    activeSetTextColor: PropTypes.string,
    activeSetBorder:    PropTypes.string,
    onClearSet:         PropTypes.func,
};

TableNew.defaultProps = {
    rows: 25, showBack: false, includeCheck: false, showPlusCircle: false, showExcelIcon: false,
};

export default TableNew;
