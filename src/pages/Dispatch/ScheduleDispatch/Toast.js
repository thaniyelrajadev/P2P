import React, { useState, useImperativeHandle, forwardRef, useRef } from "react";
import * as FaIcons from "react-icons/fa";
import classes from "./Toast.module.css";

/**
 * Imperative toast. Usage from a parent:
 *   const toastRef = useRef(null);
 *   toastRef.current.show("Item scheduled", "success");
 *   <Toast ref={toastRef} />
 */
const Toast = forwardRef((_, ref) => {
  const [toast, setToast] = useState(null); // { message, type }
  const timerRef = useRef(null);

  useImperativeHandle(ref, () => ({
    show: (message, type = "success", duration = 2800) => {
      clearTimeout(timerRef.current);
      setToast({ message, type });
      timerRef.current = setTimeout(() => setToast(null), duration);
    },
  }));

  if (!toast) return null;

  const Icon =
    toast.type === "success"
      ? FaIcons.FaCheckCircle
      : toast.type === "error"
      ? FaIcons.FaExclamationCircle
      : FaIcons.FaInfoCircle;

  return (
    <div className={`${classes.toast} ${classes[toast.type] || ""}`}>
      <Icon className={classes.toastIcon} />
      <span>{toast.message}</span>
    </div>
  );
});

Toast.displayName = "Toast";

export default Toast;
