// bookVehicleColumns.jsx
import React from "react";
import * as FaIcons from "react-icons/fa";
import classes from "../ScheduleDispatch/NTable.module.css";
import formClasses from "./BookVehicleForm.module.css";

/**
 * Editable time cell - click to turn into an input, press Enter (or blur) to save.
 */
const TimeCell = ({ rowData, field, isEditing, onStart, onSave, onCancel }) => {
  if (isEditing) {
    return (
      <input
        type="time"
        autoFocus
        defaultValue={rowData[field] || ""}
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
      {rowData[field] || "--:--"}
    </button>
  );
};

/**
 * getBookVehicleColumns
 * @param {object} handlers
 * @param {(rowData: object) => void} handlers.onEdit - opens the form pre-filled with this booking
 * @param {{bookingId:string, customerIndex:number, field:string}|null} handlers.editingCell
 * @param {(bookingId:string, customerIndex:number, field:string) => void} handlers.onStartEditCell
 * @param {(bookingId:string, customerIndex:number, field:string, value:string) => void} handlers.onSaveEditCell
 * @param {() => void} handlers.onCancelEditCell
 */
export const getBookVehicleColumns = ({
  onEdit,
  editingCell,
  onStartEditCell,
  onSaveEditCell,
  onCancelEditCell,
}) => {
  const isEditingCell = (rowData, field) =>
    editingCell &&
    editingCell.bookingId === rowData.id &&
    editingCell.customerIndex === rowData.customerIndex &&
    editingCell.field === field;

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
      render: (rowData) => (
        <TimeCell
          rowData={rowData}
          field="inTime"
          isEditing={isEditingCell(rowData, "inTime")}
          onStart={() => onStartEditCell(rowData.id, rowData.customerIndex, "inTime")}
          onSave={(value) => onSaveEditCell(rowData.id, rowData.customerIndex, "inTime", value)}
          onCancel={onCancelEditCell}
        />
      ),
    },
    {
      title: "Out Time",
      align: "center",
      render: (rowData) => (
        <TimeCell
          rowData={rowData}
          field="outTime"
          isEditing={isEditingCell(rowData, "outTime")}
          onStart={() => onStartEditCell(rowData.id, rowData.customerIndex, "outTime")}
          onSave={(value) => onSaveEditCell(rowData.id, rowData.customerIndex, "outTime", value)}
          onCancel={onCancelEditCell}
        />
      ),
    },
    {
      title: "Edit",
      align: "center",
      render: (rowData) => (
        <FaIcons.FaEdit
          title="Edit booking"
          onClick={() => onEdit?.(rowData)}
          className={formClasses.editIcon}
        />
      ),
    },
  ];
};

export default getBookVehicleColumns;