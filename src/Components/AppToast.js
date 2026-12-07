import { toast } from "react-toastify";
import styles from "./AppToast.module.css";

const MAX_TOASTS = 4;
let active = [];
let counter = 0;

const removeById = (toastId) => {
  active = active.filter((t) => t.toastId !== toastId);
};

const show = (type, message, options = {}) => {
  const text = String(message);
  const key = `${type}::${text}`;

  if (active.some((t) => t.key === key)) return;

  if (active.length >= MAX_TOASTS) {
    const oldest = active[0];
    removeById(oldest.toastId);
    toast.dismiss(oldest.toastId);
  }

  const toastId = `${key}#${++counter}`;
  active.push({ key, toastId });

  toast[type](text, {
    className: styles.appToast,
    ...options,
    toastId,
    onClose: () => removeById(toastId),
  });
};

const AppToast = {
  success: (msg, opts) => show("success", msg, opts),
  error: (msg, opts) => show("error", msg, opts),
  warn: (msg, opts) => show("warn", msg, opts),
  info: (msg, opts) => show("info", msg, opts),
};

export default AppToast;
