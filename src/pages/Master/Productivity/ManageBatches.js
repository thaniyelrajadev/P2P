import React, { useState, useEffect, useMemo, useRef } from "react";
import ReactDOM from "react-dom";
import { useDispatch } from "react-redux";
import useFetch from "use-http";
import * as FaIcons from "react-icons/fa";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import styles from "./ScheduleProductionSplit.module.css";
import { MOCK_MA_LIST } from "./mockMaData";
import mockHeaderData from "./mockHeaderData.js";
import DataTable from "./DataTable";

const { MOCK_HEADERS_LIST } = mockHeaderData;

// Helper to format today's date in local YYYY-MM-DD
const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// Status options available in the dropdown
const STATUS_OPTIONS = [
  { id: 12, label: "Unplanned" },
  { id: 13, label: "Planned" },
  { id: 14, label: "Completed" },
];

const STATUS_STYLE = {
  12: { background: "#f1f5f9", color: "#475569" },
  13: { background: "#dcfce7", color: "#166534" },
  14: { background: "#dbeafe", color: "#1d4ed8" },
};

const getStatusStyle = (statusId) => STATUS_STYLE[statusId] || { background: "#fee2e2", color: "#991b1b" };

const ManageBatches = () => {
  const dispatch = useDispatch();
  const { post } = useFetch(api);

  const [headersList, setHeadersList] = useState([]);
  const [updatingId, setUpdatingId] = useState(null);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });
  const statusBtnRefs = useRef({});

  const toggleDropdown = (rowId) => {
    if (openDropdownId === rowId) {
      setOpenDropdownId(null);
      return;
    }
    const btn = statusBtnRefs.current[rowId];
    if (btn) {
      const rect = btn.getBoundingClientRect();
      setDropdownPos({ top: rect.bottom + 4, left: rect.left, width: rect.width });
    }
    setOpenDropdownId(rowId);
  };

  useEffect(() => {
    if (!openDropdownId) return;
    const closeOnScrollOrResize = () => setOpenDropdownId(null);
    window.addEventListener("scroll", closeOnScrollOrResize, true);
    window.addEventListener("resize", closeOnScrollOrResize);
    return () => {
      window.removeEventListener("scroll", closeOnScrollOrResize, true);
      window.removeEventListener("resize", closeOnScrollOrResize);
    };
  }, [openDropdownId]);

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  // Fetch Headers
  const fetchHeaders = async () => {
    try {
      const payload = { product: "", gsm: "" };

      // NOTE: the live endpoint is left in place for reference but is not
      // called right now  the batch list is served from the static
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
    } catch (err) {
      console.error("Failed to fetch headers:", err);
      setHeadersList([]);
    }
  };

  useEffect(() => {
    fetchHeaders();
  }, []);

  // Derive Lot No / Total Weight for the list (same fallback logic used elsewhere:
  // when a header has no saved items yet, fall back to a deterministic slice of
  // MOCK_MA_LIST so the columns are never blank).
  const getHeaderBatchInfo = (row, index) => {
    const items = Array.isArray(row?.items) ? row.items : [];

    if (items.length > 0) {
      const batchNo = items.find((it) => it.batchNo)?.batchNo || "N/A";
      const totalWeight = items.reduce((sum, it) => sum + Number(it.totalWeight || 0), 0);
      return { batchNo, totalWeight };
    }

    const dateKey = (row?.shedDate || getTodayDateString()).replace(/-/g, "");
    const batchNo = `${dateKey}-${String(index + 1).padStart(3, "0")}`;
    const sampleSlice = MOCK_MA_LIST.slice((index * 3) % MOCK_MA_LIST.length, ((index * 3) % MOCK_MA_LIST.length) + 3);
    const totalWeight = sampleSlice.reduce((sum, ma) => sum + Number(ma.totalWeight || 0), 0);

    return { batchNo, totalWeight };
  };

  const headerTableData = useMemo(() => {
    const list = Array.isArray(headersList) ? headersList : [];
    return list.map((row, index) => {
      const { batchNo, totalWeight } = getHeaderBatchInfo(row, index);
      return {
        ...row,
        __siNo: index + 1,
        __batchNo: batchNo,
        __totalWeight: totalWeight,
        __statusId: Number(row?.statusId || 12),
      };
    });
  }, [headersList]);

  // Update status: optimistic UI update + persist to backend
  const handleStatusChange = async (row, newStatusId) => {
    if (newStatusId === row.__statusId) {
      setOpenDropdownId(null);
      return;
    }

    const rowId = row.jumSchedProdId;
    const previousList = headersList;

    // Optimistic update
    setHeadersList((prev) =>
      prev.map((h) => (h.jumSchedProdId === rowId ? { ...h, statusId: newStatusId } : h))
    );
    setUpdatingId(rowId);
    setOpenDropdownId(null);

    try {
      const payload = { jumSchedProdId: rowId, statusId: newStatusId };

      // NOTE: the live endpoint is left in place for reference but is not
      // called right now  the status change is applied directly to the
      // mock headers list instead of persisting to a backend.
      // const res = await post("/jumboSchedule/update-status", payload);
      const res = true;

      if (res) {
        showAlert("Status updated successfully");
      } else {
        setHeadersList(previousList);
        showAlert("Failed to update status", "danger");
      }
    } catch (err) {
      console.error("Failed to update status:", err);
      setHeadersList(previousList);
      showAlert("Failed to update status", "danger");
    } finally {
      setUpdatingId(null);
    }
  };

  const headerColumns = [
    {
      key: "batchNo",
      label: "Lot NO",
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
      render: (row) => {
        const rowId = row.jumSchedProdId;
        const isOpen = openDropdownId === rowId;
        const isUpdating = updatingId === rowId;
        const currentOption = STATUS_OPTIONS.find((o) => o.id === row.__statusId);
        const badgeStyle = getStatusStyle(row.__statusId);

        return (
          <div style={{ display: "inline-block" }}>
            <button
              type="button"
              ref={(el) => (statusBtnRefs.current[rowId] = el)}
              onClick={() => toggleDropdown(rowId)}
              disabled={isUpdating}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "4px 10px",
                borderRadius: "4px",
                fontSize: "12px",
                fontWeight: "600",
                border: "none",
                cursor: isUpdating ? "not-allowed" : "pointer",
                background: badgeStyle.background,
                color: badgeStyle.color,
              }}
            >
              {isUpdating
                ? "Updating..."
                : row?.statusMaster?.statusName || currentOption?.label || `Status ${row.__statusId}`}
              <FaIcons.FaChevronDown size={9} color="blue" />
            </button>

            {isOpen &&
              ReactDOM.createPortal(
                <>
                  <div
                    onClick={() => setOpenDropdownId(null)}
                    style={{ position: "fixed", inset: 0, zIndex: 1000 }}
                  />
                  <div
                    style={{
                      position: "fixed",
                      top: dropdownPos.top,
                      left: dropdownPos.left,
                      minWidth: Math.max(dropdownPos.width, 140),
                      background: "#fff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "6px",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                      zIndex: 1001,
                      overflow: "hidden",
                    }}
                  >
                    {STATUS_OPTIONS.map((option) => (
                      <div
                        key={option.id}
                        onClick={() => handleStatusChange(row, option.id)}
                        style={{
                          padding: "8px 12px",
                          fontSize: "13px",
                          fontWeight: option.id === row.__statusId ? "700" : "500",
                          color: option.id === row.__statusId ? "#0284c7" : "#334155",
                          background: option.id === row.__statusId ? "#f0f9ff" : "#fff",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = option.id === row.__statusId ? "#f0f9ff" : "#fff")
                        }
                      >
                        {option.id === row.__statusId && <FaIcons.FaCheck size={10} />}
                        {option.label}
                      </div>
                    ))}
                  </div>
                </>,
                document.body
              )}
          </div>
        );
      },
    },
  ];

  return (
    <div className={styles.container}>
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ margin: 0, color: "#1e293b", display: "flex", alignItems: "center", gap: "8px" }}>
          <FaIcons.FaTasks size={20} color="#0284c7" />
          Manage Batches
        </h2>
        <p style={{ margin: "4px 0 0 0", fontSize: "13px", color: "#64748b" }}>
          View production batches and update their status.
        </p>
      </div>

      <div style={{ background: "#fff", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", overflow: "hidden" }}>
        <DataTable
          columns={headerColumns}
          data={headerTableData}
          rowKey={(row) => row.jumSchedProdId || row.__siNo}
          emptyMessage="No production batches found."
        />
      </div>
    </div>
  );
};

export default ManageBatches;
