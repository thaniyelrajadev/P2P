import React, { createContext, useContext, useMemo, useState } from "react";
import { RECORDS } from "../data";

const InventoryOpsContext = createContext(null);

export function InventoryOpsProvider({ children }) {
  const [dispatched, setDispatched] = useState([]);
  const [checkedOutKeys, setCheckedOutKeys] = useState(() => new Set());

  const pendingCheckoutRows = useMemo(
    () => RECORDS.filter((r) => !checkedOutKeys.has(r.orderNo + r.rack)),
    [checkedOutKeys]
  );

  const checkoutRow = (row) => {
    setDispatched((d) => [...d, { ...row, dispatchedAt: new Date().toISOString() }]);
    setCheckedOutKeys((s) => new Set(s).add(row.orderNo + row.rack));
  };

  const checkoutOrder = (rowsToCheckout) => {
    const now = new Date().toISOString();
    setDispatched((d) => [...d, ...rowsToCheckout.map((r) => ({ ...r, dispatchedAt: now }))]);
    setCheckedOutKeys((s) => {
      const next = new Set(s);
      rowsToCheckout.forEach((r) => next.add(r.orderNo + r.rack));
      return next;
    });
  };

  const value = { dispatched, checkedOutKeys, pendingCheckoutRows, checkoutRow, checkoutOrder };

  return (
    <InventoryOpsContext.Provider value={value}>
      {children}
    </InventoryOpsContext.Provider>
  );
}

export function useInventoryOps() {
  const ctx = useContext(InventoryOpsContext);
  if (!ctx) {
    throw new Error(
      "useInventoryOps must be used inside InventoryOpsProvider  check that App's default export wraps its tree with <InventoryOpsProvider>."
    );
  }
  return ctx;
}