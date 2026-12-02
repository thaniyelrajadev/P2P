import React, { useState, useMemo } from "react";
import classes from "./ChildReelQualityCheck.module.css"; 

/**
 * StockLotRewindPanel - Handles processing of rejected child reels
 * @param {Object} props
 * @param {Array} props.masterDummyData - The master dataset array containing child reels
 * @param {Object} props.childStatuses - State object containing { [id]: "Rejected" | "Prime OK" }
 */
const StockLotRewindPanel = ({ masterDummyData = [], childStatuses = {} }) => {
  // Filter settings
  const [filters, setFilters] = useState({
    customer: "",
    product: "",
    sizeA: "",
    gsm: ""
  });

  // Track active side panel drawer layout mode states ("book_stock" | "sheet_conv" | null)
  const [drawerMode, setDrawerMode] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  // Form parameters assigned within the active drawer layout
  const [formState, setFormState] = useState({
    stockLotOrderNo: "",
    adjustedSizeB: ""
  });

  // Updated baseline tracking records to match the YYYYMMNNNCXX format pattern
  const [prototypeRejectedData, setPrototypeRejectedData] = useState([
    { id: 9991, childReel: "202607001C91", sizeA: 96.5, sizeB: 26.5, orderNumber: "0446", product: "NANO AST", gsm: 300 },
    { id: 9992, childReel: "202607003C92", sizeA: 80.0, sizeB: 26.5, orderNumber: "0458", product: "KRAFT GOLD", gsm: 250 }
  ]);

  // Combine live rejected items from upper parent dashboard states with initial setup lists
  const rejectedItems = useMemo(() => {
    const liveRejected = masterDummyData
      .filter((item) => childStatuses[item.id] === "Rejected")
      .map((item) => ({ ...item }));

    return [...prototypeRejectedData, ...liveRejected];
  }, [childStatuses, masterDummyData, prototypeRejectedData]);

  // Handle cross-filtering calculation loops
  const filteredRejectedItems = useMemo(() => {
    return rejectedItems.filter((item) => {
      const matchCustomer = item.orderNumber?.toString().toLowerCase().includes(filters.customer.toLowerCase());
      const matchProduct = item.product?.toLowerCase().includes(filters.product.toLowerCase());
      const matchSizeA = filters.sizeA === "" || item.sizeA?.toString().includes(filters.sizeA);
      const matchGsm = filters.gsm === "" || item.gsm?.toString().includes(filters.gsm);

      return matchCustomer && matchProduct && matchSizeA && matchGsm;
    });
  }, [rejectedItems, filters]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  // Open Drawer UI for Stock Lot Booking
  const openBookStockLotDrawer = (item) => {
    setSelectedItem(item);
    setDrawerMode("book_stock");
    setFormState({
      stockLotOrderNo: `STK-${item.orderNumber}`,
      adjustedSizeB: item.sizeB
    });
  };

  // Open Drawer UI for Sheet Conversion
  const openSheetConversionDrawer = (item) => {
    setSelectedItem(item);
    setDrawerMode("sheet_conv");
    setFormState({
      stockLotOrderNo: item.orderNumber,
      adjustedSizeB: item.sizeB
    });
  };

  // Close Drawer utility
  const closeDrawerPanel = () => {
    setDrawerMode(null);
    setSelectedItem(null);
  };

  // Submit and process adjustments
  const handleSaveDrawerActions = (e) => {
    e.preventDefault();
    if (!selectedItem) return;

    // Update data locally in the inventory array loop context
    setPrototypeRejectedData(prev => 
      prev.map(item => {
        if (item.id === selectedItem.id) {
          return {
            ...item,
            orderNumber: drawerMode === "book_stock" ? formState.stockLotOrderNo : item.orderNumber,
            sizeB: drawerMode === "sheet_conv" ? parseFloat(formState.adjustedSizeB) || item.sizeB : item.sizeB
          };
        }
        return item;
      })
    );

    alert(`Successfully applied modifications for ${selectedItem.childReel}!`);
    closeDrawerPanel();
  };

  if (rejectedItems.length === 0) {
    return (
      <div style={{ padding: "24px", textAlign: "center", color: "#6c757d", background: "#fff", borderRadius: "8px", margin: "24px", border: "1px dashed #dee2e6" }}>
        <h4>No Rejected Reels in Queue</h4>
        <p style={{ margin: 0, fontSize: "0.85rem" }}>Child reels marked as "Rejected" will appear here for processing.</p>
      </div>
    );
  }

  return (
    <div className={classes.previewContainer} style={{ marginTop: "20px", position: "relative" }}>
      <hr className={classes.sectionDivider} />
      
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
        <h3 style={{ margin: 0, color: "#212529", fontSize: "22px", fontWeight: "700" }}>
          Rejected Child Reel Registry
        </h3>
        <span className={classes["status-tag"]} style={{ backgroundColor: "#fff5f5", color: "#f03e3e", border: "1px solid #ffc9c9" }}>
          {filteredRejectedItems.length} Available Items
        </span>
      </div>

      {/* MULTI-FIELD REAL-TIME FILTER BLOCK */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", background: "#fff", padding: "14px", borderRadius: "8px 8px 0 0", border: "1px solid #dee2e6", borderBottom: "none" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: "1", minWidth: "150px" }}>
          <label style={{ fontSize: "0.78rem", fontWeight: "600", color: "#495057" }}>Filter Order #</label>
          <input 
            type="text" 
            placeholder="Search Order No..." 
            value={filters.customer}
            onChange={(e) => handleFilterChange("customer", e.target.value)}
            style={{ padding: "6px 10px", fontSize: "0.85rem", border: "1px solid #ced4da", borderRadius: "4px" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: "1", minWidth: "150px" }}>
          <label style={{ fontSize: "0.78rem", fontWeight: "600", color: "#495057" }}>Filter Product Name</label>
          <input 
            type="text" 
            placeholder="Search Product..." 
            value={filters.product}
            onChange={(e) => handleFilterChange("product", e.target.value)}
            style={{ padding: "6px 10px", fontSize: "0.85rem", border: "1px solid #ced4da", borderRadius: "4px" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: "1", minWidth: "100px" }}>
          <label style={{ fontSize: "0.78rem", fontWeight: "600", color: "#495057" }}>Filter Size A</label>
          <input 
            type="number" 
            placeholder="Search Size..." 
            value={filters.sizeA}
            onChange={(e) => handleFilterChange("sizeA", e.target.value)}
            style={{ padding: "6px 10px", fontSize: "0.85rem", border: "1px solid #ced4da", borderRadius: "4px" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: "1", minWidth: "100px" }}>
          <label style={{ fontSize: "0.78rem", fontWeight: "600", color: "#495057" }}>Filter GSM</label>
          <input 
            type="number" 
            placeholder="Search GSM..." 
            value={filters.gsm}
            onChange={(e) => handleFilterChange("gsm", e.target.value)}
            style={{ padding: "6px 10px", fontSize: "0.85rem", border: "1px solid #ced4da", borderRadius: "4px" }}
          />
        </div>
      </div>

      {/* CORE PRODUCTION DATAGRID */}
      <div className={classes["table-responsive"]} style={{ background: "#fff", padding: "8px", borderRadius: "0 0 8px 8px", border: "1px solid #dee2e6" }}>
        <table className={classes["production-table"]}>
          <thead>
            <tr>
              <th>Child Reel Ref</th>
              <th>Customer / Order #</th>
              <th>Product Name</th>
              <th>GSM</th>
              <th>Size A</th>
              <th>Size B</th>
              <th style={{ textAlign: "center" }}>Actions Operations</th>
            </tr>
          </thead>
          <tbody>
            {filteredRejectedItems.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", color: "#868e96", padding: "30px", fontStyle: "italic" }}>
                  No records match your selected criteria filters.
                </td>
              </tr>
            ) : (
              filteredRejectedItems.map((item) => (
                <tr key={item.id} style={{ borderLeft: "4px solid #dc3545" }}>
                  <td>
                    <span className={classes["ma-tag"]} style={{ backgroundColor: "#ffe3e3", color: "#c92a2a" }}>
                      {item.childReel}
                    </span>
                  </td>
                  <td>
                    <strong style={{ fontSize: "0.88rem", color: "#212529" }}>Order #{item.orderNumber}</strong>
                  </td>
                  <td>
                    <span style={{ fontSize: "0.85rem", fontWeight: "500" }}>{item.product}</span>
                  </td>
                  <td>
                    <span style={{ fontSize: "0.85rem" }}>{item.gsm} GSM</span>
                  </td>
                  <td>
                    <span style={{ fontSize: "0.85rem", color: "#6c757d" }}>{item.sizeA} mm</span>
                  </td>
                  <td>
                    <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#212529" }}>{item.sizeB} mm</span>
                  </td>
                  <td style={{ textAlign: "center", verticalAlign: "middle" }}>
                    <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                      <button
                        type="button"
                        onClick={() => openBookStockLotDrawer(item)}
                        style={{ backgroundColor: "#2b8a3e", color: "white", border: "none", padding: "6px 12px", fontSize: "0.78rem", fontWeight: "600", borderRadius: "4px", cursor: "pointer" }}
                      >
                        Book Stock Lot
                      </button>
                      <button
                        type="button"
                        onClick={() => openSheetConversionDrawer(item)}
                        style={{ backgroundColor: "#ff922b", color: "white", border: "none", padding: "6px 12px", fontSize: "0.78rem", fontWeight: "600", borderRadius: "4px", cursor: "pointer" }}
                      >
                        Sheet Conversion
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* DYNAMIC SPECIFICATION INTERACTION OVERLAY DRAWER */}
      {drawerMode && selectedItem && (
        <div className={classes["side-panel-overlay"]} onClick={closeDrawerPanel}>
          <div className={classes["side-panel"]} onClick={(e) => e.stopPropagation()}>
            <div className={classes["panel-content-header"]}>
              <h3>
                {drawerMode === "book_stock" ? "Assign Stock Lot Order" : "Sheet Conversion Setup"}
              </h3>
              <p>Reel ID Reference: <strong>{selectedItem.childReel}</strong></p>
            </div>
            
            <form onSubmit={handleSaveDrawerActions} className={classes["panel-body-form"]}>
              <div style={{ background: "#f8f9fa", padding: "10px", borderRadius: "6px", fontSize: "0.82rem", display: "flex", flexDirection: "column", gap: "4px", border: "1px solid #e9ecef" }}>
                <div>Product Name: <strong>{selectedItem.product}</strong></div>
                <div>GSM: <strong>{selectedItem.gsm} GSM</strong></div>
                <div>Size A: <strong>{selectedItem.sizeA}</strong></div>
              </div>

              {/* RENDER MODAL CONDITIONAL BASED ON SELECTION OPERATION */}
              {drawerMode === "book_stock" ? (
                <div className={classes["form-item"]}>
                  <label>Assign Stock Lot Order Number</label>
                  <input 
                    type="text"
                    required
                    value={formState.stockLotOrderNo}
                    onChange={(e) => setFormState(prev => ({ ...prev, stockLotOrderNo: e.target.value }))}
                    style={{ padding: "8px 12px", border: "1px solid #ced4da", borderRadius: "6px", outline: "none" }}
                  />
                </div>
              ) : (
                <div className={classes["form-item"]}>
                  <label>Edit Target Dimension (Size B)</label>
                  <input 
                    type="number"
                    step="0.1"
                    required
                    value={formState.adjustedSizeB}
                    onChange={(e) => setFormState(prev => ({ ...prev, adjustedSizeB: e.target.value }))}
                    style={{ padding: "8px 12px", border: "1px solid #ced4da", borderRadius: "6px", outline: "none" }}
                  />
                </div>
              )}

              <div className={classes["panel-footer-actions"]} style={{ marginTop: "auto" }}>
                <button type="button" className={classes["panel-btn-cancel"]} onClick={closeDrawerPanel}>
                  Cancel
                </button>
                <button type="submit" className={classes["panel-btn-save"]} style={{ backgroundColor: drawerMode === "book_stock" ? "#2b8a3e" : "#ff922b" }}>
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockLotRewindPanel;