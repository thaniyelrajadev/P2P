import React, { useState, useEffect, useRef } from "react";
import classes from "./SerialTransferModal.module.css";
import {
  FaAngleRight,
  FaAngleDoubleRight,
  FaAngleLeft,
  FaAngleDoubleLeft,
  FaSearch,
  FaTimes,
  FaChevronUp,
  FaChevronDown,
  FaFilter,
} from "react-icons/fa";

function BatchTransferModal({
  isOpen,
  onClose,
  batchOptions = [],
  initialSelected = [],
  productOptions = [],
  gsmOptions = [],
  onSearch,
  onApply,
}) {
  const [available, setAvailable] = useState([]);
  const [selected, setSelected] = useState([]);
  const [leftSearch, setLeftSearch] = useState("");
  const [rightSearch, setRightSearch] = useState("");

  const [leftChecked, setLeftChecked] = useState([]);
  const [rightChecked, setRightChecked] = useState([]);

  // Filters inside left panel
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedGsm, setSelectedGsm] = useState("");

  const [showFilters, setShowFilters] = useState(false);
  const filterRef = useRef(null);

  // 1. Initial load when modal opens
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      initializedRef.current = false;
      return;
    }

    if (initializedRef.current) return;

    // Normalize all incoming batch options uniformly
    const formattedOptions = batchOptions
      .filter((opt) => opt != null && opt !== "")
      .map((opt) => {
        if (typeof opt === "object") {
          const val = String(opt.value ?? opt.batchNo ?? opt.id ?? "");
          const lbl = String(opt.label ?? opt.batchNo ?? opt.value ?? "");
          return {
            ...opt,
            value: val,
            label: lbl,
          };
        }
        return {
          value: String(opt),
          label: String(opt),
        };
      })
      .filter((item) => item.value !== "");

    // Create a set of normalized string values for initial selected items
    const selectedMap = new Set(
      initialSelected.map((item) =>
        String(
          typeof item === "object"
            ? item.value ?? item.batchNo ?? item.id ?? item
            : item
        ).trim()
      )
    );

    // Separate into selected and available arrays cleanly without duplicates
    const preSelected = [];
    const preAvailable = [];

    formattedOptions.forEach((item) => {
      if (selectedMap.has(item.value)) {
        // Prevent duplicate entries in selected list
        if (!preSelected.some((s) => s.value === item.value)) {
          preSelected.push(item);
        }
      } else {
        preAvailable.push(item);
      }
    });

    // Handle any initialSelected items that might not be present in the current batchOptions list
    selectedMap.forEach((val) => {
      if (!preSelected.some((s) => s.value === val)) {
        preSelected.push({ value: val, label: val });
      }
    });

    setSelected(preSelected);
    setAvailable(preAvailable);

    setLeftChecked([]);
    setRightChecked([]);
    setLeftSearch("");
    setRightSearch("");
    setSelectedProduct("");
    setSelectedGsm("");

    initializedRef.current = true;
  }, [isOpen, batchOptions, initialSelected]);

  if (!isOpen) return null;

  const moveRight = () => {
    setSelected((prev) => [...prev, ...leftChecked]);
    setAvailable((prev) =>
      prev.filter((item) => !leftChecked.some((c) => c.value === item.value))
    );
    setLeftChecked([]);
  };

  const moveAllRight = () => {
    const filteredAvailable = available.filter((item) =>
      item.label.toLowerCase().includes(leftSearch.toLowerCase())
    );
    setSelected((prev) => [...prev, ...filteredAvailable]);
    setAvailable((prev) =>
      prev.filter((item) => !filteredAvailable.some((c) => c.value === item.value))
    );
    setLeftChecked([]);
  };

  const moveLeft = () => {
    setAvailable((prev) => [...prev, ...rightChecked]);
    setSelected((prev) =>
      prev.filter((item) => !rightChecked.some((c) => c.value === item.value))
    );
    setRightChecked([]);
  };

  const moveAllLeft = () => {
    const filteredSelected = selected.filter((item) =>
      item.label.toLowerCase().includes(rightSearch.toLowerCase())
    );
    setAvailable((prev) => [...prev, ...filteredSelected]);
    setSelected((prev) =>
      prev.filter((item) => !filteredSelected.some((c) => c.value === item.value))
    );
    setRightChecked([]);
  };

  const handleClearFilters = async () => {
    setSelectedProduct("");
    setSelectedGsm("");
    await runSearch("", "");
  };

  const runSearch = async (product, gsm) => {
    if (!onSearch) return;

    const options = await onSearch({ product, gsm });
    if (!Array.isArray(options)) return;

    const selectedValues = new Set(selected.map((s) => s.value));

    const fresh = options
      .filter((opt) => opt != null && opt !== "")
      .map((opt) =>
        typeof opt === "object"
          ? {
              ...opt,
              value: String(opt.value ?? opt.batchNo ?? opt.id ?? ""),
              label: String(opt.label ?? opt.batchNo ?? opt.value ?? ""),
            }
          : { value: String(opt), label: String(opt) },
      )
      .filter((opt) => opt.value !== "" && !selectedValues.has(opt.value));

    setAvailable(fresh);
    setLeftChecked([]);
  };

  const handleSearchTrigger = () => {
    if (onSearch) {
      onSearch({ product: selectedProduct, gsm: selectedGsm });
    }
  };

  const handleApply = () => {
    const selectedValues = selected.map((item) => item.value);
    onApply(selectedValues);
    onClose();
  };

  return (
    <div className={classes.overlay}>
      <div className={classes.modal}>
        <div className={classes.header}>
          <h3>Select Batch Numbers</h3>
          <FaTimes className={classes.closeIcon} onClick={onClose} />
        </div>

        <div className={classes.body}>
          {/* LEFT PANEL: Filters + Available Batches */}
          <div className={classes.panel}>

          <div
              className={classes.panelHeader}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>Available Batches ({available.length})</span>

              <div ref={filterRef} style={{ position: "relative" }}>
                <button
                  type="button"
                  title="Filters"
                  onClick={() => setShowFilters((prev) => !prev)}
                  style={{
                    position: "relative",
                    width: 28,
                    height: 28,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: showFilters ? "#e0e7ff" : "#fff",
                    border: "1px solid #cbd5e1",
                    borderRadius: 6,
                    cursor: "pointer",
                    color: "#2563eb",
                  }}
                >
                  <FaFilter size={12} color="blue" />
                  {(selectedProduct || selectedGsm) && (
                    <span
                      style={{
                        position: "absolute",
                        top: -3,
                        right: -3,
                        width: 9,
                        height: 9,
                        borderRadius: "50%",
                        background: "#2563eb",
                        border: "2px solid #fff",
                      }}
                    />
                  )}
                </button>

                {showFilters && (
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 6px)",
                      right: 0,
                      width: 250,
                      zIndex: 20,
                      background: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: 8,
                      boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                      padding: 12,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div className={classes.filterField}>
                      <label className={classes.filterLabel}>Product</label>
                      <select
                        className={classes.filterSelect}
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                      >
                        <option value="">All Products</option>
                        {productOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={classes.filterField}>
                      <label className={classes.filterLabel}>GSM</label>
                      <select
                        className={classes.filterSelect}
                        value={selectedGsm}
                        onChange={(e) => setSelectedGsm(e.target.value)}
                      >
                        <option value="">All GSM</option>
                        {gsmOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        type="button"
                        onClick={handleClearFilters}
                        style={{
                          flex: 1,
                          padding: "7px 10px",
                          background: "#f1f5f9",
                          color: "#334155",
                          border: "1px solid #cbd5e1",
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Clear
                      </button>
                      <button
                        type="button"
                        onClick={handleSearchTrigger}
                        style={{
                          flex: 1,
                          padding: "7px 10px",
                          background: "#2563eb",
                          color: "#fff",
                          border: "none",
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                        }}
                      >
                        <FaSearch size={11} /> Search
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* <div className={classes.panelHeader}>
              <span>Available Batches ({available.length})</span>
            </div> */}

            {/* Product & GSM Filter Toggle */}
            

            {/* Product & GSM Filters */}
            {/* {showFilters && (
              <div className={classes.filterSection}>
                <div className={classes.filterField}>
                  <label className={classes.filterLabel}>Product</label>

                  <select
                    className={classes.filterSelect}
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                  >
                    <option value="">All Products</option>
                    {productOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={classes.filterField}>
                  <label className={classes.filterLabel}>GSM</label>

                  <select
                    className={classes.filterSelect}
                    value={selectedGsm}
                    onChange={(e) => setSelectedGsm(e.target.value)}
                  >
                    <option value="">All GSM</option>
                    {gsmOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  className={classes.filterSearchButton}
                  onClick={handleSearchTrigger}
                >
                  <FaSearch size={12} />
                  Search Batches
                </button>
              </div>
            )} */}

            <div className={classes.searchBox}>
              <FaSearch className={classes.searchIcon} />
              <input
                type="text"
                placeholder="Search batch..."
                value={leftSearch}
                onChange={(e) => setLeftSearch(e.target.value)}
              />
            </div>
            <div className={classes.list}>
              {available
                .filter((item) =>
                  item.label.toLowerCase().includes(leftSearch.toLowerCase())
                )
                .map((item) => {
                  const isChecked = leftChecked.some((c) => c.value === item.value);
                  return (
                    <label
                      key={item.value}
                      className={`${classes.item} ${
                        isChecked ? classes.checked : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setLeftChecked([...leftChecked, item]);
                          } else {
                            setLeftChecked(
                              leftChecked.filter((c) => c.value !== item.value)
                            );
                          }
                        }}
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              {available.length === 0 && (
                <p style={{ textAlign: "center", color: "#64748b", fontSize: "12px", marginTop: "20px" }}>
                  No available batches
                </p>
              )}
            </div>
          </div>

          {/* MIDDLE CONTROLS */}
          <div className={classes.controls}>
            <button type="button" onClick={moveAllRight} title="Move All Right">
              <FaAngleDoubleRight color="blue" />
            </button>
            <button
              type="button"
              onClick={moveRight}
              disabled={leftChecked.length === 0}
              title="Move Selected Right"
            >
              <FaAngleRight color="blue" />
            </button>
            <button
              type="button"
              onClick={moveLeft}
              disabled={rightChecked.length === 0}
              title="Move Selected Left"
            >
              <FaAngleLeft color="blue" />
            </button>
            <button type="button" onClick={moveAllLeft} title="Move All Left">
              <FaAngleDoubleLeft color="blue" />
            </button>
          </div>

          {/* RIGHT PANEL: Selected Batches */}
          <div className={classes.panel}>
            <div className={classes.panelHeader}>
              <span>Selected Batches ({selected.length})</span>
            </div>
            <div className={classes.searchBox}>
              <FaSearch color="blue" className={classes.searchIcon} />
              <input
                type="text"
                placeholder="Search selected..."
                value={rightSearch}
                onChange={(e) => setRightSearch(e.target.value)}
              />
            </div>
            <div className={classes.list}>
              {selected
                .filter((item) =>
                  item.label.toLowerCase().includes(rightSearch.toLowerCase())
                )
                .map((item) => {
                  const isChecked = rightChecked.some((c) => c.value === item.value);
                  return (
                    <label
                      key={item.value}
                      className={`${classes.item} ${
                        isChecked ? classes.checked : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setRightChecked([...rightChecked, item]);
                          } else {
                            setRightChecked(
                              rightChecked.filter((c) => c.value !== item.value)
                            );
                          }
                        }}
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              {selected.length === 0 && (
                <p style={{ textAlign: "center", color: "#64748b", fontSize: "12px", marginTop: "20px" }}>
                  No batches selected
                </p>
              )}
            </div>
          </div>
        </div>

        <div className={classes.footer}>
          <button type="button" className={classes.cancelBtn} onClick={onClose}>
            Cancel
          </button>
          <button type="button" className={classes.applyBtn} onClick={handleApply}>
            Apply Selection ({selected.length})
          </button>
        </div>
      </div>
    </div>
  );
}

export default BatchTransferModal;