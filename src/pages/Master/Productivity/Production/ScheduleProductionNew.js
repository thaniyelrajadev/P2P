import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import useFetch from "use-http";
import * as FaIcons from "react-icons/fa";

import { alertActions } from "../../../../store/alert-slice";
import api from "../../../../Api";
import styles from "../ScheduleProductionSplit.module.css";
import DataTable from "../DataTable";
import { generateToken } from "../../../../Components/GenerateToken";

const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getResponseList = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.result)) return response.result;
  return [];
};

const ScheduleProductionNew = () => {
  const dispatch = useDispatch();
  const { post, loading } = useFetch(api);
  const activityTittle = useSelector((state) => state.sideBar?.activityTittle);

  const plantId = "1";
  const today = getTodayDateString();

  const [headersList, setHeadersList] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [editingHeader, setEditingHeader] = useState(null);

  const [productGsmMode, setProductGsmMode] = useState("FILTERED");
  const [distinctProducts, setDistinctProducts] = useState([]);
  const [distinctGsms, setDistinctGsms] = useState([]);
  const [allDistinctProducts, setAllDistinctProducts] = useState([]);
  const [allDistinctGsms, setAllDistinctGsms] = useState([]);
  const [editDistinctProducts, setEditDistinctProducts] = useState([]);
  const [editDistinctGsms, setEditDistinctGsms] = useState([]);

  const {
    register: registerAdd,
    handleSubmit: handleAddSubmit,
    watch: watchAdd,
    setValue: setAddValue,
    reset: resetAdd,
  } = useForm({
    defaultValues: {
      product: "",
      gsm: "",
      shedDate: today,
      productionDate: today,
      shift: "A",
    },
  });

  const {
    register: registerEdit,
    handleSubmit: handleEditSubmit,
    watch: watchEdit,
    setValue: setEditValue,
    reset: resetEdit,
  } = useForm({
    defaultValues: {
      productionDate: "",
      product: "",
      gsm: "",
      shedDate: "",
    },
  });

  const addProduct = watchAdd("product");
  const addGsm = watchAdd("gsm");
  const addPlanDate = watchAdd("productionDate");
  const editProduct = watchEdit("product");
  const editPlanDate = watchEdit("productionDate");

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  const fetchHeaders = async () => {
    try {
      const response = await post("/jumboSchedule/headers", {
        product: "",
        gsm: "",
        random: generateToken(),
        plantId,
      });
      setHeadersList(getResponseList(response));
    } catch (error) {
      console.error("Failed to fetch headers:", error);
      setHeadersList([]);
    }
  };

  const fetchAllProductGsmOptions = async (currentProduct = "") => {
    try {
      const payload = {
        plantId: Number(plantId),
        random: generateToken(),
      };

      const [productsResponse, gsmsResponse] = await Promise.all([
        post("/machineOrder/options/products/all", {
          ...payload,
          product: "",
        }),
        post("/machineOrder/options/gsms/all", {
          ...payload,
          product: currentProduct,
        }),
      ]);

      setAllDistinctProducts(getResponseList(productsResponse));
      setAllDistinctGsms(getResponseList(gsmsResponse));
    } catch (error) {
      console.error("Failed to load all Product/GSM options:", error);
      setAllDistinctProducts([]);
      setAllDistinctGsms([]);
      showAlert("Failed to load Product and GSM options", "danger");
    }
  };

  const fetchDropdownOptions = async (
    productionDate,
    isEditMode = false,
    currentProduct = ""
  ) => {
    try {
      const payload = {
        maStatusId: 51,
        productionDate,
        plantId,
        random: generateToken(),
      };

      const [productsResponse, gsmsResponse] = await Promise.all([
        post("/machineOrder/options/products", {
          ...payload,
          product: "",
        }),
        post("/machineOrder/options/gsms", {
          ...payload,
          product: currentProduct,
        }),
      ]);

      const products = getResponseList(productsResponse);
      const gsms = getResponseList(gsmsResponse);

      if (isEditMode) {
        setEditDistinctProducts(products);
        setEditDistinctGsms(gsms);
      } else {
        setDistinctProducts(products);
        setDistinctGsms(gsms);
      }
    } catch (error) {
      console.error("Failed to load Product/GSM options:", error);
      if (isEditMode) {
        setEditDistinctProducts([]);
        setEditDistinctGsms([]);
      } else {
        setDistinctProducts([]);
        setDistinctGsms([]);
      }
    }
  };

  const fetchGsmOptionsOnly = async (
    productionDate,
    selectedProduct,
    mode,
    isEditMode = false
  ) => {
    try {
      const payload = {
        plantId: Number(plantId),
        product: selectedProduct,
        random: generateToken(),
      };

      let response;
      if (mode === "ALL" && !isEditMode) {
        response = await post("/machineOrder/options/gsms/all", payload);
      } else {
        response = await post("/machineOrder/options/gsms", {
          ...payload,
          maStatusId: 51,
          productionDate,
        });
      }

      const gsms = getResponseList(response);

      if (isEditMode) {
        setEditDistinctGsms(gsms);
        const currentGsm = watchEdit("gsm");
        if (!gsms.some((item) => String(item.value) === String(currentGsm))) {
          setEditValue("gsm", "");
        }
      } else if (mode === "ALL") {
        setAllDistinctGsms(gsms);
        if (!gsms.some((item) => String(item.value) === String(addGsm))) {
          setAddValue("gsm", "");
        }
      } else {
        setDistinctGsms(gsms);
        if (!gsms.some((item) => String(item.value) === String(addGsm))) {
          setAddValue("gsm", "");
        }
      }
    } catch (error) {
      console.error("Failed to load dependent GSM options:", error);
    }
  };

  useEffect(() => {
    fetchHeaders();
    fetchDropdownOptions(today, false, "");
    // Initial data load only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openAddDrawer = () => {
    resetAdd({
      product: "",
      gsm: "",
      shedDate: today,
      productionDate: today,
      shift: "A",
    });
    setProductGsmMode("FILTERED");
    setIsEditDrawerOpen(false);
    setIsDrawerOpen(true);
    fetchDropdownOptions(today, false, "");
  };

  const closeAddDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleAddHeader = async (values) => {
    if (
      !values.product ||
      !values.gsm ||
      !values.shedDate ||
      !values.productionDate ||
      !values.shift
    ) {
      showAlert("Please fill in all required fields", "danger");
      return;
    }

    const payload = {
      product: values.product,
      gsm: values.gsm,
      shedDate: values.shedDate,
      productionDate: values.productionDate,
      shift: values.shift,
      plantId: Number(plantId),
    };

    try {
      const previousLotResponse = await post(
        "/jumboSchedule/previous-lot-status",
        {
          plantId: Number(plantId),
          random: generateToken(),
        }
      );

      const previousLot =
        previousLotResponse?.data ??
        previousLotResponse?.result ??
        previousLotResponse;
      const previousLotStatusId = Number(previousLot?.lotStatusId);

      if (previousLot?.lotStatusId != null) {
        if (previousLotStatusId === 84) {
          const confirmed = window.confirm(
            "Your previous lot is still created. Do you want to create this lot?"
          );
          if (!confirmed) return;
        } else if (previousLotStatusId === 85) {
          const confirmed = window.confirm(
            "Your previous lot is partially scheduled. Do you want to create this new lot?"
          );
          if (!confirmed) return;
        }
      }

      const response = await post("/jumboSchedule/header", payload);

      if (response && Number(response?.jumSchedProdId) > 0) {
        showAlert("Header added successfully");
        setIsDrawerOpen(false);
        resetAdd({
          product: "",
          gsm: "",
          shedDate: today,
          productionDate: today,
          shift: "A",
        });
        await fetchHeaders();
      } else {
        showAlert(response?.message || "Failed to save header", "danger");
      }
    } catch (error) {
      console.error("Error creating production header:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.data?.message ||
        (typeof error?.message === "string" &&
        error.message !== "Request failed with status code 409"
          ? error.message
          : null) ||
        "Failed to create production header";
      showAlert(errorMessage, "danger");
    }
  };

  const openEditDrawer = async (row) => {
    if (Number(row?.statusId) !== 55) return;

    setEditingHeader(row);
    resetEdit({
      productionDate: row.productionDate || today,
      product: row.product || "",
      gsm: String(row.gsm ?? ""),
      shedDate: row.shedDate || today,
    });

    setIsDrawerOpen(false);
    await fetchDropdownOptions(
      row.productionDate || today,
      true,
      row.product || ""
    );
    setIsEditDrawerOpen(true);
  };

  const handleUpdateHeader = async (values) => {
    if (
      !editingHeader ||
      !values.productionDate ||
      !values.product ||
      !values.gsm ||
      !values.shedDate
    ) {
      showAlert("Please fill in all required fields", "danger");
      return;
    }

    const payload = {
      jumSchedProdId: editingHeader.jumSchedProdId,
      productionDate: values.productionDate,
      product: values.product,
      gsm: values.gsm,
      shedDate: values.shedDate,
    };

    try {
      const response = await post("/jumboSchedule/headerUpdate", payload);
      if (response) {
        showAlert("Header updated successfully");
        setIsEditDrawerOpen(false);
        setEditingHeader(null);
        await fetchHeaders();
      } else {
        showAlert("Failed to update header", "danger");
      }
    } catch (error) {
      console.error("Error updating header:", error);
      showAlert("An error occurred while updating header", "danger");
    }
  };

  const getHeaderBatchInfo = (row) => {
    const items = Array.isArray(row?.items) ? row.items : [];
    if (items.length > 0) {
      const batchNo = items.find((item) => item.batchNo)?.batchNo || "N/A";
      const totalWeight = items.reduce(
        (sum, item) => sum + Number(item.totalWeight || 0),
        0
      );
      return { batchNo, totalWeight };
    }
    return { batchNo: row?.batchNo || "N/A", totalWeight: 0 };
  };

  const headerTableData = (Array.isArray(headersList) ? headersList : []).map(
    (row, index) => {
      const { batchNo, totalWeight } = getHeaderBatchInfo(row);
      return {
        ...row,
        __siNo: index + 1,
        __batchNo: batchNo,
        __totalWeight: totalWeight,
        __statusId: Number(row?.statusId),
      };
    }
  );

  const headerColumns = [
    {
      key: "siNo",
      label: "SI NO",
      width: "70px",
      render: (row) => row.__siNo,
    },
    {
      key: "batchNo",
      label: "Lot No",
      render: (row) => row.batchNo || row.__batchNo,
    },
    {
      key: "product",
      label: "PRODUCT NAME",
      render: (row) => (
        <span style={{ fontWeight: "500" }}>{row.product}</span>
      ),
    },
    {
      key: "gsm",
      label: "GSM",
      render: (row) => row.gsm,
    },
    {
      key: "shedDate",
      label: "PRODUCTION DATE",
      render: (row) => (
        <span style={{ color: "#475569" }}>{row.shedDate || "-"}</span>
      ),
    },
    {
      key: "productionDate",
      label: "PLAN DATE",
      render: (row) => (
        <span style={{ color: "#475569" }}>
          {row.productionDate || "-"}
        </span>
      ),
    },
    {
      key: "totalWeight",
      label: "TOTAL WEIGHT (MT)",
      render: (row) => row.weightMt ?? row.__totalWeight,
    },
    {
      key: "lotStatusMaster",
      label: "LOT Status",
      render: (row) => row?.statusMaster?.statusName || "-",
    },
    {
        key: "edit",
        label: "Edit",
        align: "center",
        width: "100px",
        render: (row) => {
          const statusId = Number(
            row.statusId ??
            row.lotStatusId ??
            row.lotStatusMaster?.statusId
          );
      
          const isUnplanned = statusId === 55;
      
          return (
            <button
              type="button"
              title={
                isUnplanned
                  ? "Edit Header"
                  : "Only Unplanned headers can be edited"
              }
              disabled={!isUnplanned}
              onClick={() => openEditDrawer(row)}
              style={{
                border: "1px solid #bfdbfe",
                background: isUnplanned ? "#eff6ff" : "#f1f5f9",
                color: isUnplanned ? "#2563eb" : "#94a3b8",
                borderRadius: "5px",
                padding: "7px 10px",
                cursor: isUnplanned ? "pointer" : "not-allowed",
                opacity: 1,
                filter: "none",
              }}
            >
              <FaIcons.FaEdit size={16} />
            </button>
          );
        },
      },
  ];

  const productOptions =
    productGsmMode === "ALL" ? allDistinctProducts : distinctProducts;
  const gsmOptions =
    productGsmMode === "ALL" ? allDistinctGsms : distinctGsms;

  return (
    <div
      className={styles.container}
      style={{ position: "relative", display: "flex", gap: "16px" }}
    >
      <div
        style={{
          flex: 1,
          minWidth: 0,
          overflow: "hidden",
          transition: "all 0.25s ease",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  color: "#1e293b",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <FaIcons.FaCalendarAlt size={20} color="#0284c7" />
                {activityTittle}
              </h2>
              <p
                style={{
                  margin: "4px 0 0 0",
                  fontSize: "13px",
                  color: "#64748b",
                }}
              >
                Create and edit production headers.
              </p>
            </div>

            <button
              type="button"
              onClick={openAddDrawer}
              style={{
                background: "#0284c7",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                fontSize: "16px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              }}
              title="Add New Header"
            >
              <FaIcons.FaPlus />
            </button>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: "8px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              overflow: "auto",
            }}
          >
            <DataTable
              columns={headerColumns}
              data={headerTableData}
              rowKey={(row) => row.jumSchedProdId || row.__siNo}
              emptyMessage='No production headers found. Click "+" to create one.'
            />
          </div>
        </div>
      </div>

      {/* ADD HEADER DRAWER */}
      {isDrawerOpen && (
        <div
          style={{
            position: "relative",
            flexShrink: 0,
            width: "360px",
            minHeight: "100vh",
            background: "#fff",
            boxShadow: "-4px 0 16px rgba(0,0,0,0.15)",
            zIndex: 1000,
            padding: "24px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "24px",
            }}
          >
            <h3 style={{ margin: 0, color: "#0f172a" }}>Add Header</h3>
            <button
              type="button"
              onClick={closeAddDrawer}
              style={{
                background: "transparent",
                border: "none",
                fontSize: "16px",
                cursor: "pointer",
                color: "#64748b",
              }}
            >
              <FaIcons.FaTimes />
            </button>
          </div>

          <div
            style={{
              display: "flex",
              background: "#f1f5f9",
              padding: "4px",
              borderRadius: "6px",
              marginBottom: "20px",
            }}
          >
            <button
              type="button"
              onClick={() => {
                setProductGsmMode("FILTERED");
                fetchDropdownOptions(addPlanDate || today, false, addProduct || "");
              }}
              style={{
                flex:  1,
                padding: "8px",
                border: "none",
                borderRadius: "4px",
                background:
                  productGsmMode === "FILTERED" ? "#0284c7" : "transparent",
                color: productGsmMode === "FILTERED" ? "#fff" : "#475569",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: 12,
              }}
            >
              <FaIcons.FaFilter style={{ marginRight: 5 }} />
              Planned
            </button>
            <button
              type="button"
              onClick={() => {
                setProductGsmMode("ALL");
                fetchAllProductGsmOptions(addProduct || "");
              }}
              style={{
                flex: 1,
                padding: "8px",
                border: "none",
                borderRadius: "4px",
                background:
                  productGsmMode === "ALL" ? "#0284c7" : "transparent",
                color: productGsmMode === "ALL" ? "#fff" : "#475569",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: 12,
              }}
            >
              <FaIcons.FaListAlt style={{ marginRight: 5 }} />
              Un Planned
            </button>
          </div>

          <form
            onSubmit={handleAddSubmit(handleAddHeader)}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              flex: 1,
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
                Plan Date
              </label>
              <input
                type="date"
                {...registerAdd("productionDate", {
                  required: "Plan Date is required",
                  onChange: (event) => {
                    if (productGsmMode === "FILTERED") {
                      fetchDropdownOptions(
                        event.target.value,
                        false,
                        addProduct || ""
                      );
                    }
                  },
                })}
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
                Product Name
              </label>
              <select
                {...registerAdd("product", {
                  required: "Product is required",
                  onChange: (event) => {
                    fetchGsmOptionsOnly(
                      addPlanDate || today,
                      event.target.value,
                      productGsmMode,
                      false
                    );
                  },
                })}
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
                <option value="">-- Select Product --</option>
                {productOptions.map((item, index) => (
                  <option
                    key={`${item.value}-${index}`}
                    value={item.value}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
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
                GSM
              </label>
              <select
                {...registerAdd("gsm", { required: "GSM is required" })}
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
                <option value="">-- Select GSM --</option>
                {gsmOptions.map((item, index) => (
                  <option
                    key={`${item.value}-${index}`}
                    value={item.value}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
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
                Production Date
              </label>
              <input
                type="date"
                {...registerAdd("shedDate", {
                  required: "Production Date is required",
                })}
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
                Shift
              </label>
              <select
                {...registerAdd("shift", { required: "Shift is required" })}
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

            <div
              style={{
                marginTop: "auto",
                display: "flex",
                gap: 10,
              }}
            >
              <button
                type="button"
                onClick={closeAddDrawer}
                style={{
                  flex: 1,
                  padding: 10,
                  background: "#f1f5f9",
                  border: "1px solid #cbd5e1",
                  borderRadius: 4,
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
                  gap: 6,
                  padding: 10,
                  background: "#0284c7",
                  color: "#fff",
                  border: "none",
                  borderRadius: 4,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: 600,
                }}
              >
                {loading ? (
                  <FaIcons.FaSpinner className="fa-spin" />
                ) : (
                  <FaIcons.FaPlus />
                )}
                {loading ? "Adding..." : "Add Header"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* EDIT HEADER DRAWER */}
      {isEditDrawerOpen && (
        <div
          style={{
            position: "relative",
            flexShrink: 0,
            width: "360px",
            minHeight: "100vh",
            background: "#fff",
            boxShadow: "-4px 0 16px rgba(0,0,0,0.15)",
            zIndex: 1000,
            padding: "24px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "24px",
            }}
          >
            <h3 style={{ margin: 0, color: "#0f172a" }}>Edit Header</h3>
            <button
              type="button"
              onClick={() => {
                setIsEditDrawerOpen(false);
                setEditingHeader(null);
              }}
              style={{
                background: "transparent",
                border: "none",
                fontSize: "16px",
                cursor: "pointer",
                color: "#64748b",
              }}
            >
              <FaIcons.FaTimes />
            </button>
          </div>

          <form
            onSubmit={handleEditSubmit(handleUpdateHeader)}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              flex: 1,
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
                Lot No / Batch
              </label>
              <input
                type="text"
                value={editingHeader?.batchNo || "N/A"}
                disabled
                readOnly
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  background: "#f8fafc",
                  color: "#64748b",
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
                Plan Date
              </label>
              <input
                type="date"
                {...registerEdit("productionDate", {
                  required: "Plan Date is required",
                  onChange: (event) => {
                    fetchDropdownOptions(
                      event.target.value,
                      true,
                      editProduct || ""
                    );
                  },
                })}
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
                Product Name
              </label>
              <select
                {...registerEdit("product", {
                  required: "Product is required",
                  onChange: (event) => {
                    fetchGsmOptionsOnly(
                      editPlanDate || today,
                      event.target.value,
                      "FILTERED",
                      true
                    );
                  },
                })}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                  background: "#fff",
                }}
              >
                <option value="">-- Select Product --</option>
                {editDistinctProducts.map((item, index) => (
                  <option
                    key={`${item.value}-${index}`}
                    value={item.value}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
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
                GSM
              </label>
              <select
                {...registerEdit("gsm", { required: "GSM is required" })}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 4,
                  border: "1px solid #cbd5e1",
                }}
              >
                <option value="">-- Select GSM --</option>
                {editDistinctGsms.map((item, index) => (
                  <option
                    key={`${item.value}-${index}`}
                    value={item.value}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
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
                Production Date
              </label>
              <input
                type="date"
                {...registerEdit("shedDate", {
                  required: "Production Date is required",
                })}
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

            <div
              style={{
                marginTop: "auto",
                display: "flex",
                gap: 10,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setIsEditDrawerOpen(false);
                  setEditingHeader(null);
                }}
                style={{
                  flex: 1,
                  padding: 10,
                  background: "#f1f5f9",
                  border: "1px solid #cbd5e1",
                  borderRadius: 4,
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
                  gap: 6,
                  padding: 10,
                  background: "#0284c7",
                  color: "#fff",
                  border: "none",
                  borderRadius: 4,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: 600,
                }}
              >
                {loading ? (
                  <FaIcons.FaSpinner className="fa-spin" />
                ) : (
                  <FaIcons.FaSave />
                )}
                {loading ? "Updating..." : "Update Header"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ScheduleProductionNew;
