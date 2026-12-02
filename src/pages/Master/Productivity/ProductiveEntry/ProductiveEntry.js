import React, { useState, useCallback, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { modalActions } from "../../../../store/modal-Slice";
import "./ProductionIssueEntry.css";
import TableNew from "../../../../Components/NewTable/TableNew";
import {
  ALL_FIELDS,
  gStyle,
  fetchMAList,
  fetchMADetailByNumber,
} from "./ProductionissueData";
import ProductionIssueTable from "./ProductionIssueTable";
import { FaCheck, FaExclamation, FaTimes } from "react-icons/fa";

/* -- API base (swap simulated calls below for real ones using this) -- */
const api = process.env.REACT_APP_API_URL || "http://localhost:8084/api";

/* Simulated save (replace with real API, e.g. POST `${api}/maOrder/saveDetail`) */
const saveIssueAPI = (payload) =>
  new Promise((res) => setTimeout(() => res({ success: true }), 500));

const ADDABLE_FIELDS = ALL_FIELDS.filter((f) => f.addable);

const TOAST_COLORS = {
  success: { bg: "#16a34a", icon: <FaCheck/> },
  error:   { bg: "#dc2626", icon: <FaTimes/> },
  warning: { bg: "#d97706", icon: <FaExclamation/> },
};

const ToastHost = ({ toasts, onClose }) => (
  <div
    style={{
      position: "fixed",
      top: 16,
      right: 16,
      zIndex: 99999,
      display: "flex",
      flexDirection: "column",
      gap: 8,
      pointerEvents: "none",
    }}
  >
    {toasts.map((t) => {
      const c = TOAST_COLORS[t.type] || TOAST_COLORS.success;
      return (
        <div
          key={t.id}
          style={{
            pointerEvents: "auto",
            display: "flex",
            alignItems: "center",
            gap: 10,
            minWidth: 240,
            maxWidth: 360,
            padding: "10px 14px",
            borderRadius: 8,
            background: "#fff",
            borderLeft: `4px solid ${c.bg}`,
            boxShadow: "0 8px 24px rgba(0,0,0,.14)",
            fontFamily: "'Inter','Segoe UI',system-ui,sans-serif",
            fontSize: 13,
            color: "#0f172a",
            animation: "pie-toast-in .18s ease",
          }}
        >
          <span
            style={{
              flexShrink: 0,
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: c.bg,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {c.icon}
          </span>
          <span style={{ flex: 1 }}>{t.msg}</span>
          <button
            onClick={() => onClose(t.id)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#94a3b8",
              fontSize: 14,
              lineHeight: 1,
              padding: 2,
            }}
          >
            ×
          </button>
        </div>
      );
    })}
    <style>{`@keyframes pie-toast-in { from { opacity:0; transform:translateX(12px);} to { opacity:1; transform:translateX(0);} }`}</style>
  </div>
);

const useToast = () => {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const closeToast = (id) => setToasts((p) => p.filter((t) => t.id !== id));

  const notify = useCallback((msg, type = "success") => {
    const id = ++idRef.current;
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => closeToast(id), 3000);
  }, []);

  return { toasts, notify, closeToast };
};

/* --------------------------------------------
   SINGLE ADD POPUP  shows every addable field together.
   Saving fills all of them at once; the table then renders each
   value directly in its own column (no more "+" once a value exists).
-------------------------------------------- */
const AddPopup = ({ maDetail, maNumber, onSave, onCancel, gs }) => {
  const [form, setForm] = useState(() => {
    const init = {};
    ADDABLE_FIELDS.forEach((f) => { init[f.key] = maDetail[f.key] || ""; });
    return init;
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const handleSave = async () => {
    setSaving(true);
    try {
      /*
        PRODUCTION:
        await post(`${api}/maOrder/saveDetail`, { maNumber, ...form });
      */
      await saveIssueAPI({ maNumber, ...form });
      onSave(form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pie-popup-overlay">
      <div className="pie-popup">
        {/* Header */}
        <div className="pie-popup-head" style={{ background: gs.bg, borderColor: gs.border }}>
          <div>
            <span className="pie-popup-ma" style={{ color: gs.color }}>{maNumber}</span>
            <span className="pie-popup-field">  Add Details</span>
          </div>
          <button className="pie-popup-close" onClick={onCancel}>×</button>
        </div>

        {/* Body */}
        <div className="pie-popup-body">
          <div className="pie-popup-grid">
            {ADDABLE_FIELDS.map((f) => (
              <div key={f.key} className="pie-popup-row">
                <label
                  className={`pie-popup-label${f.bold ? " pie-popup-label--bold" : ""}`}
                  style={f.bold ? { color: gs.color } : {}}
                >
                  {f.label}
                </label>
                <input
                  className={`pie-popup-input${f.bold ? " pie-popup-input--bold" : ""}`}
                  style={f.bold ? { borderColor: gs.border } : {}}
                  type={f.key === "putTime" || f.key === "outTime" ? "time" : "text"}
                  value={form[f.key] || ""}
                  onChange={(e) => handleChange(f.key, e.target.value)}
                  placeholder={`Enter ${f.label}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pie-popup-footer">
          <button className="pie-popup-btn pie-popup-btn--cancel" onClick={onCancel}>
            Cancel
          </button>
          <button
            className="pie-popup-btn pie-popup-btn--save"
            style={{ background: gs.color }}
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};
/* --------------------------------------------
   MAIN COMPONENT
-------------------------------------------- */
function ProductionIssueEntry() {
  const dispatch = useDispatch();
  const { toasts, notify, closeToast } = useToast();

  /* -- State -- */
  const [maList, setMaList]         = useState([]);
  const [selectedMA, setSelectedMA] = useState(null);
  const [maDetail, setMaDetail]     = useState({});
  const [loadingMA, setLoadingMA]   = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);

  /* -- Load MA list on mount -- */
  const loadMAList = useCallback(async () => {
    setLoadingMA(true);
    try {
      /*
        PRODUCTION:
        const result = await get(`${api}/maOrder/getAll`);
      */
      const result = await fetchMAList();
      setMaList([...result]);
    } catch {
      notify("Failed to load MA list", "error");
    } finally {
      setLoadingMA(false);
    }
  }, [notify]);

  useEffect(() => { loadMAList(); }, [loadMAList]);

  /* -- When MA is clicked, non-bold fields auto-fetch from DB;
        addable fields come back empty until added via the single popup -- */
  const handleMAClick = async (ma) => {
    setSelectedMA(ma);
    setLoadingDetail(true);
    try {
      /*
        PRODUCTION:
        const detail = await get(`${api}/maOrder/detail/${ma.maNumber}`);
      */
      const detail = await fetchMADetailByNumber(ma.maNumber);
      setMaDetail(detail);
    } catch {
      notify("Failed to load MA detail", "error");
    } finally {
      setLoadingDetail(false);
    }
  };

  /* -- After popup save ? merge values straight into maDetail (drives the table row) -- */
  const onPopupSave = (savedForm) => {
    setMaDetail((prev) => ({ ...prev, ...savedForm }));
    notify("Saved successfully", "success");
    dispatch(modalActions.hideModalHandler());
  };

  /* -- openAddPopup  single popup covering every addable field -- */
  const openAddPopup = (item) => {
    if (!selectedMA) return;
    const gs = gStyle(selectedMA.productGroup);

    dispatch(
      modalActions.showModalHandler({
        selectedData: {},
        modalWidth: "560px",
        modalLeft: "calc(50% - 280px)",
        selectedForm: (
          <AddPopup
            maDetail={maDetail}
            maNumber={selectedMA.maNumber}
            gs={gs}
            onSave={onPopupSave}
            onCancel={() => dispatch(modalActions.hideModalHandler())}
          />
        ),
        showModal: true,
      })
    );
  };

  const gs = selectedMA ? gStyle(selectedMA.productGroup) : { color: "#475569", bg: "#f1f5f9", border: "#e2e8f0" };

  /* Single-row dataset for the selected MA */
  const tableData = selectedMA ? [maDetail] : [];

  return (
    <div className="pie-root">

      {/* Self-contained toast host  always renders, no extra setup needed */}
      <ToastHost toasts={toasts} onClose={closeToast} />

      {/* -- LEFT: MA Number List ONLY -- */}
      <div className="pie-list-panel">
        <div className="pie-list-header">
          <span className="pie-list-title">MA Orders</span>
          <span className="pie-list-count">{maList.length}</span>
        </div>

        {loadingMA ? (
          <div className="pie-list-loading"><div className="pie-spinner" /></div>
        ) : (
          <ul className="pie-list pie-list--simple">
            {maList.map((ma) => {
              const active = selectedMA?.maNumber === ma.maNumber;
              const { color, bg } = gStyle(ma.productGroup);
              return (
                <li
                  key={ma.maNumber}
                  className={`pie-item pie-item--simple${active ? " pie-item--active" : ""}`}
                  style={active ? { background: bg, borderLeftColor: color } : {}}
                  onClick={() => handleMAClick(ma)}
                >
                  <span className="pie-item-ma" style={{ color: active ? color : undefined }}>
                    {ma.maNumber}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* -- RIGHT: All fields as table columns, single record row -- */}
      <div className="pie-right">
        {!selectedMA ? (
          <div className="pie-empty">
            <div className="pie-empty-icon"></div>
            <p>Select an MA Number to view details</p>
          </div>
        ) : loadingDetail ? (
          <div className="pie-detail-loading">
            <div className="pie-spinner" /><span>Loading details</span>
          </div>
        ) : (
          <div className="pie-detail-wrap">

            {/* MA Header */}
            <div className="pie-detail-head" style={{ background: gs.bg, borderColor: gs.border }}>
              <div className="pie-detail-top">
                <span className="pie-detail-ma" style={{ color: gs.color }}>{selectedMA.maNumber}</span>
                <span className="pie-detail-badge" style={{ background: gs.color }}>{selectedMA.productGroup}</span>
              </div>
            </div>

            {/* NewTable  all fields as columns + single Action column */}
            <TableNew
              cols={ProductionIssueTable(openAddPopup, gs.color)}
              data={tableData}
              rows={tableData.length}
              title="MA ORDER"
              showPlusCircle={false}
              showExcelIcon={false}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductionIssueEntry;