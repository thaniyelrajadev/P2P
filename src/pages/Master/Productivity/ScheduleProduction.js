import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import useFetch from "use-http";
import * as FaIcons from "react-icons/fa";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import styles from "./ScheduleProductionSplit.module.css";
import DataTable from "./DataTable";
import { generateToken } from "../../../Components/GenerateToken";

// Helper to format today's date in local YYYY-MM-DD
const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const MA_PAGE_SIZE = 8;

const ScheduleProductionManager = () => {
  const dispatch = useDispatch();
  const { post, loading } = useFetch(api);

  // View Navigation: "LIST" | "WIZARD"
  const [currentView, setCurrentView] = useState("LIST");
  const [activeHeader, setActiveHeader] = useState(null);

  // Main Table & Drawer States
  const [headersList, setHeadersList] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Edit Header Drawer States
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [editingHeader, setEditingHeader] = useState(null);
  const [editProductionDate, setEditProductionDate] = useState("");
  const [editProduct, setEditProduct] = useState("");
  const [editGsm, setEditGsm] = useState("");
  const [editShedDate, setEditShedDate] = useState("");

  // Edit Dropdown options
  const [editDistinctProducts, setEditDistinctProducts] = useState([]);
  const [editDistinctGsms, setEditDistinctGsms] = useState([]);

  const [newProduct, setNewProduct] = useState("");
  const [newGsm, setNewGsm] = useState("");
  const [newShedDate, setNewShedDate] = useState(getTodayDateString());
  const [newProductionDate, setNewProductionDate] = useState(getTodayDateString());
  const [actionMenu, setActionMenu] = useState(null);

  const [newShift, setNewShift] = useState("A");
  const [newSpeed, setNewSpeed] = useState("");
  const [newTheoreticalDraw, setNewTheoreticalDraw] = useState("");

  // Dropdown options
  const [distinctProducts, setDistinctProducts] = useState([]);
  const [distinctGsms, setDistinctGsms] = useState([]);

  // All Products & GSM mode
  const [allDistinctProducts, setAllDistinctProducts] = useState([]);
  const [allDistinctGsms, setAllDistinctGsms] = useState([]);
  const [productGsmMode, setProductGsmMode] = useState("FILTERED");

  // Options displayed in the same Product and GSM dropdowns
  const productOptions = productGsmMode === "ALL" ? allDistinctProducts : distinctProducts;
  const gsmOptions = productGsmMode === "ALL" ? allDistinctGsms : distinctGsms;

  // Wizard States
  const [wizardStep, setWizardStep] = useState(1);
  const [availableMaList, setAvailableMaList] = useState([]);
  const [selectedMaNos, setSelectedMaNos] = useState([]);
  const [maPage, setMaPage] = useState(1);

  const [editShift, setEditShift] = useState("A");
  const [editSpeed, setEditSpeed] = useState("");
  const [editTheoreticalDraw, setEditTheoreticalDraw] = useState("");
  
  const selectedUnit = useSelector((state) => state.unitProps.selectedUnit);
  const activityTittle = useSelector((state) => state.sideBar?.activityTittle);

  const plantId = "1";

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
      const payload = { product: "", gsm: "", random: generateToken(), plantId: plantId };
      const res = await post("/jumboSchedule/headers", payload);
      let list = [];
      if (Array.isArray(res)) {
        list = res;
      } else if (res && Array.isArray(res.data)) {
        list = res.data;
      } else if (res && Array.isArray(res.result)) {
        list = res.result;
      }
      setHeadersList(list);

      if (activeHeader) {
        const updatedActive = list.find((h) => h.jumSchedProdId === activeHeader.jumSchedProdId);
        if (updatedActive) setActiveHeader(updatedActive);
      }
    } catch (err) {
      console.error("Failed to fetch headers:", err);
      setHeadersList([]);
    }
  };

  // 2. Fetch All Options
  const fetchAllProductGsmOptions = async (currentProd = "") => {
    try {
      const payload = {
        plantId: Number(plantId),
        random: generateToken(),
      };

      const [productsRes, gsmsRes] = await Promise.all([
        post("/machineOrder/options/products/all", { ...payload, product: "" }),
        post("/machineOrder/options/gsms/all", { ...payload, product: currentProd }),
      ]);

      const productsList = Array.isArray(productsRes) ? productsRes : Array.isArray(productsRes?.data) ? productsRes.data : Array.isArray(productsRes?.result) ? productsRes.result : [];
      const gsmsList = Array.isArray(gsmsRes) ? gsmsRes : Array.isArray(gsmsRes?.data) ? gsmsRes.data : Array.isArray(gsmsRes?.result) ? gsmsRes.result : [];

      setAllDistinctProducts(productsList);
      setAllDistinctGsms(gsmsList);

      setNewProduct((current) => productsList.some((item) => item.value === current) ? current : "");
      setNewGsm((current) => gsmsList.some((item) => item.value === current) ? current : "");
    } catch (err) {
      console.error("Failed to load all product/GSM options:", err);
      setAllDistinctProducts([]);
      setAllDistinctGsms([]);
      showAlert("Failed to load Product and GSM options", "danger");
    }
  };

  // 3. Fetch Filtered Options
  const fetchDropdownOptions = async (prodDate = newProductionDate, isEditMode = false, currentProd = "") => {
    try {
      const payload = {
        maStatusId: 51,
        productionDate: prodDate,
        plantId: plantId,
        random: generateToken()
      };

      const [productsRes, gsmsRes] = await Promise.all([
        post("/machineOrder/options/products", { ...payload, product: "" }),
        post("/machineOrder/options/gsms", { ...payload, product: currentProd }),
      ]);

      const productsList = Array.isArray(productsRes) ? productsRes : Array.isArray(productsRes?.data) ? productsRes.data : Array.isArray(productsRes?.result) ? productsRes.result : [];
      const gsmsList = Array.isArray(gsmsRes) ? gsmsRes : Array.isArray(gsmsRes?.data) ? gsmsRes.data : Array.isArray(gsmsRes?.result) ? gsmsRes.result : [];

      if (isEditMode) {
        setEditDistinctProducts(productsList);
        setEditDistinctGsms(gsmsList);
        setEditGsm((current) => gsmsList.some((item) => item.value === current) ? current : "");
      } else {
        setDistinctProducts(productsList);
        setDistinctGsms(gsmsList);
        setNewProduct((current) => productsList.some((item) => item.value === current) ? current : "");
        setNewGsm((current) => gsmsList.some((item) => item.value === current) ? current : "");
      }
    } catch (err) {
      console.error("Failed to load options from machine orders:", err);
      if (isEditMode) {
        setEditDistinctProducts([]);
        setEditDistinctGsms([]);
      } else {
        setDistinctProducts([]);
        setDistinctGsms([]);
      }
    }
  };

  // 4. Helper to just update GSM list when Product changes
  const fetchGsmOptionsOnly = async (prodDate, selectedProduct, mode, isEditMode = false) => {
    try {
      const payload = {
        plantId: Number(plantId),
        product: selectedProduct,
        random: generateToken(),
      };

      let gsmsRes;
      if (mode === "ALL") {
        gsmsRes = await post("/machineOrder/options/gsms/all", payload);
      } else {
        gsmsRes = await post("/machineOrder/options/gsms", {
          ...payload,
          maStatusId: 51,
          productionDate: prodDate,
        });
      }

      const gsmsList = Array.isArray(gsmsRes) ? gsmsRes : Array.isArray(gsmsRes?.data) ? gsmsRes.data : Array.isArray(gsmsRes?.result) ? gsmsRes.result : [];

      if (isEditMode) {
        setEditDistinctGsms(gsmsList);
        setEditGsm((current) => gsmsList.some((item) => item.value === current) ? current : "");
      } else {
        if (mode === "ALL") {
          setAllDistinctGsms(gsmsList);
        } else {
          setDistinctGsms(gsmsList);
        }
        setNewGsm((current) => gsmsList.some((item) => item.value === current) ? current : "");
      }
    } catch (err) {
      console.error("Failed to load dependent GSM options:", err);
    }
  };

  useEffect(() => {
    fetchHeaders();
    fetchDropdownOptions(newProductionDate, false, newProduct);
  }, []);

  useEffect(() => {
    const handleOutsideClick = () => {
      setActionMenu(null);
    };

    if (actionMenu) {
      document.addEventListener("click", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    }
  }, [actionMenu]);

  const handleAddHeader = async (e) => {
    e.preventDefault();

    if (
      !newProduct ||
      !newGsm ||
      !newShedDate ||
      !newProductionDate ||
      !newShift ||
      !newSpeed ||
      !newTheoreticalDraw
    ) {
      showAlert("Please fill in all required fields", "danger");
      return;
    }

    const payload = {
      product: newProduct,
      gsm: newGsm,
      shedDate: newShedDate,
      productionDate: newProductionDate,
      shift: newShift,
      speed: newSpeed,
      theoreticalDraw: newTheoreticalDraw,
      plantId: Number(plantId),
    };

    try {
      const previousLotRes = await post("/jumboSchedule/previous-lot-status", {
        plantId: Number(plantId),
        random: generateToken(),
      });

      const previousLot = previousLotRes?.data ?? previousLotRes?.result ?? previousLotRes;
      const previousLotStatusId = Number(previousLot?.lotStatusId);

      if (previousLot?.lotStatusId != null) {
        if (previousLotStatusId === 84) {
          const confirmed = window.confirm("Your previous lot is still created. Do you want to create this lot?");
          if (!confirmed) return;
        } else if (previousLotStatusId === 85) {
          const confirmed = window.confirm("Your previous lot is partially scheduled. Do you want to create this new lot?");
          if (!confirmed) return;
        }
      }

      const res = await post("/jumboSchedule/header", payload);

      if (res && Number(res?.jumSchedProdId) > 0) {
        showAlert("Header added successfully");
        setIsDrawerOpen(false);
        setNewProduct("");
        setNewGsm("");
        setNewShedDate(getTodayDateString());
        setNewProductionDate(getTodayDateString());
        await fetchHeaders();
      } else {
        showAlert(res?.message || "Failed to save header", "danger");
      }
    } catch (err) {
      console.error("Error creating production header:", err);
      const errorMessage = err?.response?.data?.message || err?.data?.message ||
        (typeof err?.message === "string" && err.message !== "Request failed with status code 409" ? err.message : null) ||
        "Failed to create production header";
      showAlert(errorMessage, "danger");
    }
  };

  const handleUpdateHeader = async (e) => {
    e.preventDefault();
    if (!editProductionDate || !editProduct || !editGsm || !editShedDate) {
      showAlert("Please fill in all required fields", "danger");
      return;
    }

    const payload = {
      jumSchedProdId: editingHeader.jumSchedProdId,
      productionDate: editProductionDate,
      product: editProduct,
      gsm: editGsm,
      shedDate: editShedDate,
    };

    try {
      const res = await post("/jumboSchedule/headerUpdate", payload);
      if (res) {
        showAlert("Header updated successfully");
        setIsEditDrawerOpen(false);
        setEditingHeader(null);
        fetchHeaders();
      } else {
        showAlert("Failed to update header", "danger");
      }
    } catch (err) {
      console.error("Error updating header:", err);
      showAlert("An error occurred while updating header", "danger");
    }
  };

  const getHeaderBatchInfo = (row) => {
    const items = Array.isArray(row?.items) ? row.items : [];
    if (items.length > 0) {
      const batchNo = items.find((it) => it.batchNo)?.batchNo || "N/A";
      const totalWeight = items.reduce((sum, it) => sum + Number(it.totalWeight || 0), 0);
      return { batchNo, totalWeight };
    }
    return { batchNo: "N/A", totalWeight: 0 };
  };

  const handleToggleMa = (maNo) => {
    setSelectedMaNos((prev) =>
      prev.includes(maNo) ? prev.filter((id) => id !== maNo) : [...prev, maNo]
    );
  };

  const handleRemoveExistingItem = async (item) => {
    try {
      const payload = {
        jumSchedProdId: activeHeader.jumSchedProdId,
        schedProdItemId: item.schedProdItemId,
        manufacturingAdviceNo: item.manufacturingAdviceNo,
      };

      const res = await post("/jumboSchedule/remove-schedule-item", payload);

      if (res === true) {
        const headersRes = await post("/jumboSchedule/headers", {
          product: "", gsm: "", random: generateToken(), plantId: plantId,
        });

        let updatedHeaders = [];
        if (Array.isArray(headersRes)) {
          updatedHeaders = headersRes;
        } else if (Array.isArray(headersRes?.data)) {
          updatedHeaders = headersRes.data;
        } else if (Array.isArray(headersRes?.result)) {
          updatedHeaders = headersRes.result;
        }

        setHeadersList(updatedHeaders);
        const updatedActiveHeader = updatedHeaders.find((header) => header.jumSchedProdId === activeHeader.jumSchedProdId);
        if (updatedActiveHeader) {
          setActiveHeader(updatedActiveHeader);
        }
        showAlert("Item removed and statuses reverted successfully");
      } else {
        showAlert(res?.message || "Failed to remove item", "danger");
      }
    } catch (err) {
      console.error("Error removing existing item:", err);
      const errorMessage = err?.data?.message || err?.response?.data?.message || err?.message || "An error occurred while removing the item";
      showAlert(errorMessage, "danger");
    }
  };

  const selectedMaObjects = useMemo(() => {
    return availableMaList.filter((ma) => selectedMaNos.includes(ma.manufacturingAdviceNo));
  }, [availableMaList, selectedMaNos]);

  const existingItems = useMemo(() => {
    return Array.isArray(activeHeader?.items) ? activeHeader.items : [];
  }, [activeHeader]);

  const existingBatchNo = useMemo(() => {
    const found = existingItems.find((it) => it.batchNo);
    return found ? found.batchNo : null;
  }, [existingItems]);

  const overallTotalWeight = useMemo(() => {
    const existingTotal = existingItems.reduce((sum, it) => sum + Number(it.totalWeight || 0), 0);
    const selectedTotal = selectedMaObjects.reduce((sum, ma) => sum + Number(ma.totalWeight || 0), 0);
    return existingTotal + selectedTotal;
  }, [existingItems, selectedMaObjects]);

  const isLocked = false;

  const headerTableData = useMemo(() => {
    const list = Array.isArray(headersList) ? headersList : [];
    return list.map((row, index) => {
      const { batchNo, totalWeight } = getHeaderBatchInfo(row);
      return {
        ...row,
        __siNo: index + 1,
        __batchNo: batchNo,
        __totalWeight: totalWeight,
        __statusId: Number(row?.statusId),
      };
    });
  }, [headersList]);

  const handleLotStatusClick = async (row) => {
    const confirmed = window.confirm("Do you want to complete this lot?");
    if (!confirmed) return;

    try {
      const result = await post("/jumboSchedule/complete-lot", {
        jumSchedProdId: row.jumSchedProdId,
      });

      if (result?.message) {
        showAlert(result.message);
        await fetchHeaders();
      } else {
        showAlert("Failed to complete the lot.");
      }
    } catch (error) {
      console.error("Complete lot error:", error);
      showAlert(error?.data?.message || "Failed to complete the lot.");
    }
  };

  const headerColumns = [
    { key: "siNo", label: "SI NO", width: "70px", render: (row) => row.__siNo },
    { key: "batchNo", label: "Lot No", render: (row) => row.batchNo },
    { key: "product", label: "PRODUCT NAME", render: (row) => <span style={{ fontWeight: "500" }}>{row.product}</span> },
    { key: "gsm", label: "GSM", render: (row) => row.gsm },
    { key: "shedDate", label: "PRODUCTION DATE", render: (row) => <span style={{ color: "#475569" }}>{row.shedDate || "-"}</span> },
    { key: "productionDate", label: "PLAN DATE", render: (row) => <span style={{ color: "#475569" }}>{row.productionDate || "-"}</span> },
    { key: "totalWeight", label: "TOTAL WEIGHT (MT)", render: (row) => row.weightMt },
    {
      key: "lotStatusMaster",
      label: "LOT Status",
      render: (row) => {
        const isClickable = ![84, 95].includes(row?.lotStatusId);
        return (
          <button
            type="button"
            onClick={() => { if (isClickable) handleLotStatusClick(row); }}
            disabled={!isClickable}
            title={isClickable ? "Click to complete this lot" : "This lot cannot be completed"}
            style={{
              border: "none", background: "transparent", color: isClickable ? "#0369a1" : "#6b7280",
              fontWeight: 600, cursor: isClickable ? "pointer" : "not-allowed",
              textDecoration: isClickable ? "underline" : "none", padding: "4px 0",
              opacity: isClickable ? 1 : 0.7,
            }}
          >
            {row?.lotStatusMaster?.statusName || "-"}
          </button>
        );
      },
    },
    {
      key: "status",
      label: "MA STATUS",
      render: (row) => (
        <span
          style={{
            padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "600",
            background: row.__statusId === 55 ? "#f1f5f9" : row.__statusId === 56 ? "#dcfce7" : "#fee2e2",
            color: row.__statusId === 55 ? "#475569" : row.__statusId === 56 ? "#166534" : "#991b1b",
          }}
        >
          {row?.statusMaster?.statusName || (row.__statusId === 55 ? "Unplanned" : row.__statusId === 56 ? "Planned" : `Status ${row.__statusId}`)}
        </span>
      ),
    },
    {
      key: "action",
      label: "ACTION",
      align: "center",
      width: "100px",
      render: (row) => {
        const isRowLocked = false;
        const isUnplanned = row.__statusId === 55;

        const handleViewDetails = () => {
          setActionMenu(null);
          setActiveHeader(row);
          setSelectedMaNos([]);
          setAvailableMaList([]);
          setMaPage(1);
          setWizardStep(2);
          setCurrentView("WIZARD");
        };

        const handleEditHeaderClick = async () => {
          if (!isUnplanned) return;
          setActionMenu(null);
          setEditingHeader(row);
          setEditProductionDate(row.productionDate || getTodayDateString());
          setEditProduct(row.product || "");
          setEditGsm(String(row.gsm ?? ""));

          setEditShift(row.shift || "A");
          setEditSpeed(row.speed || "");
          setEditTheoreticalDraw(row.theoreticalDraw || row.draw || "");

          setEditShedDate(row.shedDate || getTodayDateString());

          await fetchDropdownOptions(
            row.productionDate || getTodayDateString(),
            true,
            row.product || "",
          );
          setIsDrawerOpen(false);
          setIsEditDrawerOpen(true);
        };

        const handleAddMaEdit = async () => {
          setActionMenu(null);
          const latestRow = headersList.find((h) => h.jumSchedProdId === row.jumSchedProdId) || row;
          setActiveHeader(latestRow);
          setSelectedMaNos([]);
          setMaPage(1);
          setWizardStep(1);

          try {
            const payload = {
              product: latestRow.product,
              gsm: latestRow.gsm,
              shedStatusId: 53,
              productionDate: latestRow.productionDate,
              random: generateToken()
            };

            const maData = await post("/childReel/grouped-by-ma", payload);
            let list = [];
            if (Array.isArray(maData)) {
              list = maData;
            } else if (maData && Array.isArray(maData.data)) {
              list = maData.data;
            } else if (maData && Array.isArray(maData.result)) {
              list = maData.result;
            }

            const existingMaNos = (latestRow?.items || []).map((item) => item.manufacturingAdviceNo);
            const filteredList = list.filter((ma) => !existingMaNos.includes(ma.manufacturingAdviceNo));

            setAvailableMaList(filteredList);
            setSelectedMaNos(filteredList.map((ma) => ma.manufacturingAdviceNo));
            setCurrentView("WIZARD");
          } catch (err) {
            console.error("Failed to fetch grouped MA list:", err);
            setAvailableMaList([]);
            setCurrentView("WIZARD");
          }
        };

        const isMenuOpen = actionMenu?.rowId === (row.jumSchedProdId || row.__siNo);

        return (
          <div style={{ position: "relative", display: "inline-flex", justifyContent: "center", alignItems: "center" }}>
            <button
              type="button"
              title="Actions"
              onClick={(e) => {
                e.stopPropagation();
                const rect = e.currentTarget.getBoundingClientRect();
                const menuWidth = 180;
                const menuHeight = 160;

                let left = rect.right - menuWidth;
                let top = rect.bottom + 6;

                if (left + menuWidth > window.innerWidth - 10) left = window.innerWidth - menuWidth - 10;
                if (left < 10) left = 10;
                if (top + menuHeight > window.innerHeight - 10) top = rect.top - menuHeight - 6;

                setActionMenu((prev) =>
                  prev?.rowId === (row.jumSchedProdId || row.__siNo) ? null : { rowId: row.jumSchedProdId || row.__siNo, top, left }
                );
              }}
              style={{
                width: "32px", height: "32px", border: "1px solid #ffffffff", background: "#fff", color: "#475569",
                borderRadius: "4px", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <FaIcons.FaEllipsisV size={14} color="blue" />
            </button>

            {isMenuOpen && (
              <div
                style={{
                  position: "fixed", top: `${actionMenu.top}px`, left: `${actionMenu.left}px`, width: "180px",
                  background: "#fff", border: "1px solid #e2e8f0", borderRadius: "6px", boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
                  zIndex: 999999, overflow: "hidden",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleViewDetails(); }}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", border: "none", background: "#fff", color: "#0369a1", cursor: "pointer", fontSize: "12px", fontWeight: "600", textAlign: "left" }}
                >
                  <FaIcons.FaEye size={13} color="blue" /> View Details
                </button>

                <button
                  type="button"
                  disabled={!isUnplanned}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isUnplanned) return;
                    handleEditHeaderClick();
                  }}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", border: "none", borderTop: "1px solid #f1f5f9", background: !isUnplanned ? "#f8fafc" : "#fff", color: !isUnplanned ? "#94a3b8" : "#b45309", cursor: !isUnplanned ? "not-allowed" : "pointer", fontSize: "12px", fontWeight: "600", textAlign: "left" }}
                  title={!isUnplanned ? "Only available for Unplanned (Status 55) headers" : "Edit Header"}
                >
                  <FaIcons.FaEdit size={13} color={!isUnplanned ? "#94a3b8" : "orange"} /> Edit Header
                </button>

                <button
                  type="button"
                  disabled={isRowLocked}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isRowLocked) return;
                    handleAddMaEdit();
                  }}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", border: "none", borderTop: "1px solid #f1f5f9", background: isRowLocked ? "#f8fafc" : "#fff", color: isRowLocked ? "#94a3b8" : "#166534", cursor: isRowLocked ? "not-allowed" : "pointer", fontSize: "12px", fontWeight: "600", textAlign: "left" }}
                >
                  <FaIcons.FaEdit size={13} color="blue" /> Schedule MA / Edit
                </button>
              </div>
            )}
          </div>
        );
      },
    },
  ];

  const maTotalPages = Math.max(1, Math.ceil(availableMaList.length / MA_PAGE_SIZE));

  const paginatedMaList = useMemo(() => {
    const start = (maPage - 1) * MA_PAGE_SIZE;
    return availableMaList.slice(start, start + MA_PAGE_SIZE);
  }, [availableMaList, maPage]);

  const goToMaPage = (page) => {
    if (page < 1 || page > maTotalPages) return;
    setMaPage(page);
  };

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

    try {
      const res = await post("/jumboSchedule/save-schedule-batch", payload);
      if (res) {
        showAlert("Production batch updated successfully!");
        fetchHeaders();
        setSelectedMaNos([]);
        setAvailableMaList([]);
        setActiveHeader(null);
        setCurrentView("LIST");
      } else {
        showAlert("Failed to schedule batch", "danger");
      }
    } catch (err) {
      console.error("Error saving schedule batch:", err);
      showAlert("An error occurred while saving the batch", "danger");
    }
  };

  return (
    <div className={styles.container} style={{ position: "relative", display: "flex", gap: "16px" }}>
      <div style={{ flex: 1, minWidth: 0, overflow: "hidden", transition: "all 0.25s ease" }}>
        {currentView === "LIST" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h2 style={{ margin: 0, color: "#1e293b", display: "flex", alignItems: "center", gap: "8px" }}>
                  <FaIcons.FaCalendarAlt size={20} color="#0284c7" />
                  {activityTittle}
                </h2>
                <p style={{ margin: "4px 0 0 0", fontSize: "13px", color: "#64748b" }}>
                  Create production headers and plan Manufacturing Advice (MA) numbers into batches.
                </p>
              </div>
              <button
                onClick={() => {
                  const today = getTodayDateString();
                  setNewShedDate(today);
                  setNewProductionDate(today);
                  setProductGsmMode("FILTERED");
                  setIsDrawerOpen(true);
                  fetchDropdownOptions(today, false, "");
                }}
                style={{
                  background: "#0284c7", color: "#fff", border: "none", borderRadius: "50%",
                  width: "40px", height: "40px", fontSize: "16px", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                }}
                title="Add New Header"
              >
                <FaIcons.FaPlus />
              </button>
            </div>

            <div style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", overflow: "auto" }}>
              <DataTable
                columns={headerColumns}
                data={headerTableData}
                rowKey={(row) => row.jumSchedProdId || row.__siNo}
                emptyMessage='No production headers found. Click "+" to create one.'
              />
            </div>
          </div>
        )}

        {currentView === "WIZARD" && (
          <div style={{ background: "#fff", borderRadius: "8px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: "16px", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <h2 style={{ margin: "0 0 6px 0", display: "flex", alignItems: "center", gap: "8px" }}>
                  {isLocked ? <FaIcons.FaLock size={18} color="#64748b" /> : <FaIcons.FaTasks size={18} color="#0284c7" />}
                  {isLocked ? "Production Schedule (Read-Only)" : "Pick MA List For The Batch"}
                </h2>
                <span style={{ fontSize: "14px", color: "#64748b", display: "inline-flex", alignItems: "center", flexWrap: "wrap", gap: "6px" }}>
                  Lot No: <span style={{ background: "#fef3c7", color: "#92400e", fontWeight: "700", padding: "2px 8px", borderRadius: "4px" }}>{activeHeader?.batchNo || "N/A"}</span>
                  | Product: <span style={{ background: "#e0f2fe", color: "#0369a1", fontWeight: "700", padding: "2px 8px", borderRadius: "4px" }}>{activeHeader?.product}</span>
                  | GSM: <span style={{ background: "#e0f2fe", color: "#0369a1", fontWeight: "700", padding: "2px 8px", borderRadius: "4px" }}>{activeHeader?.gsm}</span>
                  | Total Weight: <strong style={{ color: "#0f172a" }}>{activeHeader?.weightMt} MT</strong>
                  | Production Date: <strong>{activeHeader?.shedDate || "-"}</strong>
                  | Plan Date: <strong>{activeHeader?.productionDate || "-"}</strong>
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

            {wizardStep === 1 && !isLocked && (
              <div>
                <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", overflow: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                    <thead>
                      <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                        <th style={{ padding: "10px 14px" }}>MA NO</th>
                        <th style={{ padding: "10px 14px" }}>TOTAL SETS</th>
                        <th style={{ padding: "10px 14px" }}>TOTAL REELS</th>
                        <th style={{ padding: "10px 14px" }}>WEIGHT (MT/KG)</th>
                        <th style={{ padding: "10px 14px", textAlign: "center", width: "70px" }}>ADD</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedMaList.map((ma) => {
                        const isSelected = selectedMaNos.includes(ma.manufacturingAdviceNo);
                        return (
                          <tr key={ma.manufacturingAdviceNo} style={{ borderBottom: "1px solid #f1f5f9", background: isSelected ? "#f0fdf4" : "transparent", transition: "background 0.2s ease" }}>
                            <td style={{ padding: "10px 14px", fontWeight: "600" }}>{ma.manufacturingAdviceNo}</td>
                            <td style={{ padding: "10px 14px" }}>{ma.totalSets} Sets</td>
                            <td style={{ padding: "10px 14px" }}>{ma.totalReels} Reels</td>
                            <td style={{ padding: "10px 14px" }}>{Number(ma.totalWeight || 0).toFixed(3)}</td>
                            <td style={{ padding: "10px 14px", textAlign: "center" }}>
                              <button
                                type="button"
                                onClick={() => handleToggleMa(ma.manufacturingAdviceNo)}
                                title={isSelected ? "Remove from selection" : "Add to batch"}
                                style={{ background: isSelected ? "#dcfce7" : "#e0f2fe", border: `1px solid ${isSelected ? "#86efac" : "#bae6fd"}`, color: isSelected ? "#166534" : "#0369a1", borderRadius: "4px", width: "28px", height: "28px", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                              >
                                {isSelected ? <FaIcons.FaCheck size={12} color="blue" /> : <FaIcons.FaPlus size={12} color="blue" />}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                      {paginatedMaList.length === 0 && (
                        <tr>
                          <td colSpan="5" style={{ textAlign: "center", padding: "24px", color: "#94a3b8" }}>
                            No additional unassigned MA records found for this Product and GSM combination.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {availableMaList.length > 0 && (
                  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", margin: "14px 0" }}>
                    <button
                      onClick={() => goToMaPage(maPage - 1)}
                      disabled={maPage === 1}
                      style={{ padding: "6px 10px", borderRadius: "4px", border: "1px solid #cbd5e1", background: maPage === 1 ? "#f8fafc" : "#fff", color: maPage === 1 ? "#cbd5e1" : "#334155", cursor: maPage === 1 ? "not-allowed" : "pointer" }}
                    >
                      <FaIcons.FaChevronLeft size={11} />
                    </button>

                    {Array.from({ length: maTotalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => goToMaPage(p)}
                        style={{ minWidth: "30px", padding: "6px 8px", borderRadius: "4px", border: "1px solid " + (p === maPage ? "#0284c7" : "#cbd5e1"), background: p === maPage ? "#0284c7" : "#fff", color: p === maPage ? "#fff" : "#334155", fontWeight: p === maPage ? "700" : "500", fontSize: "12px", cursor: "pointer" }}
                      >
                        {p}
                      </button>
                    ))}

                    <button
                      onClick={() => goToMaPage(maPage + 1)}
                      disabled={maPage === maTotalPages}
                      style={{ padding: "6px 10px", borderRadius: "4px", border: "1px solid #cbd5e1", background: maPage === maTotalPages ? "#f8fafc" : "#fff", color: maPage === maTotalPages ? "#cbd5e1" : "#334155", cursor: maPage === maTotalPages ? "not-allowed" : "pointer" }}
                    >
                      <FaIcons.FaChevronRight size={11} />
                    </button>
                    <span style={{ fontSize: "12px", color: "#64748b", marginLeft: "8px" }}>
                      Page {maPage} of {maTotalPages}
                    </span>
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
                  <button onClick={() => setCurrentView("LIST")} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 20px", background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: "4px", cursor: "pointer" }}>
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
                    style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 24px", background: selectedMaNos.length > 0 || existingItems.length > 0 ? "#0284c7" : "#94a3b8", color: "#fff", border: "none", borderRadius: "4px", cursor: selectedMaNos.length > 0 || existingItems.length > 0 ? "pointer" : "not-allowed", fontWeight: "600" }}
                  >
                    Next <FaIcons.FaArrowRight />
                  </button>
                </div>
              </div>
            )}

            {wizardStep === 2 && (
              <div>
                <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <span style={{ color: "#166534", fontSize: "14px", fontWeight: "600", display: "flex", alignItems: "center", gap: "6px" }}>
                    <FaIcons.FaBarcode /> Target Batch Number:{" "}
                    <span style={{ color: "#15803d", textDecoration: "underline" }}>{existingBatchNo || "Will be auto-generated (New Batch)"}</span>
                  </span>
                </div>

                {(existingItems.length > 0 || (!isLocked && selectedMaObjects.length > 0)) && (
                  <div style={{ marginBottom: "24px" }}>
                    <h4 style={{ margin: "0 0 12px 0", color: "#334155" }}>Scheduled Items</h4>
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", overflow: "auto" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead>
                          <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                            <th style={{ padding: "10px 14px" }}>Lot No</th>
                            <th style={{ padding: "10px 14px" }}>MA NO</th>
                            <th style={{ padding: "10px 14px" }}>SETS</th>
                            <th style={{ padding: "10px 14px" }}>REELS</th>
                            <th style={{ padding: "10px 14px" }}>TOTAL WEIGHT</th>
                            <th style={{ padding: "10px 14px" }}>STATUS</th>
                            {!isLocked && <th style={{ padding: "10px 14px", textAlign: "center", width: "90px" }}>REMOVE</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {existingItems.map((item, idx) => {
                            const canDelete = Number(item.shedItemStatusId) == 59;
                            return (
                              <tr key={item.schedProdItemId || `existing-${idx}`} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                <td style={{ padding: "10px 14px", fontWeight: "600" }}>{item.batchNo || "N/A"}</td>
                                <td style={{ padding: "10px 14px" }}>{item.manufacturingAdviceNo}</td>
                                <td style={{ padding: "10px 14px" }}>{item.totalSets || "-"}</td>
                                <td style={{ padding: "10px 14px" }}>{item.totalReels || "-"}</td>
                                <td style={{ padding: "10px 14px" }}>{Number(item.weightMt || 0).toFixed(3)}</td>
                                <td style={{ padding: "10px 14px" }}>
                                  <span style={{ padding: "3px 8px", borderRadius: "4px", background: "#dcfce7", color: "#166534", fontSize: "11px", fontWeight: "600" }}>
                                    {item?.statusMaster?.statusName || "Scheduled"}
                                  </span>
                                </td>
                                {!isLocked && (
                                  <td style={{ padding: "10px 14px", textAlign: "center" }}>
                                    <button
                                      type="button"
                                      disabled={!canDelete}
                                      onClick={() => { if (canDelete) handleRemoveExistingItem(item); }}
                                      title={canDelete ? "Remove from batch" : "Delete is allowed"}
                                      style={{ background: canDelete ? "#fee2e2" : "#f1f5f9", border: `1px solid ${canDelete ? "#fecaca" : "#e2e8f0"}`, color: canDelete ? "#991b1b" : "#94a3b8", borderRadius: "4px", padding: "6px 10px", cursor: canDelete ? "pointer" : "not-allowed", opacity: canDelete ? 1 : 0.6 }}
                                    >
                                      <FaIcons.FaTrash size={12} color={canDelete ? "#991b1b" : "#94a3b8"} />
                                    </button>
                                  </td>
                                )}
                              </tr>
                            );
                          })}

                          {!isLocked && selectedMaObjects.map((ma) => (
                            <tr key={ma.manufacturingAdviceNo} style={{ borderBottom: "1px solid #f1f5f9" }}>
                              <td style={{ padding: "10px 14px", fontWeight: "600" }}>{existingBatchNo || "Auto-Generated"}</td>
                              <td style={{ padding: "10px 14px" }}>{ma.manufacturingAdviceNo}</td>
                              <td style={{ padding: "10px 14px" }}>{ma.totalSets}</td>
                              <td style={{ padding: "10px 14px" }}>{ma.totalReels}</td>
                              <td style={{ padding: "10px 14px" }}>{Number(ma.totalWeight || 0).toFixed(3)}</td>
                              <td style={{ padding: "10px 14px" }}>
                                <span style={{ padding: "3px 8px", borderRadius: "4px", background: "#fef3c7", color: "#92400e", fontSize: "11px", fontWeight: "600" }}>New</span>
                              </td>
                              <td style={{ padding: "10px 14px", textAlign: "center" }}>
                                <button
                                  type="button"
                                  onClick={() => handleToggleMa(ma.manufacturingAdviceNo)}
                                  title="Remove from selection"
                                  style={{ background: "#fee2e2", border: "1px solid #fecaca", color: "#991b1b", borderRadius: "4px", padding: "6px 10px", cursor: "pointer" }}
                                >
                                  <FaIcons.FaTrash size={12} color="#991b1b" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
                  <button onClick={() => setWizardStep(1)} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 20px", background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: "4px", cursor: "pointer" }}>
                    <FaIcons.FaArrowLeft color="blue" /> Back to Selection
                  </button>

                  {!isLocked && (
                    <button
                      onClick={handleSaveBatch}
                      disabled={loading || selectedMaObjects.length === 0}
                      style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 24px", background: selectedMaObjects.length > 0 ? "#16a34a" : "#94a3b8", color: "#fff", border: "none", borderRadius: "4px", cursor: selectedMaObjects.length > 0 ? "pointer" : "not-allowed", fontWeight: "600" }}
                    >
                      <FaIcons.FaSave /> {loading ? "Saving Batch..." : "Save & Generate Batch"}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ================= RIGHT SIDE DRAWER: ADD HEADER ================= */}
      {isDrawerOpen && (
        <div style={{ position: "relative", flexShrink: 0, width: "360px", minHeight: "100vh", background: "#fff", boxShadow: "-4px 0 16px rgba(0,0,0,0.15)", zIndex: 1000, padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h3 style={{ margin: 0, color: "#0f172a" }}>Create New Lot</h3>
            <button type="button" onClick={() => setIsDrawerOpen(false)} title="Close" style={{ background: "transparent", border: "none", fontSize: "16px", cursor: "pointer", color: "#64748b" }}>
              <FaIcons.FaTimes />
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20, padding: 4, background: "#f1f5f9", borderRadius: 8 }}>
            <button
              type="button"
              onClick={() => {
                setProductGsmMode("FILTERED");
                fetchDropdownOptions(newProductionDate, false, newProduct);
              }}
              style={{ padding: "11px 8px", border: "none", borderRadius: 6, background: productGsmMode === "FILTERED" ? "#0284c7" : "transparent", color: productGsmMode === "FILTERED" ? "#fff" : "#475569", fontWeight: 600, cursor: "pointer", fontSize: 12 }}
            >
              <FaIcons.FaFilter style={{ marginRight: 5 }} /> Planned
            </button>
            <button
              type="button"
              onClick={() => {
                setProductGsmMode("ALL");
                fetchAllProductGsmOptions(newProduct);
              }}
              style={{ padding: "11px 8px", border: "none", borderRadius: 6, background: productGsmMode === "ALL" ? "#0284c7" : "transparent", color: productGsmMode === "ALL" ? "#fff" : "#475569", fontWeight: 600, cursor: "pointer", fontSize: 12 }}
            >
              <FaIcons.FaListAlt style={{ marginRight: 5 }} /> Un Planned
            </button>
          </div>

          <form onSubmit={handleAddHeader} style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
            <div>
              <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Plan Date</label>
              <input
                type="date"
                value={newProductionDate}
                onChange={(e) => {
                  const value = e.target.value;
                  setNewProductionDate(value);
                  if (productGsmMode === "FILTERED") {
                    fetchDropdownOptions(value, false, newProduct);
                  }
                }}
                required
                style={{ width: "100%", padding: 10, borderRadius: 4, border: "1px solid #cbd5e1", boxSizing: "border-box" }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Product Name</label>
              <select
                value={newProduct}
                onChange={(e) => {
                  const val = e.target.value;
                  setNewProduct(val);
                  fetchGsmOptionsOnly(newProductionDate, val, productGsmMode, false);
                }}
                required
                style={{ width: "100%", padding: 10, borderRadius: 4, border: "1px solid #cbd5e1", boxSizing: "border-box", background: "#fff" }}
              >
                <option value="">-- Select Product --</option>
                {productOptions.map((item, index) => (
                  <option key={`${item.value}-${index}`} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>GSM</label>
              <select
                value={newGsm}
                onChange={(e) => setNewGsm(e.target.value)}
                required
                style={{ width: "100%", padding: 10, borderRadius: 4, border: "1px solid #cbd5e1", boxSizing: "border-box", background: "#fff" }}
              >
                <option value="">-- Select GSM --</option>
                {gsmOptions.map((item, index) => (
                  <option key={`${item.value}-${index}`} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600 }}>Production Date</label>
              <input
                type="date"
                value={newShedDate}
                onChange={(e) => setNewShedDate(e.target.value)}
                required
                style={{ width: "100%", padding: 10, borderRadius: 4, border: "1px solid #cbd5e1", boxSizing: "border-box" }}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: 6,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Shift
              </label>
              <select
                value={newShift}
                onChange={(e) => setNewShift(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  boxSizing: "border-box",
                  background: "#fff",
                }}
              >
                <option value="A">Shift A</option>
                <option value="B">Shift B</option>
                <option value="C">Shift C</option>
              </select>
            </div>

            {/* Speed and Theoretical Draw (Side by Side) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: 6,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Speed
                </label>
                <input
                  type="text"
                  placeholder="Speed"
                  value={newSpeed}
                  onChange={(e) => setNewSpeed(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: 10,
                    borderRadius: 4,
                    border: "1px solid #cbd5e1",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: 6,
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Theoretical Draw
                </label>
                <input
                  type="text"
                  placeholder="Draw"
                  value={newTheoreticalDraw}
                  onChange={(e) => setNewTheoreticalDraw(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: 10,
                    borderRadius: 4,
                    border: "1px solid #cbd5e1",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            </div>

            <div style={{ marginTop: "auto", display: "flex", gap: 10 }}>
              <button type="button" onClick={() => setIsDrawerOpen(false)} style={{ flex: 1, padding: 10, background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: 4, cursor: "pointer" }}>Cancel</button>
              <button type="submit" disabled={loading} style={{ flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, padding: 10, background: "#0284c7", color: "#fff", border: "none", borderRadius: 4, cursor: loading ? "not-allowed" : "pointer", fontWeight: 600 }}>
                {loading ? <FaIcons.FaSpinner className="fa-spin" /> : <FaIcons.FaPlus />}
                {loading ? "Adding..." : "Add Header"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= RIGHT SIDE DRAWER: EDIT HEADER ================= */}
      {isEditDrawerOpen && (
        <div style={{ position: "relative", flexShrink: 0, width: "360px", minHeight: "100vh", background: "#fff", boxShadow: "-4px 0 16px rgba(0,0,0,0.15)", zIndex: 1000, padding: "24px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <h3 style={{ margin: 0, color: "#0f172a" }}>Edit Header</h3>
            <button onClick={() => setIsEditDrawerOpen(false)} style={{ background: "transparent", border: "none", fontSize: "16px", cursor: "pointer", color: "#64748b" }}>
              <FaIcons.FaTimes />
            </button>
          </div>

          <form onSubmit={handleUpdateHeader} style={{ display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>
            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600" }}>Lot No / Batch</label>
              <input
                type="text"
                value={editingHeader?.batchNo || "N/A"}
                disabled
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #cbd5e1", background: "#f8fafc", color: "#64748b", boxSizing: "border-box" }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600" }}>Plan Date</label>
              <input
                type="date"
                value={editProductionDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setEditProductionDate(val);
                  fetchDropdownOptions(val, true, editProduct); 
                }}
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #cbd5e1", boxSizing: "border-box" }}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600" }}>Product Name</label>
              <select
                value={editProduct}
                onChange={(e) => {
                  const val = e.target.value;
                  setEditProduct(val);
                  fetchGsmOptionsOnly(editProductionDate, val, "FILTERED", true);
                }}
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
                required
              >
                <option value="">-- Select Product --</option>
                {editDistinctProducts.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600" }}>GSM</label>
              <select
                value={editGsm}
                onChange={(e) => setEditGsm(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
                required
              >
                <option value="">-- Select GSM --</option>
                {editDistinctGsms.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", fontWeight: "600" }}>Production Date</label>
              <input
                type="date"
                value={editShedDate}
                onChange={(e) => setEditShedDate(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #cbd5e1", boxSizing: "border-box" }}
                required
              />
            </div>

            <div style={{ marginTop: "auto", display: "flex", gap: "10px" }}>
              <button type="button" onClick={() => setIsEditDrawerOpen(false)} style={{ flex: 1, padding: "10px", background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: "4px", cursor: "pointer" }}>Cancel</button>
              <button type="submit" disabled={loading} style={{ flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "10px", background: "#0284c7", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "600" }}>
                {loading ? <FaIcons.FaSpinner className="fa-spin" /> : <FaIcons.FaSave />}
                {loading ? "Updating..." : "Update Header"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ScheduleProductionManager;