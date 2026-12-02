import React, { useMemo, useState } from "react";
// import ViewTable from "./ViewTable";
import { scheduledItemsColumns } from "./scheduledItemsColumns";
import { scheduledItemsData } from "./scheduledItemsData";
import NTable from "./NTable";

const EMPTY_FILTERS = { customer: "", fromDate: "", toDate: "" };

/**
 * ScheduledItemsView
 * Pure viewing table for already-scheduled dispatch items.
 * Uses its own table component (ViewTable), its own column set
 * (scheduledItemsColumns), and its own data file (scheduledItemsData) -
 * fully decoupled from the editable InvoiceItemTable.
 */
const ScheduledItemsView = ({ data }) => {
  const source = data && data.length ? data : scheduledItemsData;

  const [rows, setRows] = useState(source);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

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

  return (
    <NTable
      title="Scheduled Items"
      cols={scheduledItemsColumns}
      data={rows}
      rows={5}
      showFilter={true}
      searchFields={searchFields}
      filters={filters}
      setFilters={setFilters}
      onApplyFilter={handleApplyFilter}
      onReset={handleResetFilter}
    />
  );
};

export default ScheduledItemsView;
