// gateEntryColumns.jsx
import React from "react";
import classes from "../../ScheduleDispatch/NTable.module.css";
import formClasses from "../BookVehicleForm.module.css";

/**
 * Editable Out Time cell - click to turn into an input, press Enter (or blur) to save.
 * Everything else in Gate Entry is view-only.
 */
const OutTimeCell = ({ rowData, isEditing, onStart, onSave, onCancel }) => {
  if (isEditing) {
    return (
      <input
        type="time"
        autoFocus
        defaultValue={rowData.outTime || ""}
        className={formClasses.timeInlineInput}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSave(e.target.value);
          } else if (e.key === "Escape") {
            onCancel();
          }
        }}
        onBlur={(e) => onSave(e.target.value)}
      />
    );
  }
  return (
    <button type="button" className={formClasses.timeCellBtn} onClick={onStart}>
      {rowData.outTime || "--:--"}
    </button>
  );
};

/**
 * getGateEntryColumns
 * @param {object} handlers
 * @param {{bookingId:string, customerIndex:number}|null} handlers.editingCell
 * @param {(bookingId:string, customerIndex:number) => void} handlers.onStartEditCell
 * @param {(bookingId:string, customerIndex:number, value:string) => void} handlers.onSaveEditCell
 * @param {() => void} handlers.onCancelEditCell
 */
export const getGateEntryColumns = ({
  editingCell,
  onStartEditCell,
  onSaveEditCell,
  onCancelEditCell,
}) => {
  const isEditingCell = (rowData) =>
    editingCell &&
    editingCell.bookingId === rowData.id &&
    editingCell.customerIndex === rowData.customerIndex;

  return [
    {
      title: "Customer / Dealer",
      align: "left",
      val: "customer",
      render: (rowData) => (
        <span className={formClasses.customerListName}>{rowData.customer}</span>
      ),
    },
    {
      title: "Date of Booking",
      align: "center",
      val: "dateOfBooking",
      render: (rowData) => (
        <span>
          {rowData?.dateOfBooking
            ? new Date(rowData.dateOfBooking).toLocaleDateString("en-GB")
            : ""}
        </span>
      ),
    },
    {
      title: "Transport Name",
      align: "left",
      val: "transportName",
      render: (rowData) => <span className={classes.cellStrong}>{rowData.transportName}</span>,
    },
    {
      title: "Vehicle Type",
      align: "left",
      val: "vehicleType",
      render: (rowData) => <span>{rowData.vehicleType}</span>,
    },
    {
      title: "V. Number",
      align: "center",
      val: "vNumber",
      render: (rowData) => <span>{rowData.vNumber}</span>,
    },
    {
      title: "In Time",
      align: "center",
      render: (rowData) => <span>{rowData.inTime || "--:--"}</span>,
    },
    {
      title: "Out Time",
      align: "center",
      render: (rowData) => (
        <OutTimeCell
          rowData={rowData}
          isEditing={isEditingCell(rowData)}
          onStart={() => onStartEditCell(rowData.id, rowData.customerIndex)}
          onSave={(value) => onSaveEditCell(rowData.id, rowData.customerIndex, value)}
          onCancel={onCancelEditCell}
        />
      ),
    },
  ];
};

export default getGateEntryColumns;