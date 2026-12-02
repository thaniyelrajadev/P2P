// BookVehicle.jsx
import React, { useState } from "react";
import NewTable from "../ScheduleDispatch/NTable";
import BookVehicleForm from "./BookVehicleForm";
import { getBookVehicleColumns } from "./bookVehicleColumns";
import { bookVehicleData } from "./bookVehicleData";

const BookVehicle = ({ data }) => {
  const [bookings, setBookings] = useState(data && data.length ? data : bookVehicleData);
  const [formOpen, setFormOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  // which time cell is currently being edited: { bookingId, customerIndex, field }
  const [editingCell, setEditingCell] = useState(null);

  const openAddForm = () => {
    setEditingBooking(null);
    setFormOpen(true);
  };

  const openEditForm = (rowData) => {
    setEditingBooking(rowData);
    setFormOpen(true);
  };

  const closeForm = () => setFormOpen(false);

  const handleSave = (booking) => {
    setBookings((prev) => {
      const exists = prev.some((b) => b.id === booking.id);
      return exists ? prev.map((b) => (b.id === booking.id ? booking : b)) : [booking, ...prev];
    });
    setFormOpen(false);
  };

  const startEditCell = (bookingId, customerIndex, field) =>
    setEditingCell({ bookingId, customerIndex, field });

  const cancelEditCell = () => setEditingCell(null);

  const saveEditCell = (bookingId, customerIndex, field, value) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const customers = b.customers.map((c, i) =>
          i === customerIndex ? { ...c, [field]: value } : c
        );
        return { ...b, customers };
      })
    );
    setEditingCell(null);
  };

  // flatten: one row per customer/dealer
  const flatRows = bookings.flatMap((b) =>
    (b.customers && b.customers.length ? b.customers : [{ customer: "", inTime: "", outTime: "" }]).map(
      (c, customerIndex) => ({
        ...b,
        customer: c.customer,
        inTime: c.inTime,
        outTime: c.outTime,
        customerIndex,
        rowKey: `${b.id}-${customerIndex}`,
      })
    )
  );

  const cols = getBookVehicleColumns({
    onEdit: openEditForm,
    editingCell,
    onStartEditCell: startEditCell,
    onSaveEditCell: saveEditCell,
    onCancelEditCell: cancelEditCell,
  });

  return (
    <>
      <NewTable
        title="Book Vehicle"
        cols={cols}
        data={flatRows}
        rows={5}
        includeCheck={false}
        showFilter={false}
        showAddIcon={true}
        onAddClick={openAddForm}
      />
      <BookVehicleForm
        open={formOpen}
        initialData={editingBooking}
        onClose={closeForm}
        onSave={handleSave}
      />
    </>
  );
};

export default BookVehicle;