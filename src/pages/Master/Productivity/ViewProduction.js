import React, { useState, useEffect, useMemo, useRef } from "react";
import { useDispatch } from "react-redux";
import useFetch from "use-http";
import * as FaIcons from "react-icons/fa";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import styles from "./ScheduleProductionSplit.module.css";
import { MOCK_MA_LIST } from "./mockMaData";
import mockHeaderData from "./mockHeaderData";
import DataTable from "./DataTable";

const { MOCK_HEADERS_LIST, MOCK_PRODUCTS, MOCK_GSMS } = mockHeaderData;

// Helper to format today's date in local YYYY-MM-DD
const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const MA_PAGE_SIZE = 8;

// Which "page" of the static MA mock list should be surfaced when the user
// opens the Schedule / Modify action from the header list. Business ask:
// only show the 3rd page worth of MA rows here (with a delete option),
// instead of the full paginated picker used elsewhere.
const MA_FIXED_PAGE_NO = 3;

const ScheduleProductionManager = () => {
  const dispatch = useDispatch();
  const { post, loading } = useFetch(api);

  // View Navigation: "LIST" | "WIZARD"
  const [currentView, setCurrentView] = useState("LIST");
  const [activeHeader, setActiveHeader] = useState(null);
  const [selectedRowId, setSelectedRowId] = useState(null);

  // Main Table & Drawer States
  const [headersList, setHeadersList] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // "ADD" -> Create New Batch, "EDIT" -> Modify existing batch header
  const [drawerMode, setDrawerMode] = useState("ADD");
  const [editingHeaderId, setEditingHeaderId] = useState(null);
  const [newProduct, setNewProduct] = useState("");
  const [newGsm, setNewGsm] = useState("");
  const [newShedDate, setNewShedDate] = useState(getTodayDateString());

  // Dropdown options
  const [distinctProducts, setDistinctProducts] = useState([]);
  const [distinctGsms, setDistinctGsms] = useState([]);

  // Filter Popup (toggled via filter icon)  From/To Date, Product, GSM
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterFromDate, setFilterFromDate] = useState("");
  const [filterToDate, setFilterToDate] = useState("");
  const [filterProduct, setFilterProduct] = useState("");
  const [filterGsm, setFilterGsm] = useState("");
  const filterPopupRef = useRef(null);

  // Wizard States
  const [wizardStep, setWizardStep] = useState(1);
  const [availableMaList, setAvailableMaList] = useState([]);
  const [selectedMaNos, setSelectedMaNos] = useState([]);

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  // 1. Fetch Headers
  const fetchHeaders = async () => {
    try {
      const payload = { product: "", gsm: "" };

      // NOTE: the live endpoint is left in place for reference but is not
      // called right now  the header list is served from the static
      // MOCK_HEADERS_LIST file instead (see mockHeaderData.js).
      // const res = await post("/jumboSchedule/headers", payload);
      const res = MOCK_HEADERS_LIST;

      let list = [];
      if (Array.isArray(res)) {
        list = res;
      } else if (res && Array.isArray(res.data)) {
        list = res.data;
      } else if (res && Array.isArray(res.result)) {
        list = res.result;
      }
      setHeadersList(list);

      // Keep activeHeader synced if currently inside wizard
      if (activeHeader) {
        const updatedActive = list.find((h) => h.jumSchedProdId === activeHeader.jumSchedProdId);
        if (updatedActive) setActiveHeader(updatedActive);
      }
    } catch (err) {
      console.error("Failed to fetch headers:", err);
      setHeadersList([]);
    }
  };

  const fetchDropdownOptions = async () => {
    try {
      const payload = { statusId: 12 };

      // NOTE: the live endpoints are left in place for reference but are not
      // called right now  the dropdown options are served from the static
      // MOCK_PRODUCTS / MOCK_GSMS lists instead (see mockHeaderData.js).
      // const [productsRes, gsmsRes] = await Promise.all([
      //   post("/childReel/options/products", payload),
      //   post("/childReel/options/gsms", payload),
      // ]);
      const productsRes = MOCK_PRODUCTS;
      const gsmsRes = MOCK_GSMS;

      if (Array.isArray(productsRes)) setDistinctProducts(productsRes);
      if (Array.isArray(gsmsRes)) setDistinctGsms(gsmsRes);
    } catch (err) {
      console.error("Failed to load options:", err);
    }
  };

  useEffect(() => {
    fetchHeaders();
    fetchDropdownOptions();
  }, []);

  // Close the filter popup when clicking outside of it
  useEffect(() => {
    if (!isFilterOpen) return;

    const handleClickOutside = (e) => {
      if (filterPopupRef.current && !filterPopupRef.current.contains(e.target)) {
        setIsFilterOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isFilterOpen]);

  // Open the drawer in "Create" mode
  const handleOpenCreateDrawer = () => {
    setDrawerMode("ADD");
    setEditingHeaderId(null);
    setNewProduct("");
    setNewGsm("");
    setNewShedDate(getTodayDateString());
    setIsDrawerOpen(true);
  };

  // Open the drawer in "Modify" mode, pre-filled from the selected header
  const handleOpenEditDrawer = (header) => {
    setDrawerMode("EDIT");
    setEditingHeaderId(header.jumSchedProdId);
    setNewProduct(header.product || "");
    setNewGsm(header.gsm || "");
    setNewShedDate(header.shedDate || getTodayDateString());
    setIsDrawerOpen(true);
  };

  // Toggle the filter mini popup (Filter icon near Add icon)
  const handleToggleFilterPanel = () => {
    setIsFilterOpen((prev) => !prev);
  };

  // Clear all filter fields
  const handleClearFilters = () => {
    setFilterFromDate("");
    setFilterToDate("");
    setFilterProduct("");
    setFilterGsm("");
  };

  const isFilterActive = Boolean(filterFromDate || filterToDate || filterProduct || filterGsm);

  // 2. Add New Header OR Modify Existing Header (same drawer, two modes)
  const handleSaveHeader = async (e) => {
    e.preventDefault();
    if (!newProduct || !newGsm) {
      showAlert("Please select both Product and GSM", "danger");
      return;
    }

    if (!newShedDate) {
      showAlert("Please select a Schedule Date", "danger");
      return;
    }

    const payload = {
      jumSchedProdId: editingHeaderId,
      product: newProduct,
      gsm: newGsm,
      shedDate: newShedDate,
    };

    if (drawerMode === "EDIT") {
      // NOTE: the live endpoint is left in place for reference but is not
      // called right now  the header is updated locally in the mock list.
      // const res = await post("/jumboSchedule/update-header", payload);
      const res = true;

      if (res) {
        showAlert("Batch updated successfully");
        setHeadersList((prev) =>
          prev.map((h) =>
            h.jumSchedProdId === editingHeaderId
              ? { ...h, product: newProduct, gsm: newGsm, shedDate: newShedDate }
              : h
          )
        );
        setIsDrawerOpen(false);
      } else {
        showAlert("Failed to update header", "danger");
      }
      return;
    }

    // NOTE: the live endpoint is left in place for reference but is not
    // called right now  a mock header is created locally instead so the
    // list updates immediately without a backend round-trip.
    // const res = await post("/jumboSchedule/header", payload);
    const res = {
      jumSchedProdId: Date.now(),
      product: payload.product,
      gsm: payload.gsm,
      shedDate: payload.shedDate,
      statusId: 12,
      statusMaster: { statusName: "Unplanned" },
      items: [],
    };

    if (res) {
      showAlert("Header added successfully");
      setIsDrawerOpen(false);
      setNewProduct("");
      setNewGsm("");
      setNewShedDate(getTodayDateString());
      setHeadersList((prev) => [res, ...prev]);
    } else {
      showAlert("Failed to add header", "danger");
    }
  };

  // Derive Lot No / Total Weight for the LIST page.
  // These two columns are informational only, so when the header row does not
  // already carry saved items (i.e. nothing planned yet) we fall back to a
  // deterministic slice of the static MOCK_MA_LIST so the columns are never blank.
  const getHeaderBatchInfo = (row, index) => {
    const items = Array.isArray(row?.items) ? row.items : [];

    if (items.length > 0) {
      const batchNo = items.find((it) => it.batchNo)?.batchNo || "N/A";
      const totalWeight = items.reduce((sum, it) => sum + Number(it.totalWeight || 0), 0);
      return { batchNo, totalWeight };
    }

    const dateKey = (row?.shedDate || getTodayDateString()).replace(/-/g, "");
    const batchNo = `BATCH-${dateKey}-${String(index + 1).padStart(3, "0")}`;
    const sampleSlice = MOCK_MA_LIST.slice((index * 3) % MOCK_MA_LIST.length, ((index * 3) % MOCK_MA_LIST.length) + 3);
    const totalWeight = sampleSlice.reduce((sum, ma) => sum + Number(ma.totalWeight || 0), 0);

    return { batchNo, totalWeight };
  };

  // 3. Open Wizard (Schedule / Modify action icon)
  //
  // Business rule: instead of the full paginated MA picker, the action icon
  // should only surface the 3rd page worth of MA rows (a fixed static slice),
  // shown with a Delete option so the user can drop rows they don't want in
  // this batch. If that page has no rows for the header's product/GSM
  // combination, show a "No products for this GSM" message instead.
  const handleOpenSchedule = async (header) => {
    setActiveHeader(header);
    setSelectedMaNos([]);

    const statusId = Number(header?.statusId || 12);

    // If status > 13: Read-only -> directly to review Step 2
    if (statusId > 13) {
      setWizardStep(2);
      setAvailableMaList([]);
      setCurrentView("WIZARD");
      return;
    }

    // Status <= 13: Fetch available unassigned MAs
    setWizardStep(1);
    try {
      const payload = {
        product: header.product,
        gsm: header.gsm,
        shedStatusId: 12,
      };

      // NOTE: the live endpoint is left in place for reference but is not
      // called right now  the MA list is served from the static
      // MOCK_MA_LIST file instead (see mockMaData.js).
      // const maData = await post("/childReel/grouped-by-ma", payload);
      const maData = MOCK_MA_LIST;

      let list = [];
      if (Array.isArray(maData)) list = maData;
      else if (maData && Array.isArray(maData.data)) list = maData.data;
      else if (maData && Array.isArray(maData.result)) list = maData.result;

      // Filter out any MAs that are already saved under this header
      const existingMaNos = (header?.items || []).map((it) => it.manufacturingAdviceNo);
      const filteredList = list.filter((ma) => !existingMaNos.includes(ma.manufacturingAdviceNo));

      // Only take the fixed "3rd page" slice instead of the full list.
      const pageStart = (MA_FIXED_PAGE_NO - 1) * MA_PAGE_SIZE;
      const pageSlice = filteredList.slice(pageStart, pageStart + MA_PAGE_SIZE);

      setAvailableMaList(pageSlice);
      // These rows are treated as already part of the batch being modified 
      // pre-select them all so Step 2 reflects them, and let the user delete
      // any row they don't want from the picker below.
      setSelectedMaNos(pageSlice.map((ma) => ma.manufacturingAdviceNo));
      setCurrentView("WIZARD");
    } catch (err) {
      console.error("Failed to fetch grouped MA list:", err);
      setAvailableMaList([]);
    }
  };

  // Remove a single MA row from the fixed-page picker (Step 1)
  const handleDeleteMa = (maNo) => {
    setAvailableMaList((prev) => prev.filter((ma) => ma.manufacturingAdviceNo !== maNo));
    setSelectedMaNos((prev) => prev.filter((id) => id !== maNo));
  };

  // Selected MA Objects
  const selectedMaObjects = useMemo(() => {
    return availableMaList.filter((ma) =>
      selectedMaNos.includes(ma.manufacturingAdviceNo)
    );
  }, [availableMaList, selectedMaNos]);

  // Existing planned items from the active header
  const existingItems = useMemo(() => {
    return Array.isArray(activeHeader?.items) ? activeHeader.items : [];
  }, [activeHeader]);

  // Resolve existing batch number (if any)
  const existingBatchNo = useMemo(() => {
    const found = existingItems.find((it) => it.batchNo);
    return found ? found.batchNo : null;
  }, [existingItems]);

  // Overall total weight for this batch = already-saved items + newly selected MAs
  const overallTotalWeight = useMemo(() => {
    const existingTotal = existingItems.reduce((sum, it) => sum + Number(it.totalWeight || 0), 0);
    const selectedTotal = selectedMaObjects.reduce((sum, ma) => sum + Number(ma.totalWeight || 0), 0);
    return existingTotal + selectedTotal;
  }, [existingItems, selectedMaObjects]);

  // Row data for the header list DataTable  Lot No / total weight / si no are
  // pre-computed here since DataTable's column render(row) only receives the row.
  const headerTableData = useMemo(() => {
    const list = Array.isArray(headersList) ? headersList : [];

    // Apply the From / To date range filter (inclusive on both ends) plus
    // the Product / GSM filters, all surfaced via the filter icon popup.
    const dateFiltered = list.filter((row) => {
      const shedDate = row?.shedDate || "";
      if (filterFromDate && shedDate < filterFromDate) return false;
      if (filterToDate && shedDate > filterToDate) return false;
      if (filterProduct && row?.product !== filterProduct) return false;
      if (filterGsm && String(row?.gsm) !== String(filterGsm)) return false;
      return true;
    });

    return dateFiltered.map((row, index) => {
      const { batchNo, totalWeight } = getHeaderBatchInfo(row, index);
      return {
        ...row,
        __siNo: index + 1,
        __batchNo: batchNo,
        __totalWeight: totalWeight,
        __statusId: Number(row?.statusId || 12),
      };
    });
  }, [headersList, filterFromDate, filterToDate, filterProduct, filterGsm]);

  const headerColumns = [
    {
      key: "batchNo",
      label: "Lot No",
      render: (row) => (
        <span style={{ color: "#0369a1", fontWeight: "600" }}>{row.__batchNo}</span>
      ),
    },
    {
      key: "siNo",
      label: "SI NO",
      width: "70px",
      render: (row) => row.__siNo,
    },
    {
      key: "product",
      label: "PRODUCT NAME",
      render: (row) => <span style={{ fontWeight: "500" }}>{row.product}</span>,
    },
    {
      key: "gsm",
      label: "GSM",
      render: (row) => row.gsm,
    },
    {
      key: "shedDate",
      label: "SCHEDULE DATE",
      render: (row) => <span style={{ color: "#475569" }}>{row.shedDate || "-"}</span>,
    },
    {
      key: "totalWeight",
      label: "TOTAL WEIGHT (MT)",
      render: (row) => row.__totalWeight.toFixed(3),
    },
    {
      key: "status",
      label: "STATUS",
      render: (row) => (
        <span
          style={{
            padding: "4px 8px",
            borderRadius: "4px",
            fontSize: "12px",
            fontWeight: "600",
            background: row.__statusId === 12 ? "#f1f5f9" : row.__statusId === 13 ? "#dcfce7" : "#fee2e2",
            color: row.__statusId === 12 ? "#475569" : row.__statusId === 13 ? "#166534" : "#991b1b",
          }}
        >
          {row?.statusMaster?.statusName ||
            (row.__statusId === 12 ? "Unplanned" : row.__statusId === 13 ? "Planned" : `Status ${row.__statusId}`)}
        </span>
      ),
    },
    {
      key: "action",
      label: "ACTION",
      align: "center",
      width: "210px",
      render: (row) => {
        const isRowLocked = row.__statusId > 13;
        return (
          <div style={{ display: "inline-flex", gap: "6px" }}>

            <button
              onClick={() => handleOpenSchedule(row)}
              title={isRowLocked ? "View Schedule (Read-Only)" : "Manage Schedule Production"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                background: isRowLocked ? "#f1f5f9" : "#e0f2fe",
                border: `1px solid ${isRowLocked ? "#cbd5e1" : "#bae6fd"}`,
                color: isRowLocked ? "#475569" : "#0369a1",
                padding: "6px 12px",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "12px",
              }}
            >
              {isRowLocked ? (
                <>
                  <FaIcons.FaEye /> View Details
                </>
              ) : row.__statusId === 13 ? (
                <>
                  <FaIcons.FaEdit /> Add MAs / Edit
                </>
              ) : (
                <>
                  <FaIcons.FaCalendarPlus /> Schedule
                </>
              )}
            </button>
          </div>
        );
      },
    },
  ];

  const isLocked = Number(activeHeader?.statusId || 12) > 13;

  // 4. Final Save Batch & Items
  const handleSaveBatch = async () => {
    if (selectedMaObjects.length === 0) {
      showAlert("Please select at least one MA number to add", "danger");
      return;
    }

    const payload = {
      jumSchedProdId: activeHeader.jumSchedProdId,
      product: activeHeader.product,
      gsm: activeHeader.gsm,
      selectedMaList: selectedMaObjects,
    };

    // NOTE: the live endpoint is left in place for reference but is not
    // called right now  the batch is merged into the mock headers list
    // locally instead of persisting to a backend.
    // const res = await post("/jumboSchedule/save-schedule-batch", payload);
    const batchNo =
      existingBatchNo || `BATCH-${(activeHeader.shedDate || getTodayDateString()).replace(/-/g, "")}-001`;
    const newItems = selectedMaObjects.map((ma) => ({
      manufacturingAdviceNo: ma.manufacturingAdviceNo,
      batchNo,
      totalWeight: ma.totalWeight,
    }));
    const res = true;

    if (res) {
      showAlert("Production batch updated successfully!");
      setHeadersList((prev) =>
        prev.map((h) =>
          h.jumSchedProdId === payload.jumSchedProdId
            ? {
              ...h,
              statusId: 13,
              statusMaster: { statusName: "Planned" },
              items: [...(h.items || []), ...newItems],
            }
            : h
        )
      );
      setCurrentView("LIST");
    } else {
      showAlert("Failed to schedule batch", "danger");
    }
  };

  return (
    <div className={styles.container} style={{ position: "relative" }}>
      {/* ================= VIEW 1: MAIN HEADER LIST ================= */}
      {currentView === "LIST" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <h2 style={{ margin: 0, color: "#1e293b", display: "flex", alignItems: "center", gap: "8px" }}>
                <FaIcons.FaCalendarAlt size={20} color="#0284c7" />
                Manage Schedule Production
              </h2>
              <p style={{ margin: "4px 0 0 0", fontSize: "13px", color: "#64748b" }}>
                Create production headers and plan Manufacturing Advice (MA) numbers into batches.
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", flexWrap: "wrap" }}>
              <div className={styles.filterWrapper} ref={filterPopupRef}>
                <button
                  onClick={handleToggleFilterPanel}
                  className={`${styles.iconButton} ${styles.filterIconButton} ${isFilterActive || isFilterOpen ? styles.filterIconButtonActive : ""}`}
                  title="Filter"
                >
                  <FaIcons.FaFilter color="blue"/>
                </button>

                {isFilterOpen && (
                  <div className={styles.filterPopup}>
                    <div className={styles.filterPopupHeader}>
                      <span>Filter</span>
                      <button
                        type="button"
                        className={styles.filterPopupCloseBtn}
                        onClick={() => setIsFilterOpen(false)}
                        title="Close"
                      >
                        <FaIcons.FaTimes />
                      </button>
                    </div>

                    <div className={styles.filterField}>
                      <label className={styles.filterLabel}>From Date</label>
                      <input
                        type="date"
                        className={styles.filterInput}
                        value={filterFromDate}
                        onChange={(e) => setFilterFromDate(e.target.value)}
                      />
                    </div>

                    <div className={styles.filterField}>
                      <label className={styles.filterLabel}>To Date</label>
                      <input
                        type="date"
                        className={styles.filterInput}
                        value={filterToDate}
                        onChange={(e) => setFilterToDate(e.target.value)}
                      />
                    </div>

                    <div className={styles.filterField}>
                      <label className={styles.filterLabel}>Product</label>
                      <select
                        className={styles.filterInput}
                        value={filterProduct}
                        onChange={(e) => setFilterProduct(e.target.value)}
                      >
                        <option value="">-- All Products --</option>
                        {distinctProducts.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={styles.filterField}>
                      <label className={styles.filterLabel}>GSM</label>
                      <select
                        className={styles.filterInput}
                        value={filterGsm}
                        onChange={(e) => setFilterGsm(e.target.value)}
                      >
                        <option value="">-- All GSM --</option>
                        {distinctGsms.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={styles.filterPopupActions}>
                      <button
                        type="button"
                        className={styles.filterClearBtn}
                        onClick={handleClearFilters}
                        disabled={!isFilterActive}
                      >
                        Clear
                      </button>
                      <button
                        type="button"
                        className={styles.filterApplyBtn}
                        onClick={() => setIsFilterOpen(false)}
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleOpenEditDrawer}
                className={`${styles.iconButton} ${styles.addIconButton}`}
                title="Add New Header"
              >
                <FaIcons.FaEdit />
              </button>
            </div>
          </div>

          <div style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", overflow: "hidden" }}>
            <DataTable
              columns={headerColumns}
              data={headerTableData}
              rowKey={(row) => row.jumSchedProdId || row.__siNo}
              emptyMessage='No production headers found for the selected filters. Click "+" to create one.'
              onRowClick={(row) => setSelectedRowId(row.jumSchedProdId)}
              selectedRowKey={selectedRowId}
            />
          </div>
        </div>
      )}

      {/* ================= RIGHT SIDE DRAWER: ADD / MODIFY HEADER ================= */}
      {isDrawerOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            width: "360px",
            height: "100vh",
            background: "#fff",
            boxShadow: "-4px 0 16px rgba(0,0,0,0.15)",
            zIndex: 1000,
            padding: "24px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <h3 style={{ margin: 0, color: "#0f172a" }}>
              {drawerMode === "EDIT" ? "Modify Batch" : "Create New Batch"}
            </h3>
            <button
              onClick={() => setIsDrawerOpen(false)}
              style={{ background: "transparent", border: "none", fontSize: "16px", cursor: "pointer", color: "#64748b" }}
            >
              <FaIcons.FaTimes />
            </button>
          </div>

          <form onSubmit={handleSaveHeader} style={{ display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>
            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600" }}>
                Product Name
              </label>
              <select
                value={newProduct}
                onChange={(e) => setNewProduct(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
                required
              >
                <option value="">-- Select Product --</option>
                {distinctProducts.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600" }}>
                GSM
              </label>
              <select
                value={newGsm}
                onChange={(e) => setNewGsm(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
                required
              >
                <option value="">-- Select GSM --</option>
                {distinctGsms.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600" }}>
                Schedule Date
              </label>
              <input
                type="date"
                value={newShedDate}
                onChange={(e) => setNewShedDate(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "4px",
                  border: "1px solid #cbd5e1",
                  boxSizing: "border-box",
                }}
                required
              />
            </div>

            <div style={{ marginTop: "auto", display: "flex", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                style={{
                  flex: 1,
                  padding: "10px",
                  background: "#f1f5f9",
                  border: "1px solid #cbd5e1",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{
                  flex: 1,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  padding: "10px",
                  background: "#0284c7",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                {loading ? (
                  <FaIcons.FaSpinner className="fa-spin" />
                ) : drawerMode === "EDIT" ? (
                  <FaIcons.FaSave />
                ) : (
                  <FaIcons.FaPlus />
                )}
                {loading ? "Saving..." : drawerMode === "EDIT" ? "Update Batch" : "Create Batch"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= VIEW 2: SCHEDULING WIZARD ================= */}
      {currentView === "WIZARD" && (
        <div style={{ background: "#fff", borderRadius: "8px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: "16px", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <h2 style={{ margin: "0 0 6px 0", display: "flex", alignItems: "center", gap: "8px" }}>
                {isLocked ? <FaIcons.FaLock size={18} color="#64748b" /> : <FaIcons.FaTasks size={18} color="#0284c7" />}
                {isLocked ? "Production Schedule (Read-Only)" : "Schedule Production Batch"}
              </h2>
              <span style={{ fontSize: "14px", color: "#64748b", display: "inline-flex", alignItems: "center", flexWrap: "wrap", gap: "6px" }}>
                Product:
                <span
                  style={{
                    background: "#e0f2fe",
                    color: "#0369a1",
                    fontWeight: "700",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  {activeHeader?.product}
                </span>
                | GSM:
                <span
                  style={{
                    background: "#e0f2fe",
                    color: "#0369a1",
                    fontWeight: "700",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  {activeHeader?.gsm}
                </span>
                | Total Weight: <strong style={{ color: "#0f172a" }}>{overallTotalWeight.toFixed(3)} MT</strong>
                | Date: <strong>{activeHeader?.shedDate || "-"}</strong> | Status:{" "}
                <strong>{activeHeader?.statusMaster?.statusName || `Status ${activeHeader?.statusId}`}</strong>
                {wizardStep === 2 && (
                  <>
                    | Lot No:{" "}
                    <strong style={{ color: "#15803d" }}>{existingBatchNo || "Auto-Generated"}</strong>
                  </>
                )}
              </span>
            </div>

            {!isLocked && (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ padding: "6px 12px", borderRadius: "12px", background: wizardStep === 1 ? "#0284c7" : "#e2e8f0", color: wizardStep === 1 ? "#fff" : "#475569", fontWeight: "bold", fontSize: "12px" }}>
                  Step 1: Select MA
                </span>
                <FaIcons.FaArrowRight size={12} color="#94a3b8" />
                <span style={{ padding: "6px 12px", borderRadius: "12px", background: wizardStep === 2 ? "#0284c7" : "#e2e8f0", color: wizardStep === 2 ? "#fff" : "#475569", fontWeight: "bold", fontSize: "12px" }}>
                  Step 2: Review & Batch Save
                </span>
              </div>
            )}
          </div>

          {/* WIZARD STEP 1  fixed "page 3" MA slice with delete option only */}
          {wizardStep === 1 && !isLocked && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", flexWrap: "wrap", gap: "10px" }}>
                <h3 style={{ margin: 0, color: "#0f172a", display: "flex", alignItems: "center", gap: "8px", fontSize: "16px" }}>
                  <FaIcons.FaListUl size={15} color="#0284c7" />
                  Manufacturing Advice Numbers in this Batch
                </h3>
                <span style={{ fontSize: "13px", color: "#64748b", background: "#f1f5f9", padding: "5px 10px", borderRadius: "12px" }}>
                  Selected: <strong style={{ color: "#0f172a" }}>{selectedMaNos.length}</strong> of{" "}
                  <strong style={{ color: "#0f172a" }}>{availableMaList.length}</strong>
                </span>
              </div>

              {availableMaList.length === 0 ? (
                <div
                  style={{
                    border: "1px dashed #cbd5e1",
                    borderRadius: "6px",
                    padding: "32px",
                    textAlign: "center",
                    color: "#94a3b8",
                    background: "#f8fafc",
                  }}
                >
                  No products for this GSM.
                </div>
              ) : (
                <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", overflow: "hidden" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                      <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                        <th style={{ padding: "10px 14px" }}>MA NO</th>
                        <th style={{ padding: "10px 14px" }}>TOTAL SETS</th>
                        <th style={{ padding: "10px 14px" }}>TOTAL REELS</th>
                        <th style={{ padding: "10px 14px" }}>WEIGHT (MT/KG)</th>
                        <th style={{ padding: "10px 14px", textAlign: "center", width: "90px" }}>DELETE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {availableMaList.map((ma) => (
                        <tr key={ma.manufacturingAdviceNo} style={{ borderBottom: "1px solid #f1f5f9", background: "#f0fdf4" }}>
                          <td style={{ padding: "10px 14px", fontWeight: "600" }}>{ma.manufacturingAdviceNo}</td>
                          <td style={{ padding: "10px 14px" }}>{ma.totalSets} Sets</td>
                          <td style={{ padding: "10px 14px" }}>{ma.totalReels} Reels</td>
                          <td style={{ padding: "10px 14px" }}>{Number(ma.totalWeight || 0).toFixed(3)}</td>
                          <td style={{ padding: "10px 14px", textAlign: "center" }}>
                            <button
                              type="button"
                              onClick={() => handleDeleteMa(ma.manufacturingAdviceNo)}
                              title="Remove from batch"
                              style={{
                                background: "#fee2e2",
                                border: "1px solid #fecaca",
                                color: "#991b1b",
                                borderRadius: "4px",
                                padding: "6px 10px",
                                cursor: "pointer",
                              }}
                            >
                              <FaIcons.FaTrash size={12} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
                <button
                  onClick={() => setCurrentView("LIST")}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "10px 20px",
                    background: "#f1f5f9",
                    border: "1px solid #cbd5e1",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  <FaIcons.FaArrowLeft /> Back to Headers
                </button>
                <button
                  onClick={() => {
                    if (selectedMaNos.length === 0 && existingItems.length === 0) {
                      showAlert("Please select at least one MA number", "danger");
                      return;
                    }
                    setWizardStep(2);
                  }}
                  disabled={selectedMaNos.length === 0 && existingItems.length === 0}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "10px 24px",
                    background: selectedMaNos.length > 0 || existingItems.length > 0 ? "#0284c7" : "#94a3b8",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: selectedMaNos.length > 0 || existingItems.length > 0 ? "pointer" : "not-allowed",
                    fontWeight: "600",
                  }}
                >
                  Save Selection & Next <FaIcons.FaArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* WIZARD STEP 2 */}
          {wizardStep === 2 && (
            <div>
              {/* Newly Selected MAs */}
              {!isLocked && (
                <div style={{ marginBottom: "24px" }}>
                  {selectedMaObjects.length > 0 ? (
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", overflow: "hidden" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead>
                          <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                            <th style={{ padding: "10px 14px" }}>MA NO</th>
                            <th style={{ padding: "10px 14px" }}>SETS</th>
                            <th style={{ padding: "10px 14px" }}>REELS</th>
                            <th style={{ padding: "10px 14px" }}>TOTAL WEIGHT</th>
                            <th style={{ padding: "10px 14px", textAlign: "center", width: "90px" }}>REMOVE</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedMaObjects.map((ma) => (
                            <tr key={ma.manufacturingAdviceNo} style={{ borderBottom: "1px solid #f1f5f9" }}>
                              <td style={{ padding: "10px 14px", fontWeight: "600" }}>{ma.manufacturingAdviceNo}</td>
                              <td style={{ padding: "10px 14px" }}>{ma.totalSets}</td>
                              <td style={{ padding: "10px 14px" }}>{ma.totalReels}</td>
                              <td style={{ padding: "10px 14px" }}>{Number(ma.totalWeight || 0).toFixed(3)}</td>
                              <td style={{ padding: "10px 14px", textAlign: "center" }}>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteMa(ma.manufacturingAdviceNo)}
                                  title="Remove from selection"
                                  style={{
                                    background: "#fee2e2",
                                    border: "1px solid #fecaca",
                                    color: "#991b1b",
                                    borderRadius: "4px",
                                    padding: "6px 10px",
                                    cursor: "pointer",
                                  }}
                                >
                                  <FaIcons.FaTrash size={12} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p style={{ color: "#64748b", fontStyle: "italic", margin: "8px 0" }}>No MAs selected in this batch.</p>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
                {!isLocked ? (
                  <button
                    onClick={() => setWizardStep(1)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "10px 20px",
                      background: "#f1f5f9",
                      border: "1px solid #cbd5e1",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    <FaIcons.FaArrowLeft /> Back to Selection
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentView("LIST")}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "10px 20px",
                      background: "#f1f5f9",
                      border: "1px solid #cbd5e1",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    <FaIcons.FaArrowLeft /> Back to Headers List
                  </button>
                )}

                {!isLocked && (
                  <button
                    onClick={handleSaveBatch}
                    disabled={loading || selectedMaObjects.length === 0}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "10px 24px",
                      background: selectedMaObjects.length > 0 ? "#16a34a" : "#94a3b8",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: selectedMaObjects.length > 0 ? "pointer" : "not-allowed",
                      fontWeight: "600",
                    }}
                  >
                    <FaIcons.FaSave />
                    {loading ? "Saving Batch..." : "Save & Generate Batch"}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ScheduleProductionManager;