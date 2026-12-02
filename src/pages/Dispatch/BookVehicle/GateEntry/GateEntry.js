// GateEntry.jsx
import React, { useState } from "react";
import NewTable from "../../ScheduleDispatch/NTable";
import { getGateEntryColumns } from "./gateEntryColumns";
import { bookVehicleData } from "../bookVehicleData";

/**
 * GateEntry
 * Read-only view of vehicle bookings for gate entry purposes.
 * Every field is display-only except "Out Time", which the gate
 * staff can click to edit and press Enter (or blur) to save.
 *
 * @param {object[]} data - bookings list (same shape as BookVehicle)
 */
const GateEntry = ({ data }) => {
  const [bookings, setBookings] = useState(data && data.length ? data : bookVehicleData);
  // which time cell is currently being edited: { bookingId, customerIndex }
  const [editingCell, setEditingCell] = useState(null);

  const startEditCell = (bookingId, customerIndex) =>
    setEditingCell({ bookingId, customerIndex });

  const cancelEditCell = () => setEditingCell(null);

  const saveEditCell = (bookingId, customerIndex, value) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const customers = b.customers.map((c, i) =>
          i === customerIndex ? { ...c, outTime: value } : c
        );
        return { ...b, customers };
      })
    );
    setEditingCell(null);
  };

  // flatten: one row per customer/dealer, for viewing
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

  const cols = getGateEntryColumns({
    editingCell,
    onStartEditCell: startEditCell,
    onSaveEditCell: saveEditCell,
    onCancelEditCell: cancelEditCell,
  });

  return (
    <NewTable
      title="Gate Entry"
      cols={cols}
      data={flatRows}
      rows={5}
      includeCheck={false}
      showFilter={false}
      showAddIcon={false}
    />
  );
};

export default GateEntry;