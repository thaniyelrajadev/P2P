// BookVehicleForm.jsx
import React, { useEffect, useState } from "react";
import * as FaIcons from "react-icons/fa";
import classes from "./BookVehicleForm.module.css";

const emptyCustomerRow = (customer) => ({ customer });

const emptyBooking = () => ({
  id: null,
  dateOfBooking: "",
  transportName: "",
  vehicleType: "",
  vNumber: "",
  customers: [],
});

const VEHICLE_TYPES = ["Open Truck", "Container", "Mini Truck", "Trailer", "Tempo"];

const CUSTOMER_DEALER_OPTIONS = [
  "Sri Balaji Traders",
  "Om Sakthi Distributors",
  "Kaveri Textiles",
  "Annai Logistics",
  "Sree Dealers",
  "Mahalakshmi Agencies",
];

/**
 * BookVehicleForm
 * Modal for creating/editing a vehicle booking. Customer/Dealer is picked
 * from a dropdown (styled like the other fields) and added via the
 * "Add customer" button, then listed below as removable chips.
 *
 * @param {boolean} open
 * @param {object|null} initialData - pass an existing booking to edit it
 * @param {() => void} onClose
 * @param {(booking: object) => void} onSave
 */
const BookVehicleForm = ({ open, initialData, onClose, onSave }) => {
  const [form, setForm] = useState(emptyBooking());
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(
        initialData
          ? {
              ...initialData,
              customers:
                initialData.customers?.length > 0
                  ? initialData.customers.map((c) => ({ ...c }))
                  : [],
            }
          : emptyBooking()
      );
      setSelectedCustomer("");
      setErrors({});
    }
  }, [open, initialData]);

  if (!open) return null;

  const setField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }));

  const addCustomerRow = () => {
    if (!selectedCustomer) return;
    setForm((prev) => {
      const alreadyAdded = prev.customers.some((c) => c.customer === selectedCustomer);
      if (alreadyAdded) return prev;
      return { ...prev, customers: [...prev.customers, emptyCustomerRow(selectedCustomer)] };
    });
    setSelectedCustomer("");
    setErrors((prev) => ({ ...prev, customers: undefined }));
  };

  const removeCustomerRow = (index) =>
    setForm((prev) => ({
      ...prev,
      customers: prev.customers.filter((_, i) => i !== index),
    }));

  const validate = () => {
    const next = {};
    if (!form.dateOfBooking) next.dateOfBooking = "Date of booking is required";
    if (!form.transportName?.trim()) next.transportName = "Transport name is required";
    if (!form.vehicleType) next.vehicleType = "Vehicle type is required";
    if (!form.vNumber?.trim()) next.vNumber = "Vehicle number is required";
    if (!form.customers.length) next.customers = "Add at least one customer/dealer";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      ...form,
      id: form.id || `BV-${Date.now()}`,
    });
  };

  return (
    <div className={classes.overlay} onClick={onClose}>
      <div className={classes.modal} onClick={(e) => e.stopPropagation()}>
        <div className={classes.modalHeader}>
          <h4>{form.id ? "Edit Vehicle Booking" : "Book Vehicle"}</h4>
          <FaIcons.FaTimes className={classes.closeIcon} onClick={onClose} />
        </div>

        <div className={classes.modalBody}>
          <div className={classes.fieldGrid}>
            <label className={classes.field}>
              <span>Date of Booking</span>
              <input
                type="date"
                value={form.dateOfBooking}
                onChange={(e) => setField("dateOfBooking", e.target.value)}
              />
              {errors.dateOfBooking && <em>{errors.dateOfBooking}</em>}
            </label>

            <label className={classes.field}>
              <span>Transport Name</span>
              <input
                type="text"
                placeholder="e.g. Sri Balaji Transports"
                value={form.transportName}
                onChange={(e) => setField("transportName", e.target.value)}
              />
              {errors.transportName && <em>{errors.transportName}</em>}
            </label>

            <label className={classes.field}>
              <span>Vehicle Type</span>
              <select
                value={form.vehicleType}
                onChange={(e) => setField("vehicleType", e.target.value)}
              >
                <option value="">Select vehicle type</option>
                {VEHICLE_TYPES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              {errors.vehicleType && <em>{errors.vehicleType}</em>}
            </label>

            <label className={classes.field}>
              <span>V. Number</span>
              <input
                type="text"
                placeholder="e.g. TN-38-AB-4521"
                value={form.vNumber}
                onChange={(e) => setField("vNumber", e.target.value.toUpperCase())}
              />
              {errors.vNumber && <em>{errors.vNumber}</em>}
            </label>

            <label className={classes.field}>
              <span>Customer / Dealer</span>
              <select
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.target.value)}
              >
                <option value="">Select customer/dealer</option>
                {CUSTOMER_DEALER_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.customers && <em>{errors.customers}</em>}
            </label>

            {/* <div className={`${classes.field} ${classes.fieldAddBtnWrap}`}>
              <span>&nbsp;</span>
              <button
                type="button"
                className={classes.addRowBtn}
                onClick={addCustomerRow}
                disabled={!selectedCustomer}
              >
                <FaIcons.FaPlus /> Add customer
              </button>
            </div> */}
          </div>

          {form.customers.length > 0 && (
            <div className={classes.customerSection}>
              <div className={classes.customerRows}>
                {form.customers.map((row, index) => (
                  <div key={index} className={classes.customerRow}>
                    <span className={classes.customerInput}>{row.customer}</span>
                    <FaIcons.FaTrash
                      className={classes.removeRowIcon}
                      title="Remove customer"
                      onClick={() => removeCustomerRow(index)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={classes.modalFooter}>
          <button type="button" className={classes.cancelBtn} onClick={onClose}>
            Cancel
          </button>
          <button type="button" className={classes.saveBtn} onClick={handleSave}>
            {form.id ? "Save changes" : "Book vehicle"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookVehicleForm;