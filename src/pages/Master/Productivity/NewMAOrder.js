// NewMAOrder.jsx  Add / Edit popup form for MA Order
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import PopupCardNew from "./PopupCardNew";
import { PRODUCT_GROUP_OPTIONS, ORDER_TYPE_OPTIONS, UOM_OPTIONS } from "./staticData";
import "./NewMAOrder.css";

const PACKING_OPTIONS = [
  { value: "", label: "Select" },
  { value: "Box", label: "Box" },
  { value: "Carton", label: "Carton" },
  { value: "Bundle", label: "Bundle" },
  { value: "Pallet", label: "Pallet" },
  { value: "Shrink Wrap", label: "Shrink Wrap" },
  { value: "Reel", label: "Reel" },
];

const FIELDS = [
  { label: "MA Number",       name: "maNumber",      type: "text",   col: 2 },
  { label: "MA Date",         name: "maDate",        type: "date",   col: 2 },
  { label: "Product Group",   name: "productGroup",  type: "select", options: PRODUCT_GROUP_OPTIONS, col: 2 },
  { label: "Product Name",    name: "productName",   type: "text",   col: 2 },
  { label: "Item Code",       name: "itemCode",      type: "text",   col: 2 },
  { label: "GSM",             name: "gsm",           type: "text",   col: 2 },
  { label: "Size A",          name: "sizeA",         type: "text",   col: 2 },
  { label: "Size B",          name: "sizeB",         type: "text",   col: 2 },
  { label: "UoM",             name: "uom",           type: "select", options: UOM_OPTIONS, col: 2 },
  { label: "Mode of Packing", name: "modeOfPacking", type: "select", options: PACKING_OPTIONS, col: 2 },
  { label: "Qty",             name: "qty",           type: "number", col: 2 },
  { label: "Customer Name",   name: "customerName",  type: "text",   col: 2 },
  { label: "Order Number",    name: "orderNumber",   type: "text",   col: 2 },
  { label: "Order Type",      name: "orderType",     type: "select", options: ORDER_TYPE_OPTIONS, col: 2 },
  { label: "Core Id",         name: "coreId",        type: "text",   col: 2 },
  { label: "Reel OD",         name: "reelOD",        type: "text",   col: 2 },
  { label: "Deckle",          name: "deckle",        type: "text",   col: 2 },
  { label: "CC Date",         name: "ccDate",        type: "date",   col: 2 },
];

function NewMAOrder({ selectedItem = {}, saveDetails, onCancel }) {
  const dispatch = useDispatch();
  const isEdit = !!selectedItem?.maNumber;

  const [form, setForm] = useState(() => {
    const init = {};
    FIELDS.forEach((f) => { init[f.name] = selectedItem?.[f.name] ?? ""; });
    return init;
  });

  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.maNumber.trim())    errs.maNumber    = "Required";
    if (!form.maDate)             errs.maDate      = "Required";
    if (!form.productGroup)       errs.productGroup= "Required";
    if (!form.productName.trim()) errs.productName = "Required";
    if (!form.customerName.trim())errs.customerName= "Required";
    if (!form.orderNumber.trim()) errs.orderNumber = "Required";
    if (!form.qty)                errs.qty         = "Required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) saveDetails?.({ ...form, qty: Number(form.qty) });
  };

  const handleCancel = () => {
    onCancel?.();
    dispatch(modalActions.hideModalHandler());
  };

  return (
    <PopupCardNew title={isEdit ? "Edit MA Order" : "Add MA Order"}>
      <form className="nma-form" onSubmit={handleSubmit}>
        <div className="nma-grid">
          {FIELDS.map((field, i) => (
            <div key={i} className="nma-field">
              <label className="nma-label">
                {field.label}
                {["maNumber","maDate","productGroup","productName","customerName","orderNumber","qty"].includes(field.name) && (
                  <span className="nma-required">*</span>
                )}
              </label>

              {field.type === "select" ? (
                <select
                  className={`nma-input nma-select${errors[field.name] ? " nma-err" : ""}`}
                  value={form[field.name]}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                >
                  {(field.options || []).map((opt, oi) => (
                    <option key={oi} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  className={`nma-input${errors[field.name] ? " nma-err" : ""}`}
                  type={field.type}
                  placeholder={`Enter ${field.label}`}
                  value={form[field.name]}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                />
              )}

              {errors[field.name] && (
                <span className="nma-err-msg">{errors[field.name]}</span>
              )}
            </div>
          ))}
        </div>

        <div className="nma-actions">
          <button type="submit" className="nma-btn nma-btn-save">
            <SaveIcon /> {isEdit ? "Update" : "Save"}
          </button>
          <button type="button" className="nma-btn nma-btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </PopupCardNew>
  );
}

const SaveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17,21 17,13 7,13 7,21"/>
    <polyline points="7,3 7,8 15,8"/>
  </svg>
);

export default NewMAOrder;
