// store.js
import { useSyncExternalStore } from "react";

let state = {
  page: "inventory",
  dispatched: [],
  checkedOutKeys: new Set(),
};

const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

function setState(patch) {
  state = typeof patch === "function" ? { ...state, ...patch(state) } : { ...state, ...patch };
  emit();
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useStore(selector = (s) => s) {
  return useSyncExternalStore(subscribe, () => selector(state), () => selector(state));
}

export const setPage = (page) => setState({ page });

export function checkoutRow(row) {
  setState((s) => ({
    dispatched: [...s.dispatched, { ...row, dispatchedAt: new Date().toISOString() }],
    checkedOutKeys: new Set(s.checkedOutKeys).add(row.orderNo + row.rack),
  }));
}

export function checkoutRows(rows) {
  const now = new Date().toISOString();
  setState((s) => {
    const nextKeys = new Set(s.checkedOutKeys);
    rows.forEach((r) => nextKeys.add(r.orderNo + r.rack));
    return {
      dispatched: [...s.dispatched, ...rows.map((r) => ({ ...r, dispatchedAt: now }))],
      checkedOutKeys: nextKeys,
    };
  });
}