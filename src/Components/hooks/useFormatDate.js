import { useCallback } from "react";

export const useFormatDate = () => {

  const formatDate = useCallback((date, type = "default") => {
    if (!date) return "";

    const d = new Date(date);

    // fallback if invalid
    if (isNaN(d)) return date;

    switch (type) {
      case "dd-mm-yyyy":
        return `${String(d.getDate()).padStart(2, "0")}-${String(
          d.getMonth() + 1
        ).padStart(2, "0")}-${d.getFullYear()}`;

      case "d MMM yyyy":
        return d.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });

      case "full":
        return d.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });

      default:
        return d.toLocaleDateString("en-GB");
    }
  }, []);

  return { formatDate };
};