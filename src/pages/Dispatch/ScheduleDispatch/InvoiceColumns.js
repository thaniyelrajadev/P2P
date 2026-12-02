// InvoiceColumns.js  replace the ScheduleCell component with this

import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import * as FaIcons from "react-icons/fa";
import classes from "./NTable.module.css";

const startOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const addDay = (date) => {
  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  return startOfDay(next);
};

const formatScheduleDate = (date) => date.toLocaleDateString("en-GB");

const POPOVER_WIDTH = 160;

const ScheduleCell = ({ rowData, onSchedule, onReject }) => {
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(() => startOfDay(new Date()));
  const [pos, setPos] = useState(null);
  const anchorElRef = useRef(null); // actual DOM node, captured from the click event
  const popupRef = useRef(null);

  const computePosition = () => {
    const el = anchorElRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();

    const viewportW = window.innerWidth;

    let left = rect.left + rect.width / 2 - POPOVER_WIDTH / 2;
    left = Math.max(8, Math.min(left, viewportW - POPOVER_WIDTH - 8));

    const spaceAbove = rect.top;
    const placement = spaceAbove > 60 ? "top" : "bottom";
    const top = placement === "top" ? rect.top - 10 : rect.bottom + 10;

    setPos({ top, left, placement });
  };

  const handleOpen = (e) => {
    e.stopPropagation();
    anchorElRef.current = e.currentTarget; // capture real DOM node here, not via ref prop
    setSelectedDate(startOfDay(new Date()));
    setOpen(true);
  };

  // Position once the popover has mounted and anchorElRef is set
  useEffect(() => {
    if (open) computePosition();
  }, [open]);

  const handleNextDay = (e) => {
    e.stopPropagation();
    setSelectedDate((prev) => addDay(prev));
  };

  const handleDateClick = (e) => {
    e.stopPropagation();
    onSchedule?.(rowData, selectedDate);
    setOpen(false);
  };

  const handleReject = (e) => {
    e.stopPropagation();
    onReject?.(rowData);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    const reposition = () => computePosition();
    const handleOutsideClick = (e) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        anchorElRef.current &&
        !anchorElRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  if (rowData?.rejected) {
    return <FaIcons.FaTimesCircle title="Rejected" className={classes.rejectedIcon} />;
  }

  if (rowData?.scheduled) {
    const scheduledLabel = rowData.scheduleDate
      ? formatScheduleDate(new Date(rowData.scheduleDate))
      : "Scheduled";
    return <FaIcons.FaCalendarCheck title={scheduledLabel} className={classes.scheduledIcon} />;
  }

  return (
    <>
      <FaIcons.FaCalendarPlus
        title="Schedule this item"
        onClick={handleOpen}
        className={classes.scheduleIcon}
      />
      {open &&
        pos &&
        ReactDOM.createPortal(
          <div
            ref={popupRef}
            className={`${classes.schedulePopover} ${
              pos.placement === "bottom" ? classes.schedulePopoverBottom : ""
            }`}
            style={{
              top: pos.top,
              left: pos.left,
              width: POPOVER_WIDTH,
              transform: pos.placement === "top" ? "translateY(-100%)" : "none",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={classes.scheduleDate}
              title="Click to confirm this date"
              onClick={handleDateClick}
            >
              {formatScheduleDate(selectedDate)}
            </span>
            <FaIcons.FaChevronRight
              title="Next day"
              onClick={handleNextDay}
              className={classes.scheduleNextArrow}
            />
            <FaIcons.FaTimesCircle
              title="Reject"
              onClick={handleReject}
              className={classes.rejectIcon}
            />
            <div className={classes.schedulePopoverArrow} />
          </div>,
          document.body
        )}
    </>
  );
};

export const getInvoiceColumns = (onSchedule, onApprove, onReject) => [
  { title: "PO Number", align: "left", val: "poNumber", width: "110px",
    render: (rowData) => <span className={classes.cellStrong}>{rowData.poNumber}</span> },
  { title: "CC Date", align: "center", val: "orderDate", width: "90px",
    render: (rowData) => (
      <span>{rowData?.orderDate ? new Date(rowData.orderDate).toLocaleDateString("en-GB") : ""}</span>
    ) },
  { title: "Order Id", align: "center", val: "orderId", width: "110px",
    render: (rowData) => <span>{rowData.orderId}</span> },
  { title: "Product", align: "left", val: "product", width: "160px",
    render: (rowData) => (
      <span className={rowData?.isSaved ? classes.cellSaved : classes.cellStrong}>{rowData?.product}</span>
    ) },
  { title: "Customer", align: "left", val: "customer", width: "120px",
    render: (rowData) => <span>{rowData.customer}</span> },
  { title: "MOP", align: "left", val: "modeOfPacking", width: "70px",
    render: (rowData) => <span>{rowData.modeOfPacking}</span> },
  { title: "GSM", align: "right", val: "gsm", width: "60px",
    render: (rowData) => <span>{rowData.gsm}</span> },
  // { title: "UOM", align: "center", val: "uom", width: "60px",
  //   render: (rowData) => <span>{rowData.uom}</span> },
  { title: "Size A", align: "right", val: "sizeA1", width: "70px",
    render: (rowData) => <span>{rowData.sizeA1}</span> },
  { title: "Size B", align: "right", val: "sizeB1", width: "70px",
    render: (rowData) => <span>{rowData.sizeB1}</span> },
  { title: "FG Stock Qty (Kg)", align: "right", val: "fgStockQty", width: "110px",
    render: (rowData) => (
      <span className={rowData.fgStockQty <= rowData.fgStockReorderLevel ? classes.stockLow : classes.stockOk}>
        {rowData.fgStockQty?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
      </span>
    ),
    renderTotal: (data) => {
      const grandTotal = data.reduce((total, item) => total + (item?.fgStockQty || 0), 0);
      return <span className={classes.totalCell}>{grandTotal.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
    } },
  { title: "Schedule", align: "center", width: "90px",
    render: (rowData) => <ScheduleCell rowData={rowData} onSchedule={onSchedule} onReject={onReject} /> },
];

export default getInvoiceColumns;