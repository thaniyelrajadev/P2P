// ScheduleDispatch.js
import React, { useMemo, useRef, useState } from "react";
import NewTable from "./NTable";
import Toast from "./Toast";
import { getInvoiceColumns } from "./InvoiceColumns";
import { invoiceStaticData } from "./InvoiceStaticData";

const EMPTY_FILTERS = { customer: "", fromDate: "", toDate: "" };

const ScheduleDispatch = ({ data }) => {
  const source = data && data.length ? data : invoiceStaticData;
  const [rows, setRows] = useState(source);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const toastRef = useRef(null);

  const customerOptions = useMemo(
    () =>
      [...new Set(source.map((r) => r.customer).filter(Boolean))].map((c) => ({
        value: c,
        label: c,
      })),
    [source]
  );

  const searchFields = [
    { name: "customer", label: "Customer", type: "select", options: customerOptions },
    { name: "fromDate", label: "Po Date From", type: "date" },
    { name: "toDate", label: "Po Date To", type: "date" },
  ];

  const applyFilters = (activeFilters) => {
    const { customer, fromDate, toDate } = activeFilters;
    const from = fromDate ? new Date(fromDate) : null;
    const to = toDate ? new Date(toDate) : null;
    const result = source.filter((item) => {
      if (customer && item.customer !== customer) return false;
      if (from || to) {
        const orderDate = item.orderDate ? new Date(item.orderDate) : null;
        if (!orderDate) return false;
        if (from && orderDate < from) return false;
        if (to && orderDate > to) return false;
      }
      return true;
    });
    setRows(result);
  };

  const handleApplyFilter = () => applyFilters(filters);
  const handleResetFilter = () => {
    setFilters(EMPTY_FILTERS);
    setRows(source);
  };

  const handleSchedule = (rowData, scheduleDate) => {
    const normalizedDate =
      scheduleDate instanceof Date
        ? scheduleDate.toISOString().split("T")[0]
        : scheduleDate;
    setRows((prev) =>
      prev.map((r) =>
        r.orderId === rowData.orderId
          ? { ...r, scheduled: true, rejected: false, scheduleDate: normalizedDate }
          : r
      )
    );
    const dateLabel = scheduleDate
      ? new Date(scheduleDate).toLocaleDateString("en-GB")
      : "";
    toastRef.current?.show(
      `${rowData.poNumber} scheduled successfully${dateLabel ? ` for ${dateLabel}` : ""}`,
      "success"
    );
  };

  const handleReject = (rowData) => {
    setRows((prev) =>
      prev.map((r) =>
        r.orderId === rowData.orderId
          ? { ...r, rejected: true, scheduled: false, scheduleDate: null }
          : r
      )
    );
    toastRef.current?.show(`${rowData.poNumber} rejected`, "error");
  };

  const handleApprove = (rowData) => {
    const nextApproved = !rowData.approved;
    setRows((prev) =>
      prev.map((r) => (r.orderId === rowData.orderId ? { ...r, approved: nextApproved } : r))
    );
    toastRef.current?.show(
      nextApproved ? `${rowData.poNumber} approved` : `${rowData.poNumber} approval reverted`,
      nextApproved ? "success" : "info"
    );
  };

  const cols = getInvoiceColumns(handleSchedule, handleApprove, handleReject);

  return (
    <>
      <NewTable
        title="Invoice Item"
        cols={cols}
        data={rows}
        rows={5}
        includeCheck={false}
        showFilter={true}
        searchFields={searchFields}
        filters={filters}
        setFilters={setFilters}
        onApplyFilter={handleApplyFilter}
        onReset={handleResetFilter}
      />
      <Toast ref={toastRef} />
    </>
  );
};

export default ScheduleDispatch;